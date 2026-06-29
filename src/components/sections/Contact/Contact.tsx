// =============================================================================
// sections/Contact/Contact.tsx  —  SECAO DE CONTATO (AUTOSSUFICIENTE)
// -----------------------------------------------------------------------------
// Reune, num so arquivo, os 3 blocos da area de contato:
//   1) ContactForm  : formulario que envia email de verdade (Web3Forms).
//   2) CommentsPanel: mural de comentarios (localStorage via commentsService).
//   3) Contact      : a secao, com as 2 colunas de MESMA ALTURA.
//
// ALTURAS IGUAIS: a grade usa `lg:items-stretch` + cada card e `h-full`.
//
// BOTOES ALINHADOS: em cada card o BOTAO e o ULTIMO elemento, dentro de um bloco
//   com `mt-auto` (colado no fundo). Como os dois cards tem a mesma altura, os
//   dois botoes ficam exatamente na mesma linha e do mesmo tamanho. O conteudo
//   variavel (redes sociais / lista de comentarios) fica ACIMA do botao.
//
// Tudo embutido aqui de proposito: evita arquivos separados que se perdem.
// =============================================================================
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  User,
  Mail,
  MessageSquare,
  Send,
  CheckCircle2,
  Loader2,
  AlertCircle,
  ImageUp,
  ShieldCheck,
} from "lucide-react";
import { content } from "@/data/content";
import { socials } from "@/data/socials";
import { siteConfig } from "@/config/site.config";
import { getComments, addComment } from "@/services/commentsService";
import type { Comment } from "@/types";
import { Reveal } from "@/components/ui/Reveal";
import { GridBackground } from "@/components/ui/GridBackground";

// ===========================================================================
// 1) FORMULARIO DE CONTATO (envio real via Web3Forms)
// ---------------------------------------------------------------------------
// Ao enviar, faz POST para o Web3Forms, que repassa a mensagem para o SEU email.
// A chave fica em site.config.ts -> contact.web3formsAccessKey (ver README).
// ===========================================================================
type Status = "idle" | "sending" | "sent" | "error";

