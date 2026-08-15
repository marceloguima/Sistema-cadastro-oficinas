"use client";

import Link from "next/link";
import { Pen, Trash2 } from "lucide-react";

import { Servico } from "@/domain/Servico";
import { formatarMoeda } from "@/utils/formatarMoeda";
import tabelaStyles from "@/components/Tabela/Tabela.module.css";
import styles from "./TabelaServicos.module.css";

interface TabelaServicosProps {
    servicos: Servico[];
    onClickDelet: (servico: Servico) => void;
}

export function TabelaServicos({
    servicos,
    onClickDelet,
}: TabelaServicosProps) {
    return (
        <table className={tabelaStyles.tabela}>
            <thead>
                <tr>
                    <th>Tipo de serviço</th>
                    <th>Veículo</th>
                    <th>Placa</th>
                    <th>Valor</th>
                    <th>Data</th>
                    <th>Técnico</th>
                    <th>Ações</th>
                </tr>
            </thead>
            <tbody>
                {servicos.map((servico) => (
                    <tr key={servico.id}>
                        <td data-label="Tipo de serviço">{servico.tipoServico}</td>
                        <td data-label="Veículo">{servico.veiculo}</td>
                        <td data-label="Placa">{servico.placa ?? "-"}</td>
                        <td data-label="Valor">{formatarMoeda(servico.preco)}</td>
                        <td data-label="Data">
                            {servico.data.toLocaleDateString("pt-BR")}
                        </td>
                        <td data-label="Técnico">
                            {servico.tecnico.nome} ({servico.tecnico.funcao})
                        </td>
                        <td data-label="Ações">
                            <div className={styles.acoes}>
                                <button
                                    type="button"
                                    className={styles.btnApagar}
                                    onClick={() => onClickDelet(servico)}
                                    aria-label="Excluir serviço"
                                >
                                    <Trash2 size={14} />
                                </button>
                                <Link
                                    href={`/servicos/editar/${servico.id}`}
                                    className={styles.btnEditar}
                                    aria-label="Editar serviço"
                                >
                                    <Pen size={14} />
                                </Link>
                            </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
