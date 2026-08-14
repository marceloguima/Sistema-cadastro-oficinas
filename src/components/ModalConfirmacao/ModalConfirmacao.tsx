"use client";

import { TriangleAlert } from "lucide-react";
import styles from "./ModalConfirmacao.module.css";

interface ModalConfirmacaoProps {
  titulo: string;
  mensagem: string;
  onConfirmar: () => void;
  onCancelar: () => void;
}

export function ModalConfirmacao({ titulo, mensagem, onConfirmar, onCancelar }: ModalConfirmacaoProps) {
  return (
    <div className={styles.overlay} onClick={onCancelar}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.icone}>
          <TriangleAlert size={22} />
        </div>

        <h2 className={styles.titulo}>{titulo}</h2>
        <p className={styles.mensagem}>{mensagem}</p>

        <div className={styles.acoes}>
          <button type="button" className={styles.btnCancelar} onClick={onCancelar}>
            Cancelar
          </button>
          <button type="button" className={styles.btnConfirmar} onClick={onConfirmar}>
            Apagar
          </button>
        </div>
      </div>
    </div>
  );
}