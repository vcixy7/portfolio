// =============================================================================
// types/index.ts  —  CONTRATOS DE DADOS (TIPOS) DO PROJETO
// -----------------------------------------------------------------------------
// O QUE FAZ: descreve o "formato" de cada pedaco de conteudo do site.
// POR QUE: ao centralizar os tipos, o editor te avisa se um dado obrigatorio
//          faltar (ex.: esquecer o titulo de um projeto). Isso torna a edicao
//          de conteudo segura — voce nao quebra o layout por engano.
// =============================================================================

import type { ComponentType } from "react";
import type { IconType } from "react-icons";

/** Um link da barra de navegacao. `href` aponta para o id da secao (#about). */
export interface NavLink {
  label: string;
  href: string;
}

/** Um item de rede social / contato (LinkedIn, GitHub, e-mail...). */
export interface SocialLink {
  label: string;
  href: string;
  /** Icone (componente lucide-react). Trocavel sem mexer no layout. */
  icon: ComponentType<{ className?: string }>;
}

/** Um card de projeto da aba "Projects". */
export interface Project {
  id: string;
  title: string;
  description: string;
  /** Caminho da imagem (em /public/assets/...) OU URL remota. */
  image: string;
  /** Link externo do projeto; use null para mostrar "No Link". */
  link: string | null;
  /** Tecnologias exibidas como tags no card de detalhe. */
  tags: string[];
  /**
   * Texto LONGO exibido no modal de detalhes (ao clicar em "Details").
   * E aqui que voce "fala mais sobre o projeto". Opcional: se faltar, o
   * modal cai de volta na `description` curta. EDITE livremente.
   */
  details?: string;
  /**
   * Link opcional do repositorio (GitHub). Se preenchido, o modal mostra um
   * botao "Ver codigo". Deixe de fora (ou null) para nao exibir.
   */
  repo?: string | null;
}

/** Um item da aba "Services" (o que voce oferece como dev). */
export interface Service {
  id: string;
  /** Titulo curto do servico (ex.: "Sites Responsivos"). */
  title: string;
  /** Descricao de 1-2 linhas do que esta incluso. */
  description: string;
  /** Icone (componente lucide-react) exibido no topo do card. */
  icon: ComponentType<{ className?: string }>;
}

/** Um item da aba "Tech Stack". */
export interface Tech {
  name: string;
  /** Icone de marca (react-icons). */
  icon: IconType;
  /** Cor da marca (hex) usada no hover. */
  color: string;
}

/** Um card de estatistica da secao About (Projects/Certificates/...). */
export interface Stat {
  id: string;
  label: string;
  value: number;
  /** Sufixo opcional exibido apos o numero (ex.: "+"). */
  suffix?: string;
  icon: ComponentType<{ className?: string }>;
}

/** Um comentario exibido na secao Contact. */
export interface Comment {
  id: string;
  name: string;
  message: string;
  /** Imagem anexada (data URL) ou null. */
  photo: string | null;
  /** Data ISO de criacao. */
  createdAt: string;
  /** Marca o dono do site (recebe um selo). */
  isOwner?: boolean;
}
