// =============================================================================
// data/socials.ts  —  LINKS DE CONTATO / REDES (secao Contact + Footer)
// -----------------------------------------------------------------------------
// Os icones vem do pacote "lucide-react". Para trocar um icone, importe outro
// da mesma lib e substitua no campo `icon` — o layout nao muda.
// =============================================================================
import { Linkedin, Github, Mail, Instagram } from "lucide-react";
import type { SocialLink } from "@/types";

export const socials: SocialLink[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/vinicius-araujo-bb05232a9/",
    icon: Linkedin,
  },
  { label: "GitHub", href: "https://github.com/vcixy7", icon: Github },
  {
    label: "Instagram",
    href: "https://www.instagram.com/_araujoxml/",
    icon: Instagram,
  },
  { label: "Email", href: "mailto:viniciusaraujo.dev1@gmail.com", icon: Mail },
];
