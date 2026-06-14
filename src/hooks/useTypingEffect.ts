// =============================================================================
// hooks/useTypingEffect.ts  —  EFEITO MAQUINA DE ESCREVER
// -----------------------------------------------------------------------------
// O QUE FAZ: recebe uma lista de palavras e devolve um texto que "digita" e
//            "apaga" cada uma em loop (o subtitulo do hero usa isto).
// QUANDO RODA: continuamente enquanto o componente estiver montado.
// COMO FUNCIONA: um unico loop baseado em setTimeout que se reagenda. Toda a
//   variacao de tempo (digitar/segurar/apagar) e calculada DENTRO do loop, sem
//   depender do estado React — por isso o efeito roda so uma vez (deps estaveis)
//   e nao recria timers a cada caractere. Isso evita timers duplicados e bugs
//   de "ritmo".
// IMPACTO NA UI: cria a sensacao de um titulo "vivo" que alterna papeis.
// PERFORMANCE: um unico timer ativo; limpo no cleanup (sem vazamentos).
// =============================================================================
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site.config";

export function useTypingEffect(words: readonly string[]): string {
  const [text, setText] = useState("");

  useEffect(() => {
    if (words.length === 0) return;

    const { typeSpeedMs, deleteSpeedMs, holdMs } = siteConfig.typing;
    let wordIndex = 0; // qual palavra estamos exibindo
    let charCount = 0; // quantos caracteres estao visiveis agora
    let deleting = false; // fase atual: digitando ou apagando
    let timer: ReturnType<typeof setTimeout>;

    const loop = () => {
      const current = words[wordIndex];

      // Avanca/recua 1 caractere e atualiza a tela.
      charCount += deleting ? -1 : 1;
      setText(current.slice(0, charCount));

      // Define o atraso do proximo passo conforme a fase.
      // (anotado como number para aceitar tambem o holdMs abaixo)
      let delay: number = deleting ? deleteSpeedMs : typeSpeedMs;

      if (!deleting && charCount === current.length) {
        // Palavra completa -> segura um tempo e comeca a apagar.
        deleting = true;
        delay = holdMs;
      } else if (deleting && charCount === 0) {
        // Apagou tudo -> proxima palavra (volta ao inicio da lista no fim).
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        delay = typeSpeedMs;
      }

      timer = setTimeout(loop, delay);
    };

    timer = setTimeout(loop, typeSpeedMs);
    // Cleanup: cancela o timer pendente ao desmontar/re-rodar (StrictMode-safe).
    return () => clearTimeout(timer);
  }, [words]);

  return text;
}
