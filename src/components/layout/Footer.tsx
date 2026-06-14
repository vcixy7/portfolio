// =============================================================================
// components/layout/Footer.tsx  —  RODAPE
// -----------------------------------------------------------------------------
// Rodape minimalista (o video nao mostra o rodape com nitidez -> decisao
// inferida, coerente com o tema). Textos vem de content.footer.
// =============================================================================
import { content } from "@/data/content";
import { socials } from "@/data/socials";

export function Footer() {
  // Substitui {year} pelo ano corrente (evita data "chumbada" no codigo).
  const copyright = content.footer.copyright.replace(
    "{year}",
    String(new Date().getFullYear()),
  );

  return (
    <footer className="border-t border-line/10 py-10">
      <div className="container-page flex flex-col items-center gap-6 text-center">
        {/* Icones das redes (reutiliza a lista central de socials). */}
        <div className="flex items-center gap-4">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className="text-muted transition-colors hover:text-accent"
            >
              <s.icon className="h-5 w-5" />
            </a>
          ))}
        </div>
        <p className="text-xs text-muted">{content.footer.text}</p>
        <p className="text-xs text-muted/60">{copyright}</p>
      </div>
    </footer>
  );
}
