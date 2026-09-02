"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { MensagemAlerta } from "../MensagemAlerta/MensagemAlerta";
import { useState } from "react";
import styles from "./SeletorMes.module.css";

const NOMES_MESES = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];

interface SeletorMesProps {
  mes: number;
  ano: number;
  onChange: (mes: number, ano: number) => void;
}

export function SeletorMes({ mes, ano, onChange }: SeletorMesProps) {

const [mensagem, setMensagem] = useState("");

  const irParaMesAnterior = () => {
    if (mes === 1) {
      onChange(12, ano - 1);
    } else {
      onChange(mes - 1, ano);
    }
  };

  const irParaProximoMes = () => {
    const dataAtual = new Date();
    const mesAtual = dataAtual.getMonth() + 1; // 1 a 12
    const anoAtual = dataAtual.getFullYear();

    // Define quais seriam o mês e ano se o usuário avançar
    const proximoMes = mes === 12 ? 1 : mes + 1;
    const proximoAno = mes === 12 ? ano + 1 : ano;

    // Verifica se o destino é no futuro
    if (proximoAno > anoAtual || (proximoAno === anoAtual && proximoMes > mesAtual)) {
      setMensagem("Não é possível avançar para meses futuros!");
      setTimeout(() => {
        setMensagem("");
      }, 5000);
      return; // Interrompe a função, não executa o onChange
    }

    if (mes === 12) {
      onChange(1, ano + 1);
    } else {
      onChange(mes + 1, ano);
    }
  };

  return (
    <div className={styles.container}>
      <span className={styles.labelPeriodo}>Periodo</span>
      <div className={styles.seletor}>
        <button type="button" className={styles.botaoSeta} onClick={irParaMesAnterior} aria-label="Mês anterior">
          <ChevronLeft size={18} />
        </button>

        <span className={styles.label}>
          {NOMES_MESES[mes - 1]} {ano}
        </span>

        <button type="button" className={styles.botaoSeta} onClick={irParaProximoMes} aria-label="Próximo mês">
          <ChevronRight size={18} />
        </button>
        {mensagem && <MensagemAlerta mensagem={mensagem} />}
      </div>
    </div>
  );
}