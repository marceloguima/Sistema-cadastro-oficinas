"use client";

import { Eye, Pen, Trash2 } from "lucide-react";
import { Tecnico } from "@/domain/Tecnico";
import { MenuAcoes } from "@/components/MenuAcoes/MenuAcoes";
import tabelaStyles from "@/components/Tabela/Tabela.module.css";
import styles from "./TabelaTecnicos.module.css";

/**
 * Propriedades aceitas pelo componente `TabelaTecnicos`.
 */
interface TabelaTecnicosProps {
    /** Lista de técnicos cadastrados a ser exibida na tabela */
    tecnicos: Tecnico[];
    /** Callback disparado ao selecionar a opção de apagar um técnico */
    onApagar: (tecnico: Tecnico) => void;
    /** Callback opcional para quando o usuário clica em visualizar serviços */
    onVisualizarServicos?: (tecnico: Tecnico) => void;
    /** Callback opcional para quando o usuário clica em editar o técnico */
    onEditar?: (tecnico: Tecnico) => void;
}

/**
 * Componente que renderiza a tabela de técnicos com o menu discreto de 3 pontinhos.
 * Apresenta 3 opções no menu: Visualizar serviços, Editar e Apagar.
 */
export function TabelaTecnicos({
    tecnicos,
    onApagar,
    onVisualizarServicos,
    onEditar,
}: TabelaTecnicosProps) {
    return (
        <table className={tabelaStyles.tabela}>
            <thead>
                <tr>
                    <th>Nome</th>
                    <th>Função</th>
                    <th>Comissão</th>
                    <th>Ações</th>
                </tr>
            </thead>
            <tbody>
                {tecnicos.map((tecnico) => (
                    <tr key={tecnico.id}>
                        <td data-label="Nome">{tecnico.nome}</td>
                        <td data-label="Função">{tecnico.funcao}</td>
                        <td data-label="Comissão">{tecnico.comissao}%</td>
                        <td data-label="Ações">
                            <div className={styles.acoesColuna}>
                                <MenuAcoes
                                    ariaLabel={`Opções do técnico ${tecnico.nome}`}
                                    itens={[
                                        {
                                            label: "Visualizar serviços",
                                            icone: Eye,
                                            onClick: onVisualizarServicos
                                                ? () => onVisualizarServicos(tecnico)
                                                : undefined,
                                            href: !onVisualizarServicos
                                                ? `/servicos?tecnico=${encodeURIComponent(tecnico.nome)}`
                                                : undefined,
                                        },
                                        {
                                            label: "Editar",
                                            icone: Pen,
                                            onClick: onEditar
                                                ? () => onEditar(tecnico)
                                                : undefined,
                                            href: !onEditar
                                                ? `/cadastrar-tecnico?id=${tecnico.id}`
                                                : undefined,
                                        },
                                        {
                                            label: "Apagar",
                                            icone: Trash2,
                                            onClick: () => onApagar(tecnico),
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
