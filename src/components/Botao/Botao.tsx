import { LucideIcon } from "lucide-react";
import styles from "./Botao.module.css";

interface BotaoProps {
  texto: string;
  icone?: LucideIcon;
  type?: "button" | "submit";
  onClick?: () => void;
}

export function Botao({ texto, icone: Icone, type = "button", onClick }: BotaoProps) {
  return (
    <button type={type} className={styles.botao} onClick={onClick}>
      {Icone && <Icone size={18} />}
      {texto}
    </button>
  );
}