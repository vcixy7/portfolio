import { useState, type FormEvent } from "react";
import { SendHorizonal, Mail, Linkedin, Github } from "lucide-react";
import { content } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";

export function ContactForm() {
  const c = content.contact;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const subject = encodeURIComponent(`Contato de ${name || "Visitante"}`);
    const body = encodeURIComponent(
      `Nome: ${name}\nEmail: ${email}\n\n${message}`,
    );

    window.location.href = `mailto:viniciusaraujo.dev1@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <Reveal className="w-full h-full">
      <div className="flex h-full flex-col rounded-3xl border border-line/10 bg-surface/40 p-6 sm:p-8">
        <h3 className="font-display text-2xl font-bold">{c.formTitle}</h3>
        <p className="mt-2 text-sm text-muted">{c.formSubtitle}</p>

        {/* 1. Transformamos o formulário em um container flexível que ocupa o resto do espaço */}
        <form onSubmit={handleSubmit} className="mt-6 flex flex-grow flex-col">
          {/* 2. PARTE DE CIMA: Inputs agrupados */}
          <div className="space-y-4">
            <input
              type="text"
              placeholder={c.fields.name}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-line/10 bg-background/60 px-4 py-3 text-sm placeholder:text-muted/60 focus:border-accent/50 focus:outline-none"
            />

            <input
              type="email"
              placeholder={c.fields.email}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-line/10 bg-background/60 px-4 py-3 text-sm placeholder:text-muted/60 focus:border-accent/50 focus:outline-none"
            />

            <textarea
              rows={5}
              placeholder={c.fields.message}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full resize-none rounded-xl border border-line/10 bg-background/60 px-4 py-3 text-sm placeholder:text-muted/60 focus:border-accent/50 focus:outline-none"
            />
          </div>

          {/* 3. PARTE DE BAIXO: O "mt-auto" empurra este bloco todo para o final do card */}
          <div className="mt-auto pt-6 space-y-6">
            {/* Botão de Enviar */}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3 text-sm font-semibold text-background transition-all duration-300 hover:shadow-glow"
            >
              <SendHorizonal className="h-4 w-4" />
              {c.submit}
            </button>

            {/* Redes Sociais */}
            <div className="h-[170px] rounded-2xl border border-line/10 bg-background/30 p-4">
              <h4 className="font-semibold">{c.connectTitle}</h4>

              <div className="mt-4 space-y-3">
                <a
                  href="mailto:viniciusaraujo.dev1@gmail.com"
                  className="flex items-center gap-3 text-sm text-muted hover:text-foreground"
                >
                  <Mail className="h-4 w-4" />
                  Email
                </a>

                <a
                  href="https://www.linkedin.com/in/vinicius-araujo-bb05232a9/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-sm text-muted hover:text-foreground"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>

                <a
                  href="https://github.com/vcixy7"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-sm text-muted hover:text-foreground"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </form>
      </div>
    </Reveal>
  );
}
