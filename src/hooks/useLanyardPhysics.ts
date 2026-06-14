// =============================================================================
// hooks/useLanyardPhysics.ts  —  FISICA 2D DO CORDAO (LANYARD) ARRASTAVEL
// -----------------------------------------------------------------------------
// O QUE FAZ: simula um "cordao" pendurado com um cartao de ID na ponta, que
//            balanca por gravidade e pode ser ARRASTADO com o mouse/dedo.
//
// POR QUE 2D (e nao 3D): o video sugere fisica 3D (react-three-fiber/rapier),
//   mas isso exige um modelo .glb e libs pesadas. Uma simulacao 2D de Verlet
//   reproduz o balanco/arrasto com fidelidade alta, ZERO assets externos e
//   performance excelente. (Decisao inferida — ver RELATORIO-ANALISE.md.)
//
// COMO FUNCIONA (resumo do algoritmo de Verlet):
//   1) Cada ponto guarda posicao atual e anterior. A "velocidade" e a diferenca
//      entre elas — nao precisamos armazenar velocidade explicitamente.
//   2) A cada frame: integramos (aplicamos gravidade + inercia) e depois
//      "relaxamos" as juntas varias vezes para manter o comprimento do cordao.
//   3) O 1o ponto fica fixo (o "pino" perto da navbar). O ultimo ponto segura
//      o cartao; quando arrastado, ele segue o ponteiro.
//
// PERFORMANCE: a simulacao escreve direto no DOM (transform do cartao e atributo
//   "d" do caminho SVG) via refs, SEM re-render do React a cada frame.
//   O loop usa requestAnimationFrame e e cancelado no cleanup (sem vazamentos).
// =============================================================================
import { useCallback, useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site.config";

/** Um ponto do cordao (modelo de Verlet). */
interface VPoint {
  x: number;
  y: number;
  oldx: number;
  oldy: number;
  pinned: boolean;
}

export function useLanyardPhysics() {
  // Refs para os elementos do DOM que a fisica controla diretamente.
  const containerRef = useRef<HTMLDivElement>(null); // area onde tudo vive
  const bandRef = useRef<SVGPathElement>(null); // caminho (linha) do cordao
  const cardRef = useRef<HTMLDivElement>(null); // o cartao pendurado

  // Estado SO para refletir o cursor (grab/grabbing) na UI.
  const [isDragging, setIsDragging] = useState(false);

  // Estruturas mutaveis da simulacao (em refs p/ nao causar re-render).
  const points = useRef<VPoint[]>([]);
  const dragging = useRef(false);
  const pointer = useRef({ x: 0, y: 0 });
  const anchor = useRef({ x: 0, y: 0 });
  const restLen = useRef(16);

  // (Re)inicializa os pontos do cordao conforme o tamanho do container.
  const setup = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const { clientWidth: w, clientHeight: h } = el;

    const { segments } = siteConfig.lanyard;
    // Pino: topo do container, levemente a direita do centro (como no video).
    anchor.current = { x: w * 0.5, y: Math.max(8, h * 0.04) };
    // Comprimento total do cordao ~ 40% da altura (limitado p/ telas extremas).
    const total = Math.min(Math.max(h * 0.4, 150), 360);
    restLen.current = total / segments;

    // Cria os pontos empilhados verticalmente a partir do pino.
    points.current = Array.from({ length: segments + 1 }, (_, i) => {
      const x = anchor.current.x;
      const y = anchor.current.y + i * restLen.current;
      return { x, y, oldx: x, oldy: y, pinned: i === 0 };
    });
  }, []);

  useEffect(() => {
    setup();

    const { gravity, damping, stiffness } = siteConfig.lanyard;
    const RELAX_ITERATIONS = 16; // mais iteracoes = cordao mais "rigido"/estavel
    let raf = 0;

    // ---- UM PASSO DA SIMULACAO --------------------------------------------
    const simulate = () => {
      const pts = points.current;
      if (pts.length === 0) return;

      // (1) Integracao de Verlet: aplica inercia + gravidade.
      for (const p of pts) {
        if (p.pinned) continue;
        const vx = (p.x - p.oldx) * damping;
        const vy = (p.y - p.oldy) * damping;
        p.oldx = p.x;
        p.oldy = p.y;
        p.x += vx;
        p.y += vy + gravity; // gravidade puxa para baixo (eixo y cresce p/ baixo)
      }

      // (2) Relaxamento das juntas: mantem a distancia entre pontos vizinhos.
      for (let it = 0; it < RELAX_ITERATIONS; it++) {
        for (let i = 0; i < pts.length - 1; i++) {
          const a = pts[i];
          const b = pts[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.0001;
          const diff = ((restLen.current - dist) / dist) * stiffness;
          const offx = dx * 0.5 * diff;
          const offy = dy * 0.5 * diff;
          if (!a.pinned) { a.x -= offx; a.y -= offy; }
          if (!b.pinned) { b.x += offx; b.y += offy; }
        }
        // Re-fixa o pino (a relaxacao pode te-lo deslocado).
        pts[0].x = anchor.current.x;
        pts[0].y = anchor.current.y;
      }

      // (3) Se estiver arrastando, a ponta segue o ponteiro. Atualizamos a
      //     posicao "antiga" antes para que, ao SOLTAR, sobre velocidade
      //     (o cartao "voa" um pouco — sensacao natural).
      if (dragging.current) {
        const last = pts[pts.length - 1];
        last.oldx = last.x;
        last.oldy = last.y;
        last.x = pointer.current.x;
        last.y = pointer.current.y;
      }

      // (4) Desenha: atualiza o caminho do cordao e a posicao/rotacao do cartao.
      draw();
      raf = requestAnimationFrame(simulate);
    };

    // ---- DESENHO (escreve direto no DOM, sem re-render) -------------------
    const draw = () => {
      const pts = points.current;
      // 4a) Caminho do cordao: uma polyline suave passando por todos os pontos.
      if (bandRef.current) {
        let d = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
        for (let i = 1; i < pts.length; i++) {
          d += ` L ${pts[i].x.toFixed(2)} ${pts[i].y.toFixed(2)}`;
        }
        bandRef.current.setAttribute("d", d);
      }

      // 4b) Cartao: posicionado na ponta, rotacionado conforme o ultimo trecho.
      if (cardRef.current) {
        const last = pts[pts.length - 1];
        const prev = pts[pts.length - 2];
        // Angulo do ultimo segmento em relacao a vertical (0 = reto p/ baixo).
        const angle = Math.atan2(last.x - prev.x, last.y - prev.y);
        const deg = (angle * 180) / Math.PI;
        // translate3d ativa aceleracao por GPU (animacao suave).
        cardRef.current.style.transform =
          `translate3d(${last.x}px, ${last.y}px, 0) translateX(-50%) rotate(${deg}deg)`;
      }
    };

    // ---- ENTRADA (ponteiro) ------------------------------------------------
    const toLocal = (clientX: number, clientY: number) => {
      const rect = containerRef.current!.getBoundingClientRect();
      return { x: clientX - rect.left, y: clientY - rect.top };
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging.current) return;
      pointer.current = toLocal(e.clientX, e.clientY);
    };
    const onUp = () => {
      dragging.current = false;
      setIsDragging(false);
    };

    // ResizeObserver: recalcula tudo se o container mudar de tamanho (responsivo).
    const ro = new ResizeObserver(() => setup());
    if (containerRef.current) ro.observe(containerRef.current);

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    raf = requestAnimationFrame(simulate);

    // Cleanup: encerra loop, observers e listeners (sem vazamento de memoria).
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
    // segments entra como dep so para satisfazer lints; setup ja o usa.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setup]);

  // Handler exposto: inicia o arrasto quando o usuario clica no cartao.
  const onPointerDown = useCallback((e: React.PointerEvent) => {
    const rect = containerRef.current!.getBoundingClientRect();
    pointer.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    dragging.current = true;
    setIsDragging(true);
  }, []);

  return { containerRef, bandRef, cardRef, onPointerDown, isDragging };
}