function ContactForm() {
  const { contact } = content;
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget; // captura agora (some apos o await)
    setStatus("sending");

    try {
      const formData = new FormData(form); // ja coleta name/email/message
      formData.append("access_key", siteConfig.contact.web3formsAccessKey);
      formData.append("subject", "Nova mensagem pelo portfólio");
      formData.append("from_name", "Portfólio — Formulário de Contato");

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (data.success) {
        setStatus("sent");
        form.reset();
        setTimeout(() => setStatus("idle"), 4000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const fieldClass =
    "w-full rounded-xl border border-line/10 bg-background/60 py-3 pl-11 pr-4 " +
    "text-sm text-foreground placeholder:text-muted/60 " +
    "transition-colors focus:border-accent/50 focus:outline-none";

  return (
    <Reveal className="h-full">
      <div className="flex h-full flex-col rounded-3xl border border-line/10 bg-surface/40 p-6 sm:p-8">
        <h3 className="font-display text-2xl font-bold">{contact.formTitle}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{contact.formSubtitle}</p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-grow flex-col">
          {/* INPUTS (topo) */}
          <div className="space-y-4">
            {/* HONEYPOT anti-spam: invisivel p/ humanos; bots tendem a marcar. */}
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

            <div className="relative">
              <User className="pointer-events-none absolute left-4 top-3.5 h-4 w-4 text-muted" />
              <input required name="name" placeholder={contact.fields.name} className={fieldClass} />
            </div>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-4 top-3.5 h-4 w-4 text-muted" />
              <input required type="email" name="email" placeholder={contact.fields.email} className={fieldClass} />
            </div>
            <div className="relative">
              <MessageSquare className="pointer-events-none absolute left-4 top-3.5 h-4 w-4 text-muted" />
              <textarea
                required
                name="message"
                rows={5}
                placeholder={contact.fields.message}
                className={`${fieldClass} resize-none`}
              />
            </div>
          </div>

          {/* BLOCO FINAL colado no fundo (mt-auto). Ordem: redes -> erro -> BOTAO.
              O botao e o ULTIMO => fica alinhado com o botao dos comentarios. */}
          <div className="mt-auto space-y-4 pt-6">
            <div className="border-t border-line/10 pt-6">
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
                {contact.connectTitle}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-line/10 px-3 py-2 text-xs text-muted transition-colors hover:border-accent/40 hover:text-foreground"
                  >
                    <s.icon className="h-4 w-4" />
                    {s.label}
                  </a>
                ))}
              </div>
            </div>

            {status === "error" && (
              <p className="flex items-center gap-2 text-xs text-red-400">
                <AlertCircle className="h-4 w-4 shrink-0" />
                Não foi possível enviar. Confira a access key em site.config.ts e sua conexão.
              </p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3 text-sm font-semibold text-background transition-all duration-300 hover:shadow-glow disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "sending" && (<><Loader2 className="h-4 w-4 animate-spin" /> Enviando...</>)}
              {status === "sent" && (<><CheckCircle2 className="h-4 w-4" /> Enviado!</>)}
              {(status === "idle" || status === "error") && (<><Send className="h-4 w-4" /> {contact.submit}</>)}
            </button>
          </div>
        </form>
      </div>
    </Reveal>
  );
}

// ===========================================================================
// 2) MURAL DE COMENTARIOS (persistencia via commentsService -> localStorage)
// ===========================================================================
function CommentsPanel() {
  const c = content.contact.comments;

  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    getComments().then((list) => {
      setComments(list);
      setLoading(false);
    });
  }, []);

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    await addComment({ name, message, photo });
    setComments(await getComments());
    setName("");
    setMessage("");
    setPhoto(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <Reveal className="h-full">
      <div className="flex h-full flex-col rounded-3xl border border-line/10 bg-surface/40 p-6 sm:p-8">
        <h3 className="font-display text-2xl font-bold">{c.title}</h3>
        <p className="mt-1 text-xs text-muted">{c.subtitle}</p>

        <div className="mt-6 flex flex-grow flex-col">
          {/* INPUTS (topo) */}
          <form id="comment-form" onSubmit={handleSubmit} className="space-y-3">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={c.name}
              className="w-full rounded-xl border border-line/10 bg-background/60 px-4 py-3 text-sm placeholder:text-muted/60 focus:border-accent/50 focus:outline-none"
            />
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={c.message}
              rows={3}
              className="w-full resize-none rounded-xl border border-line/10 bg-background/60 px-4 py-3 text-sm placeholder:text-muted/60 focus:border-accent/50 focus:outline-none"
            />

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-lg border border-line/10 px-3 py-2 text-xs text-muted transition-colors hover:border-accent/40 hover:text-foreground"
              >
                <ImageUp className="h-4 w-4" /> {c.upload}
              </button>
              <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />
              {photo && <img src={photo} alt="preview" className="h-9 w-9 rounded-md object-cover" />}
            </div>
          </form>

          {/* BLOCO FINAL colado no fundo (mt-auto). Ordem: lista -> BOTAO.
              O botao e o ULTIMO => fica alinhado com o botao do formulario. */}
          <div className="mt-auto space-y-4 pt-6">
            {/* Lista de comentarios com altura fixa (rola internamente). */}
            <div className="h-[170px] space-y-3 overflow-y-auto pr-2">
              {loading && <p className="text-center text-xs text-muted">Loading…</p>}
              {!loading && comments.length === 0 && (
                <p className="text-center text-xs text-muted">{c.empty}</p>
              )}

              <AnimatePresence initial={false}>
                {comments.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex gap-3 rounded-2xl border border-line/10 bg-background/40 p-4"
                  >
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent/15 font-display text-sm font-bold text-accent">
                      {item.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-sm font-semibold">{item.name}</span>
                        {item.isOwner && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-accent/15 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-accent">
                            <ShieldCheck className="h-3 w-3" /> Owner
                          </span>
                        )}
                      </div>
                      <p className="mt-1 break-words text-xs leading-relaxed text-muted">{item.message}</p>
                      {item.photo && (
                        <img src={item.photo} alt="attachment" className="mt-2 max-h-40 rounded-lg object-cover" />
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <button
              type="submit"
              form="comment-form"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3 text-sm font-semibold text-background transition-all duration-300 hover:shadow-glow"
            >
              <Send className="h-4 w-4" /> {c.submit}
            </button>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

// ===========================================================================
// 3) SECAO (titulo + 2 colunas de mesma altura)
// ===========================================================================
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

        {/* items-stretch: as 2 colunas crescem ate a altura da mais alta;
            como cada card e h-full, ambos ficam exatamente do mesmo tamanho. */}
        <div className="grid gap-6 lg:grid-cols-2 lg:items-stretch">
          <ContactForm />
          <CommentsPanel />
        </div>
      </div>
    </section>
  );
}
