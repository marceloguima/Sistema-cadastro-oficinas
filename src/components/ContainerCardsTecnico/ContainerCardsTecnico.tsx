import {
    WalletCards,
    Wrench,
    Building2,
} from "lucide-react";

import { CardTotais } from "@/components/CardTotais/CardTotais";
import { Tecnico } from "@/domain/Tecnico";
import { Servico } from "@/domain/Servico";
import styles from "@/components/ContainerCardTotais/ContainerCardsTotais.module.css";

interface ContainerCardsTecnicoProps {
    tecnico: Tecnico;
    servicos: Servico[];
}

/**
 * Versão do ContainerCardsTotais específica para um técnico.
 * Usa o mesmo CardTotais e as mesmas variantes de cor do container geral,
 * mas calcula os valores filtrados pelos serviços daquele técnico.
 */
export function ContainerCardsTecnico({
    tecnico,
    servicos,
}: ContainerCardsTecnicoProps) {
    const totalBruto = servicos.reduce((soma, s) => soma + s.preco, 0);
    const caixaTecnico = totalBruto * (tecnico.comissao / 100);
    const caixaEmpresa = totalBruto - caixaTecnico;

    return (
        <div className={styles.containerCardsTotais}>
            <CardTotais
                classVariante={styles.caixaTotal}
                icone={WalletCards}
                descricao="Faturamento bruto"
                valor={totalBruto}
            />
            <CardTotais
                classVariante={styles.caixaEmpresa}
                icone={Building2}
                descricao="Caixa da empresa"
                valor={caixaEmpresa}
            />
            <CardTotais
                classVariante={styles.caixaTecnico}
                icone={Wrench}
                descricao={`Caixa de ${tecnico.nome}`}
                valor={caixaTecnico}
            />
        </div>
    );
}
