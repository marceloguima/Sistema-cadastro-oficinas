import { Servico } from "@/domain/Servico";
import { formatarMoeda } from "@/utils/formatarMoeda";
import styles from "./TabelaServicos.module.css";

interface TabelaServicosProps {
  servicos: Servico[];
}

export function TabelaServicos({ servicos }: TabelaServicosProps) {
  return (
    <table className={styles.tabela}>
      <thead>
        <tr>
          <th>Tipo de serviço</th>
          <th>Valor</th>
          <th>Data</th>
          <th>Mecânico</th>
        </tr>
      </thead>
      <tbody>
        {servicos.map((servico) => (
          <tr key={servico.id}>
            <td>{servico.tipoServico}</td>
            <td>{formatarMoeda(servico.preco)}</td>
            <td>{servico.data.toLocaleDateString("pt-BR")}</td>
            <td>{servico.mecanico.nome}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}