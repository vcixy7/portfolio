// =============================================================================
// sections/Contact/Contact.tsx  —  SECAO DE CONTATO
// -----------------------------------------------------------------------------
// ESTRUTURA: titulo grande "Contact Me" + 2 colunas:
//   (esq) formulario de contato; (dir) sistema de comentarios.
// No mobile, as colunas empilham.
// =============================================================================
import { content } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";
import { GridBackground } from "@/components/ui/GridBackground";
import { Comments } from "@/components/sections/Contact/Comments";
import { ContactForm } from "@/components/sections/Contact/ContactForm";
export function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <GridBackground />
      <div className="container-page">
        {/* Titulo grande e discreto (estilo "marca d'agua" como no video). */}
        <Reveal className="mb-12 text-center">
          <h2 className="font-display text-4xl font-bold tracking-tight text-foreground/15 sm:text-6xl">
            {content.contact.sectionTitle}
          </h2>
        </Reveal>
<div className="grid gap-6 lg:grid-cols-2 lg:items-stretch">
  <div className="h-full flex flex-col">
    <ContactForm />
  </div>

  <div className="h-full flex flex-col">
    <Reveal className="w-full h-full">
      <Comments />
    </Reveal>
  </div>
</div>
      </div>
    </section>
  );
}
