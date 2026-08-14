import styles from "./CampoEntrada.module.css";
import { CircleAlert } from "lucide-react";

interface Opcao {
  value: string;
  label: string;
}

interface CampoEntradaProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (valor: string) => void;
  onBlur?: () => void;
  type?: string;
  options?: Opcao[];
  erro?: string | null;
}

export function CampoEntrada({
  label,
  placeholder,
  value,
  onChange,
  onBlur,
  type = "text",
  options = [],
  erro,
}: CampoEntradaProps) {
  return (
    <div className={styles.campo}>
      <label className={styles.label}>{label}</label>
      {type === "select" ? (
        <select className={`${styles.input} ${erro ? styles.inputComErro : ""}`} value={value} onChange={(e) => onChange(e.target.value)}>
          <option value="">{placeholder || "Selecione uma opção"}</option>
          {options.map((opcao) => (
            <option key={opcao.value} value={opcao.value}>
              {opcao.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          className={`${styles.input} ${erro ? styles.inputComErro : ""}`}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
        />
      )}
      <div className={styles.containerMensagem}>
        {erro && (
          <span className={styles.mensagemErro}>
            <CircleAlert size={14} />
            {erro}
          </span>
        )}
      </div>
    </div>
  );
}