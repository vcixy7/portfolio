// =============================================================================
// hooks/useCountUp.ts  —  CONTAGEM CRESCENTE DE NUMEROS
// -----------------------------------------------------------------------------
// O QUE FAZ: anima um numero de 0 ate `target` quando `start` vira true.
// QUANDO USAMOS: nos cards de estatistica do About (dispara ao entrar na tela).
// COMO FUNCIONA: requestAnimationFrame interpola o valor com um easing
//   (easeOutCubic), produzindo uma contagem que desacelera no fim.
// PERFORMANCE: cancela o frame no cleanup; nao usa setInterval (mais suave).
// =============================================================================
import { useEffect, useRef, useState } from "react";

export function useCountUp(target: number, start: boolean, durationMs = 1400): number {
  const [value, setValue] = useState(0);
  const frame = useRef<number>();

  useEffect(() => {
    if (!start) return;

    const startTime = performance.now();
    // easeOutCubic: rapido no inicio, suave ao se aproximar do alvo.
    const ease = (t: number) => 1 - Math.pow(1 - t, 3);

    const animate = (now: number) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      setValue(Math.round(ease(progress) * target));
      if (progress < 1) frame.current = requestAnimationFrame(animate);
    };

    frame.current = requestAnimationFrame(animate);
    // Cleanup: cancela a animacao se o componente sair antes de terminar.
    return () => {
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, [target, start, durationMs]);

  return value;
}
