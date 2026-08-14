"use client";

import { Servico } from "@/domain/Servico";
import { formatarMoeda } from "@/utils/formatarMoeda";
import styles from "./TabelaServicos.module.css";

import { Trash2, Pen } from "lucide-react";

interface TabelaServicosProps {
    servicos: Servico[];
    onClickDelet: (servico:Servico) => void;
    onClickEdit: (servico: Servico) => void;
}

export function TabelaServicos({
    servicos,
    onClickDelet,
    onClickEdit,
}: TabelaServicosProps) {
    return (
        <table className={styles.tabela}>
            <thead>
                <tr>
                    <th>Tipo de serviço</th>
                    <th>Veículo</th>
                    <th>Placa</th>
                    <th>Valor</th>
                    <th>Data</th>
                    <th>Mecânico</th>
                    <th>Ações</th>
                </tr>
            </thead>
            <tbody>
                {servicos.map((servico) => (
                    <tr key={servico.id}>
                        <td>{servico.tipoServico}</td>
                        <td data-label="Veículo">{servico.veiculo}</td>
                        <td data-label="Placa">{servico.placa ?? "—"}</td>
                        <td>{formatarMoeda(servico.preco)}</td>
                        <td>{servico.data.toLocaleDateString("pt-BR")}</td>
                        <td>{servico.mecanico.nome}</td>
                        <td className={styles.tdBotoes}>
                            <button
                                type="button"
                                className={styles.btnApagar}
                                onClick={() => onClickDelet(servico)}
                            >
                                <Trash2 size={16} />
                            </button>
                            <button
                                type="button"
                                className={styles.btnEditar}
                                onClick={() => onClickEdit(servico)}
                            >
                                <Pen size={16} />
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
