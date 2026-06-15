# Meu Portfolio  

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
│  │  ├─ services.ts         #   Serviços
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
