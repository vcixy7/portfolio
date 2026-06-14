// =============================================================================
// sections/About/About.tsx  —  SECAO "SOBRE MIM"
// -----------------------------------------------------------------------------
// ESTRUTURA:
//   - 2 colunas: (esq) nome grande + bio + citacao + botoes; (dir) retrato com
//     vinheta circular.
//   - Abaixo: 3 cards de estatistica (StatCard) com numeros animados.
//
// ANIMACOES: cada bloco surge com <Reveal> (fade-up) ao entrar na tela; os
//   numeros das estatisticas contam de 0 ao valor (no proprio StatCard).
// =============================================================================
import { Download, FolderGit2 } from "lucide-react";
import { content } from "@/data/content";
import { assets } from "@/config/assets";
import { stats } from "@/data/stats";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { StatCard } from "@/components/sections/About/StatCard";

export function About() {
  const { about } = content;

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          {/* ----------------------- TEXTO (esquerda) ------------------------ */}
          <Reveal stagger>
            <Reveal.Item>
              <Eyebrow>{about.eyebrow}</Eyebrow>
            </Reveal.Item>

            {/* Nome em linhas (cada palavra numa linha, fonte display). */}
            <Reveal.Item>
              <h2 className="mt-4 font-display text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">
                {about.name.map((word) => (
                  <span key={word} className="block">
                    {word}
                  </span>
                ))}
              </h2>
            </Reveal.Item>

            <Reveal.Item>
              <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted">
                {about.paragraph}
              </p>
            </Reveal.Item>

            {/* Citacao em italico com barra de destaque a esquerda. */}
            <Reveal.Item>
              <blockquote className="mt-6 border-l-2 border-accent pl-4 text-sm italic text-foreground/80">
                “{about.quote}”
              </blockquote>
            </Reveal.Item>

            {/* Botoes de acao */}
            <Reveal.Item className="mt-8 flex flex-wrap gap-3">
              <Button href={about.cvHref} icon={<Download className="h-4 w-4" />}>
                {about.primaryCta}
              </Button>
              <Button
                href="#portfolio"
                variant="secondary"
                icon={<FolderGit2 className="h-4 w-4" />}
              >
                {about.secondaryCta}
              </Button>
            </Reveal.Item>
          </Reveal>

          {/* ----------------------- RETRATO (direita) ----------------------- */}
          <Reveal className="flex justify-center">
            <div className="relative">
              {/* Halo de destaque atras do retrato */}
              <div className="absolute inset-0 -z-10 rounded-full bg-accent/15 blur-3xl" />
              <img
                src={assets.about}
                alt={about.name.join(" ")}
                loading="lazy"
                // Mascara radial = a "vinheta circular" vista no video.
                className="h-64 w-64 rounded-full object-cover grayscale sm:h-80 sm:w-80 [mask-image:radial-gradient(circle,black_60%,transparent_100%)]"
              />
            </div>
          </Reveal>
        </div>

        {/* ----------------------- ESTATISTICAS ------------------------------ */}
        <Reveal stagger className="mt-16 grid gap-4 sm:grid-cols-3">
          {stats.map((stat) => (
            <Reveal.Item key={stat.id}>
              <StatCard stat={stat} />
            </Reveal.Item>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
