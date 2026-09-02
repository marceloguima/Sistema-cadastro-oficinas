// ContainerCardsTotais.tsx
import styles from "./ContainerCardsTotais.module.css";
import { WalletCards, Building2, Wrench } from "lucide-react";
import { CardTotais } from "../CardTotais/CardTotais";

interface ContainerCardsTotaisProps {
  caixaTotal: number;
  caixaEmpresa: number;
  caixaTecnicos: number;
  labelTecnicos?: string;
}

export function ContainerCardsTotais({
  caixaTotal,
  caixaEmpresa,
  caixaTecnicos,
  labelTecnicos = "Caixa dos técnicos",
}: ContainerCardsTotaisProps) {
  return (
    <div className={styles.containerCardsTotais}>
      <CardTotais classVariante={styles.caixaTotal} icone={WalletCards} descricao="Faturamento total" valor={caixaTotal} />
      <CardTotais classVariante={styles.caixaEmpresa} icone={Building2} descricao="Liquido da empresa" valor={caixaEmpresa} />
      <CardTotais classVariante={styles.caixaTecnico} icone={Wrench} descricao={labelTecnicos} valor={caixaTecnicos} />
    </div>
  );
}