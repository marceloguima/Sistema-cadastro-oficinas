"use client";

import React, { useState } from "react";
import { Pen, Trash2, ChevronDown, ChevronRight } from "lucide-react";
import { OrdemServico } from "@/domain/OrdemServico";
import { formatarMoeda } from "@/utils/formatarMoeda";
import { MenuAcoes } from "@/components/MenuAcoes/MenuAcoes";
import styles from "./TabelaServicos.module.css";

interface TabelaServicosProps {
    ordens: OrdemServico[];
    onClickDelet: (ordem: OrdemServico) => void;
}

export function TabelaServicos({
    ordens,
    onClickDelet,
}: TabelaServicosProps) {
    const [ordensExpandidas, setOrdensExpandidas] = useState<Record<string, boolean>>({});

    const toggleExpandir = (id: string) => {
        setOrdensExpandidas((prev) => ({
            ...prev,
            [id]: !prev[id],
        }));
    };

    return (
        <table className="tabela">
            <thead>
                <tr>
                    <th style={{ width: '40px' }}></th>
                    <th>Veículo</th>
                    <th>Cliente</th>
                    <th>Placa</th>
                    <th>Data</th>
                    <th>Itens</th>
                    <th>Total</th>
                    <th>Ações</th>
                </tr>
            </thead>
            <tbody>
                {ordens.map((ordem) => {
                    const expandida = !!ordensExpandidas[ordem.id];
                    return (
                        <React.Fragment key={ordem.id}>
                            <tr className={expandida ? styles.linhaExpandida : "linha"}>
                                <td>
                                    <button
                                        className={styles.botaoExpandir}
                                        onClick={() => toggleExpandir(ordem.id)}
                                        aria-label={expandida ? "Recolher itens" : "Expandir itens"}
                                    >
                                        {expandida ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                                        <span className={styles.textoExpandir}>
                                            {expandida ? "Fechar" : "Ver detalhes"}
                                            <div className={styles.setaBaixo}></div>
                                        </span>
                                    </button>
                                </td>
                                <td data-label="Veículo">{ordem.veiculo}</td>
                                <td data-label="Cliente">{ordem.cliente}</td>
                                <td data-label="Placa">{ordem.placa || "-"}</td>
                                <td data-label="Data">
                                    {ordem.data.toLocaleDateString("pt-BR")}
                                </td>
                                <td data-label="Itens">{ordem.itens.length}</td>
                                <td data-label="Total">{formatarMoeda(ordem.totalOrdem)}</td>
                                <td data-label="Ações">
                                    <div className={styles.acoes}>
                                        <MenuAcoes
                                            ariaLabel={`Opções para a ordem do veículo ${ordem.veiculo}`}
                                            itens={[
                                                {
                                                    label: "Editar",
                                                    icone: Pen,
                                                    href: `/servicos/editar-servico/${ordem.id}`,
                                                },
                                                {
                                                    label: "Apagar",
                                                    icone: Trash2,
                                                    onClick: () => onClickDelet(ordem),
                                                    variante: "perigo",
                                                },
                                            ]}
                                        />
                                    </div>
                                </td>
                            </tr>
                            {expandida && (
                                <tr className={styles.linhaItens}>
                                    <td colSpan={8}>
                                        <div className={styles.containerItens}>
                                            <table className={styles.tabelaInterna}>
                                                <thead>
                                                    <tr>
                                                        <th>Tipo de serviço</th>
                                                        <th>Técnico</th>
                                                        <th>Valor</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {ordem.itens.map((item) => (
                                                        <tr key={item.id}>
                                                            <td data-label="Tipo">{item.tipoServico}</td>
                                                            <td data-label="Técnico">{item.tecnico.nome}</td>
                                                            <td data-label="Valor">{formatarMoeda(item.preco)}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </React.Fragment>
                    );
                })}
            </tbody>
        </table>
    );
}
