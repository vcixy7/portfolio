# Clean Portfolio — reprodução de alta fidelidade (engenharia reversa de vídeo)

Reconstrução do portfólio **"rifqi.dev — Rifqi Muhammad Aliya"** a partir de um vídeo,
feita para ser **estudada e personalizada**: código limpo, componentizado e
**comentado de forma didática** em todos os arquivos.

> Relatório completo da análise do vídeo: [`../_analysis/RELATORIO-ANALISE.md`](../_analysis/RELATORIO-ANALISE.md)

---

## 1. Stack

| Camada | Tecnologia | Por quê |
|--------|-----------|---------|
| Build/Dev | **Vite** | HMR instantâneo, build rápido |
| UI | **React 18 + TypeScript** | componentização + tipagem segura |
| Estilo | **Tailwind CSS** | utilitários + tema via variáveis CSS |
| Animação | **Framer Motion** | reveals, transições, layout animations |
| Física do crachá | **Hook próprio (Verlet 2D)** | leve, sem assets 3D — ver §11 |
| Ícones | **lucide-react** (UI) + **react-icons/si** (marcas) | fáceis de trocar |
| Comentários | **camada de serviço** (localStorage) | trocável por Firebase/Supabase — ver §10 |

---

## 2. Como rodar

```bash
npm install      # instala dependências
npm run dev      # ambiente de desenvolvimento (http://localhost:5173)
npm run build    # build de produção (gera /dist)
npm run preview  # serve o build de produção localmente
```

Requisitos: Node 18+.

---

## 3. Estrutura de pastas

```
clean-portfolio/
├─ public/assets/            # IMAGENS (troque os arquivos aqui)
│  ├─ profile.svg            #   foto do crachá (lanyard)
│  ├─ about.svg              #   retrato da seção About
│  └─ projects/*            #   thumbnails dos projetos
├─ src/
│  ├─ index.css              # ⭐ TEMA: cores, fontes, grid (FONTE DA VERDADE)
│  ├─ main.tsx               # ponto de entrada (monta o App)
│  ├─ App.tsx                # orquestra preloader + layout das seções
│  ├─ config/
│  │  ├─ site.config.ts      # ⭐ liga/desliga recursos e tempos de animação
│  │  └─ assets.ts           # ⭐ mapa central de caminhos de imagem
│  ├─ data/                  # ⭐ TODO o conteúdo (textos, listas)
│  │  ├─ content.ts          #   todos os textos do site
│  │  ├─ navigation.ts       #   links da navbar
│  │  ├─ projects.ts         #   cards de projeto
│  │  ├─ certificates.ts     #   certificados
│  │  ├─ techStack.ts        #   ícones de tecnologias
│  │  ├─ stats.ts            #   números das estatísticas
│  │  └─ socials.ts          #   redes sociais
│  ├─ types/index.ts         # contratos de dados (tipos TS)
│  ├─ hooks/                 # lógica reutilizável (sem UI)
│  │  ├─ useTypingEffect.ts  #   efeito máquina de escrever
│  │  ├─ useActiveSection.ts #   scroll-spy da navbar
│  │  ├─ useCountUp.ts       #   contagem crescente dos números
│  │  ├─ useLanyardPhysics.ts#   física 2D do crachá
│  │  └─ useLockBodyScroll.ts#   trava o scroll (preloader/menu)
│  ├─ services/
│  │  └─ commentsService.ts  # leitura/escrita dos comentários (trocável)
│  ├─ lib/
│  │  ├─ animations.ts       # "receitas" de animação (variants do Framer)
│  │  └─ cn.ts               # helper p/ juntar classes CSS
│  └─ components/
│     ├─ ui/                 # primitivos: Button, Tag, Reveal, Eyebrow...
│     ├─ layout/             # Navbar, Footer
│     ├─ preloader/          # WelcomeScreen (a intro)
│     ├─ lanyard/            # Lanyard + IdCard (o crachá pendurado)
│     └─ sections/           # Hero, About, Portfolio, Contact
└─ ...configs (vite, tailwind, tsconfig, postcss)
```

> Os itens marcados com ⭐ são os pontos de personalização. Você raramente
> precisa abrir os componentes para mudar conteúdo/aparência.

---

## 4. Arquitetura (como tudo se conecta)

A regra de ouro é **separar responsabilidades**:

```
DADOS (data/ + config/)  →  HOOKS/SERVICES (lógica)  →  COMPONENTES (UI)
        textos/imagens          física/timers/dados          só renderiza
```

- **Componentes não têm texto nem caminho de imagem escritos no meio do JSX.**
  Eles importam de `data/` e `config/`. Isso é o que permite trocar conteúdo
  sem tocar na lógica.
- **A lógica que “se mexe sozinha”** (física, digitação, contadores, scroll-spy)
  vive em **hooks** — testável e reutilizável.
- **A persistência** (comentários) vive numa **camada de serviço**, então a UI
  não sabe se é localStorage, Firebase ou uma API.
- **As animações** têm “receitas” centrais em `lib/animations.ts` e tempos em
  `config/site.config.ts` — um lugar só para mudar o ritmo do site.

Fluxo de render: `main.tsx` → `App.tsx` → (`WelcomeScreen` por cima) + `Navbar`
+ `main` com as seções (`Hero`, `About`, `PortfolioShowcase`, `Contact`) + `Footer`.

---

## 5. Animações (onde, gatilho, efeito)

