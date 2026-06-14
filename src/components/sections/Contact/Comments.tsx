import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ImageUp, SendHorizonal, ShieldCheck } from "lucide-react";
import { content } from "@/data/content";
import { getComments, addComment } from "@/services/commentsService";
import type { Comment } from "@/types";

export function Comments() {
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

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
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
    <div className="flex h-full flex-col rounded-3xl border border-line/10 bg-surface/40 p-6 sm:p-8">
      <h3 className="font-display text-2xl font-bold">{c.title}</h3>
      <p className="mt-1 text-xs text-muted">{c.subtitle}</p>

      {/* 1. Container flexível que preenche o espaço restante */}
      <div className="mt-6 flex flex-grow flex-col">
        {/* 2. PARTE DE CIMA: Inputs (Note o ID no formulário) */}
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

          {/* Upload de imagem */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-lg border border-line/10 px-3 py-2 text-xs text-muted transition-colors hover:border-accent/40 hover:text-foreground"
            >
              <ImageUp className="h-4 w-4" /> {c.upload}
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="hidden"
            />
            {photo && (
              <img
                src={photo}
                alt="preview"
                className="h-9 w-9 rounded-md object-cover"
              />
            )}
          </div>
        </form>

        {/* 3. PARTE DE BAIXO: O "mt-auto" empurra o botão e a lista pro final */}
        <div className="mt-auto pt-6 space-y-6">
          {/* O form="comment-form" diz pro botão submeter o form lá de cima! */}
          <button
            type="submit"
            form="comment-form"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3 text-sm font-semibold text-background transition-all duration-300 hover:shadow-glow"
          >
            <SendHorizonal className="h-4 w-4" /> {c.submit}
          </button>

          {/* 4. LISTA DE COMENTÁRIOS com altura fixa calculada para empatar com a box de redes sociais */}
          <div className="h-[170px] space-y-3 overflow-y-auto pr-2">
            {loading && (
              <p className="text-center text-xs text-muted">Loading…</p>
            )}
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
                      <span className="truncate text-sm font-semibold">
                        {item.name}
                      </span>
                      {item.isOwner && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-accent/15 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-accent">
                          <ShieldCheck className="h-3 w-3" /> Owner
                        </span>
                      )}
                    </div>
                    <p className="mt-1 break-words text-xs leading-relaxed text-muted">
                      {item.message}
                    </p>
                    {item.photo && (
                      <img
                        src={item.photo}
                        alt="attachment"
                        className="mt-2 max-h-40 rounded-lg object-cover"
                      />
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
