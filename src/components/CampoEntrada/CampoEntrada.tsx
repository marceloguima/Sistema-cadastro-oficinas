import styles from "./CampoEntrada.module.css";

interface CampoEntradaProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (valor: string) => void;
  type: string;
}

export function CampoEntrada({ label, placeholder, value, onChange, type= "text" }: CampoEntradaProps) {
  return (
    <div className={styles.campo}>
      <label className={styles.label}>{label}</label>
      <input
        className={styles.input}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}