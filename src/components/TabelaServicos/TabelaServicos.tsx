"use client";

import { Pen, Trash2 } from "lucide-react";
import { Servico } from "@/domain/Servico";
import { formatarMoeda } from "@/utils/formatarMoeda";
import { MenuAcoes } from "@/components/MenuAcoes/MenuAcoes";
import tabelaStyles from "@/components/Tabela/Tabela.module.css";
import styles from "./TabelaServicos.module.css";

/**
 * Propriedades aceitas pelo componente `TabelaServicos`.
 */
interface TabelaServicosProps {
    /** Lista de serviços a serem listados na tabela */
    servicos: Servico[];
    /** Callback disparado para solicitar exclusão do serviço (abre confirmação) */
    onClickDelet: (servico: Servico) => void;
}

/**
 * Tabela de serviços com menu de 3 pontinhos contendo 2 opções: Editar e Apagar.
 */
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
                                <MenuAcoes
                                    ariaLabel={`Opções para o serviço ${servico.tipoServico}`}
                                    itens={[
                                        {
                                            label: "Editar",
                                            icone: Pen,
                                            href: `/servicos/editar/${servico.id}`,
                                        },
                                        {
                                            label: "Apagar",
                                            icone: Trash2,
                                            onClick: () => onClickDelet(servico),
                                            variante: "perigo",
                                        },
                                    ]}
                                />
                            </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
