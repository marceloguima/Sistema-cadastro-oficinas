// src/hooks/useCampoObrigatorio.ts
import { useState } from "react";
import { campoObrigatorio } from "@/utils/Validacoes";

export function useCampoObrigatorio(valorInicial: string = "") {
  const [valor, setValor] = useState(valorInicial);
  const [tocado, setTocado] = useState(false);

  const erro = tocado ? campoObrigatorio(valor) : null;

  const aoPerderFoco = () => {
    setTocado(true);
  };

  return {
    valor,
    setValor,
    erro,
    aoPerderFoco,
  };
}