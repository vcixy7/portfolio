// =============================================================================
// data/techStack.ts  —  ABA "TECH STACK"
// -----------------------------------------------------------------------------
// Icones de marca vem de "react-icons/si" (Simple Icons). Para adicionar uma
// tecnologia: importe o icone Si<Nome> e adicione um item com nome + cor.
// =============================================================================
import {
  SiReact,
  SiTypescript,
  SiFirebase,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiPython,
  SiAngular,
  SiNodedotjs,
  SiGit,
} from "react-icons/si";
import type { Tech } from "@/types";

export const techStack: Tech[] = [
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS3", icon: SiCss, color: "#1572B6" },
  { name: "Angular", icon: SiAngular, color: "#DD0031" },
  { name: "Python", icon: SiPython, color: "#3776AB" },
  { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
  { name: "Git", icon: SiGit, color: "#F05032" },
];
