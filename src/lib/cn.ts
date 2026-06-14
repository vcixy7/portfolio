// =============================================================================
// lib/cn.ts  —  HELPER PARA JUNTAR CLASSES CSS
// -----------------------------------------------------------------------------
// O QUE FAZ: junta varias classes em uma string, ignorando valores falsy
//            (false/undefined/null). Util para classes condicionais:
//            cn("btn", isActive && "btn--active")
// POR QUE: evita concatenacoes manuais baguncadas e `className` cheio de ifs.
// =============================================================================
export type ClassValue = string | false | null | undefined;

export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
