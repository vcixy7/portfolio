// =============================================================================
// services/commentsService.ts  —  CAMADA DE DADOS DOS COMENTARIOS
// -----------------------------------------------------------------------------
// O QUE FAZ: le e grava os comentarios. Esta implementacao usa `localStorage`
//            (funciona offline, sem backend). A API e ASSINCRONA de proposito.
//
// POR QUE ASSINCRONA / POR QUE UMA "CAMADA DE SERVICO":
//   A UI (componente Comments) NAO sabe de onde vem os dados — so chama
//   getComments()/addComment(). Assim voce pode trocar este arquivo por uma
//   versao Firebase/Supabase/REST SEM TOCAR na interface. O contrato (as
//   funcoes async abaixo) e o unico ponto de acoplamento.
//
//   Ex.: para Firebase, reimplemente getComments/addComment usando Firestore
//   e mantenha as mesmas assinaturas. (Ver README -> "Trocar backend".)
// =============================================================================
import type { Comment } from "@/types";

const STORAGE_KEY = "clean-portfolio:comments";

/** Comentario inicial (o "dono" do site) — exibido quando ainda nao ha outros. */
const SEED: Comment[] = [
  {
    id: "seed-owner",
    name: "Vinicius Araújo",
    message: "Obrigado por visitar meu portfólio! Deixe um comentário 👋",
    photo: null,
    createdAt: new Date("2026-01-01T10:00:00").toISOString(),
    isOwner: true,
  },
];

/** Le todos os comentarios do armazenamento (ordenados do mais novo p/ o velho). */
export async function getComments(): Promise<Comment[]> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const stored: Comment[] = raw ? JSON.parse(raw) : [];
    // Mostra os do usuario primeiro e o seed do dono por ultimo.
    return [...stored]
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .concat(SEED);
  } catch {
    // Em caso de JSON corrompido, devolve ao menos o seed.
    return [...SEED];
  }
}

/** Dados que o formulario envia (sem id/data — gerados aqui). */
export interface NewComment {
  name: string;
  message: string;
  photo: string | null;
}

/** Cria um comentario e devolve o objeto salvo. */
export async function addComment(input: NewComment): Promise<Comment> {
  const comment: Comment = {
    id: crypto.randomUUID(),
    name: input.name.trim() || "Anonymous",
    message: input.message.trim(),
    photo: input.photo,
    createdAt: new Date().toISOString(),
  };

  const raw = localStorage.getItem(STORAGE_KEY);
  const stored: Comment[] = raw ? JSON.parse(raw) : [];
  stored.push(comment);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
  return comment;
}