| Animação | Arquivo | Gatilho | Efeito |
|----------|---------|---------|--------|
| Intro (preloader) | `WelcomeScreen.tsx` | load | ícones + texto entram escalonados; sai deslizando p/ cima |
| Reveal das seções | `ui/Reveal.tsx` (+ `lib/animations.ts`) | entrar na viewport | fade + sobe; listas escalonam (stagger) |
| Digitação do cargo | `hooks/useTypingEffect.ts` | hero visível | digita/apaga papéis em loop + cursor piscando |
| Crachá pendurado | `hooks/useLanyardPhysics.ts` | contínuo / arrasto | balança por gravidade; pode ser arrastado |
| Contadores (stats) | `hooks/useCountUp.ts` | card na viewport | número conta de 0 ao valor |
| Sublinhado da navbar | `Navbar.tsx` (`layoutId`) | scroll | linha desliza p/ o link da seção atual |
| Pílula das abas | `Tabs.tsx` (`layoutId`) | clique | pílula desliza entre Projects/Certificates/Tech |
| Troca de aba | `PortfolioShowcase.tsx` (`AnimatePresence`) | clique | cross-fade do conteúdo |
| Hovers | nos próprios componentes | mouse | elevação + borda que acende |

Ajuste fino de tempo/intensidade: **`src/config/site.config.ts`** (durações,
velocidade de digitação, gravidade/amortecimento do crachá) e
**`src/lib/animations.ts`** (distância/easing dos reveals).

---

## 6. Interações

- **Navbar:** clicar rola suavemente até a seção; o link ativo é detectado por
  `IntersectionObserver` (`useActiveSection`). No mobile, vira menu hamburguer.
- **Crachá (lanyard):** segurar → arrastar → soltar; ele balança até parar.
- **Abas do Portfolio:** alternam entre projetos, certificados e tecnologias.
- **Formulário de contato:** valida e mostra estado “Sent!” (conecte um serviço
  de e-mail real no `handleSubmit` de `ContactForm.tsx`).
- **Comentários:** nome + texto + imagem (preview) → “Post Comment” adiciona à lista.

---

## 7. Como TROCAR IMAGENS

1. Coloque o arquivo em `public/assets/...` (ex.: `public/assets/me.jpg`).
2. Atualize o caminho em **`src/config/assets.ts`** (ex.: `profile: "/assets/me.jpg"`).

Pronto — todos os componentes leem desse mapa. Aceita também URL remota
(`https://...`). A foto do crachá fica melhor em proporção vertical (3:4);
os thumbnails de projeto em 16:10; certificados em 4:3.

---

## 8. Como TROCAR CORES (retematizar)

Edite **apenas** o bloco `:root` de **`src/index.css`**. As cores estão em
formato `R G B`:

```css
--color-accent: 252 238 33;   /* troque o amarelo da marca aqui */
--color-background: 5 5 5;     /* fundo */
--color-foreground: 245 245 245; /* texto */
```

Como o `tailwind.config.js` aponta para essas variáveis, classes como
`bg-accent`, `text-foreground`, `border-line` mudam no site inteiro
automaticamente. Para mudar a tipografia, troque os `--font-*` (e os links de
fonte no `index.html`).

---

## 9. Como TROCAR TEXTOS

Tudo está em **`src/data/content.ts`** (hero, about, showcase, contact, footer,
preloader). Listas específicas:

- Links da navbar → `src/data/navigation.ts`
- Projetos → `src/data/projects.ts`
- Certificados → `src/data/certificates.ts`
- Tecnologias → `src/data/techStack.ts`
- Estatísticas → `src/data/stats.ts`
- Redes sociais → `src/data/socials.ts`

Nenhum texto está escrito dentro dos componentes.

---

## 10. Trocar o backend dos comentários (localStorage → Firebase/Supabase)

Reescreva **somente** `src/services/commentsService.ts`, mantendo as assinaturas:

```ts
export async function getComments(): Promise<Comment[]>
export async function addComment(input: NewComment): Promise<Comment>
```

A UI (`Comments.tsx`) não muda. Ex.: implemente `getComments` com uma query no
Firestore e `addComment` com `addDoc`. As funções já são `async`.

---

## 11. Adicionar uma nova seção (sem refatorar)

1. Crie `src/components/sections/MinhaSecao/MinhaSecao.tsx` com
   `<section id="minha-secao">` e use `<Reveal>` para animar.
2. Importe e inclua no `<main>` de `App.tsx`.
3. (Opcional) adicione um link em `src/data/navigation.ts` (`href: "#minha-secao"`)
   — o scroll-spy passa a destacá-la automaticamente.

---

## 12. Responsividade e performance

- **Responsivo** de mobile (375px) a ultrawide: grids colapsam, títulos escalam
  por breakpoint, navbar vira menu, `overflow-x: hidden` evita rolagem lateral.
- **Performance:**
  - Imagens abaixo da dobra usam `loading="lazy"`.
  - A física do crachá escreve direto no DOM (sem re-render por frame) e usa
    `requestAnimationFrame` (cancelado no cleanup → sem vazamentos).
  - `IntersectionObserver` em vez de listeners de scroll pesados.
  - Tailwind gera só o CSS usado (purge por `content`).

---

## 13. Decisões inferidas (documentadas)

Partes não 100% visíveis no vídeo foram resolvidas pela solução mais coerente:

1. **Crachá em física 2D (Verlet)** em vez de 3D (react-three-fiber/rapier):
   mesmo efeito de balanço/arrasto, sem modelo `.glb` e muito mais leve.
2. **Comentários em `localStorage`** com camada de serviço trocável.
3. **Footer minimalista** (não aparece com nitidez no vídeo).
4. **Conteúdo textual e números** aproximados dos quadros e centralizados em `data/`.
5. O texto flutuante **"Clean Portfolio"** do vídeo é uma marca-d'água da edição
   — **não** faz parte do site e foi ignorado.
