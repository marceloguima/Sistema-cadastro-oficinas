"use client";

import { Servico } from "@/domain/Servico";
import { formatarMoeda } from "@/utils/formatarMoeda";
import { Tecnico } from "@/domain/Tecnico";

export interface ItemTecnicoView {
    servico: Servico;
    tecnico: Tecnico;
    veiculo: string;
    placa: string;
    data: Date;
}

interface TabelaItensTecnicoProps {
    itens: ItemTecnicoView[];
}

export function TabelaItensTecnico({ itens }: TabelaItensTecnicoProps) {
    return (
        <table className="tabela">
            <thead>
                <tr>
                    <th>Tipo de serviço</th>
                    <th>Veículo</th>
                    <th>Placa</th>
                    <th>Data</th>
                    <th>Valor bruto</th>
                    <th>Comissão</th>
                </tr>
            </thead>
            <tbody>
                {itens.map((item) => (
                    <tr key={item.servico.id}>
                        <td data-label="Tipo de serviço">{item.servico.tipoServico}</td>
                        <td data-label="Veículo">{item.veiculo}</td>
                        <td data-label="Placa">{item.placa || "-"}</td>
                        <td data-label="Data">{item.data.toLocaleDateString("pt-BR")}</td>
                        <td data-label="Valor">{formatarMoeda(item.servico.preco)}</td>
                        <td data-label="Valor">{formatarMoeda(item.servico.preco * (item.servico.comissaoAplicada / 100))}</td>

                        {/* <td data-label="Comissão">{item.servico.comissaoAplicada}%</td> */}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
