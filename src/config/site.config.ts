// =============================================================================
// site.config.ts  —  PAINEL DE CONTROLE DO COMPORTAMENTO DO SITE
// -----------------------------------------------------------------------------
// O QUE FAZ: liga/desliga recursos e ajusta tempos de animacao SEM tocar na
//            logica dos componentes.
// COMO USAR: mude os valores aqui; os hooks/componentes leem deste objeto.
// =============================================================================

export const siteConfig = {
  // -- PRELOADER (tela "Welcome to my Portfolio Website") --------------------
  preloader: {
    enabled: true, // false = pula a intro e vai direto pro site
    /** Quanto tempo a tela de boas-vindas fica visivel (ms). */
    durationMs: 3800,
  },

  // -- EFEITO DE DIGITACAO (subtitulo do hero) -------------------------------
  typing: {
    typeSpeedMs: 80, // tempo para "digitar" cada caractere
    deleteSpeedMs: 40, // tempo para "apagar" cada caractere
    holdMs: 1600, // pausa com a palavra completa antes de apagar
  },

  // -- ANIMACOES DE SCROLL (reveal das secoes) -------------------------------
  reveal: {
    /** Fracao do elemento visivel para disparar (IntersectionObserver). */
    threshold: 0.15,
    /** Deslocamento vertical inicial (px) do efeito fade-up. */
    distance: 28,
    /** Duracao base do reveal (s). */
    durationS: 0.7,
    /** Atraso entre itens de uma lista escalonada (s). */
    staggerS: 0.08,
  },

  // -- LANYARD (cordao + cartao de ID arrastavel) ----------------------------
  lanyard: {
    gravity: 1.2, // forca que puxa o cartao para baixo
    damping: 0.92, // amortecimento (1 = sem perda; <1 = freia o balanco)
    segments: 18, // n. de pontos do cordao (mais = mais suave)
    stiffness: 1, // rigidez das juntas do cordao (0..1)
  },

  // -- CONTATO (formulario -> email de verdade via Web3Forms) ----------------
  contact: {
    /**
     * COLE AQUI a sua "access key" gratuita do Web3Forms.
     *
     * COMO OBTER (1 minuto, sem criar conta):
     *   1) Acesse https://web3forms.com
     *   2) Em "Create your Access Key", informe: viniciusaraujo.dev1@gmail.com
     *   3) Confirme o email que chega na sua caixa de entrada.
     *   4) Copie a chave recebida e cole abaixo (entre as aspas).
     *
     * A partir dai, toda mensagem enviada pelo formulario chega NESSE Gmail.
     * Obs.: esta chave pode ficar publica no codigo (ela so permite ENVIAR
     * para o email cadastrado, ninguem consegue ler suas mensagens com ela).
     */
    web3formsAccessKey: "COLE_AQUI_SUA_ACCESS_KEY",
  },
} as const;
