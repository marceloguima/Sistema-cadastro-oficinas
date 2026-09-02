"use client";

import { use, useState } from "react";
import { Download } from "lucide-react";

import { TabelaItensTecnico, ItemTecnicoView } from "@/components/TabelaServicos/TabelaItensTecnico";
import { ContainerCardsTotais } from "@/components/ContainerCardTotais/ContainerCardsTotais";
import { SeletorMes } from "@/components/SeletorMes/SeletorMes";
import { ordensServicoMock, tecnicosMock } from "@/mocks/dadosMocks";
import { formatarMoeda } from "@/utils/formatarMoeda";
import { Cabecalho } from "@/components/Cabecalho/Cabecalho";
import styles from "./visualizar-servicos-do-tecnico.module.css";

interface PageProps {
    params: Promise<{ id: string }>;
}

function baixarRelatorio(
    nomeTecnico: string,
    funcao: string,
    comissao: number,
    itens: ItemTecnicoView[],
    mes: number,
    ano: number,
) {
    const totalBruto = itens.reduce((soma, i) => soma + i.servico.preco, 0);
    const caixaTecnico = itens.reduce(
        (soma, i) => soma + (i.servico.preco * i.servico.comissaoAplicada) / 100,
        0,
    );

    const linhas: string[] = [];
    const separador = "=".repeat(60);
    const agora = new Date().toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });

    const nomeMesPt = new Date(ano, mes - 1).toLocaleDateString("pt-BR", {
        month: "long",
        year: "numeric",
    });

    linhas.push(separador);
    linhas.push(`RELATÓRIO DE SERVIÇOS`);
    linhas.push(separador);
    linhas.push(`Técnico  : ${nomeTecnico}`);
    linhas.push(`Função   : ${funcao}`);
    linhas.push(`Comissão : ${comissao}%`);
    linhas.push(`Período  : ${nomeMesPt}`);
    linhas.push(`Emitido em: ${agora}`);
    linhas.push(separador);
    linhas.push("");

    if (itens.length === 0) {
        linhas.push("Nenhum serviço registrado para este técnico neste período.");
    } else {
        itens.forEach((item, i) => {
            linhas.push(`${i + 1}. ${item.servico.tipoServico}`);
            linhas.push(`   Veículo : ${item.veiculo}${item.placa ? ` (${item.placa})` : ""}`);
            linhas.push(`   Data    : ${item.data.toLocaleDateString("pt-BR")}`);
            linhas.push(`   Valor   : ${formatarMoeda(item.servico.preco)}`);
            linhas.push("");
        });

        linhas.push(separador);
        linhas.push(`Total de serviços : ${itens.length}`);
        linhas.push(`Faturamento bruto : ${formatarMoeda(totalBruto)}`);
        linhas.push(
            `Caixa do técnico  : ${formatarMoeda(caixaTecnico)} (comissões aplicadas)`,
        );
        linhas.push(separador);
    }

    const conteudo = linhas.join("\n");
    const blob = new Blob([conteudo], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `relatorio-${nomeTecnico.toLowerCase().replace(/\s+/g, "-")}-${mes.toString().padStart(2, "0")}-${ano}.txt`;
    a.click();
    URL.revokeObjectURL(url);
}

export default function VisualizarServicosdoTecnicoPage({ params }: PageProps) {
    const { id } = use(params);

    const hoje = new Date();
    const [mes, setMes] = useState(hoje.getMonth() + 1);
    const [ano, setAno] = useState(hoje.getFullYear());

    const tecnico = tecnicosMock.find((item) => item.id === id);

    if (!tecnico) {
        return (
            <main className="container">
                <h1>Técnico não encontrado</h1>
                <p>O ID buscado foi: {id}</p>
            </main>
        );
    }

    // Achata as ordens do mês para extrair os itens, injetando veículo/placa/data,
    // e depois filtra apenas pelos serviços que pertencem a este técnico.
    const itensDoTecnicoNoMes: ItemTecnicoView[] = ordensServicoMock
        .filter((os) => os.data.getMonth() + 1 === mes && os.data.getFullYear() === ano)
        .flatMap((os) => os.itens.map((servico) => ({
            servico,
            veiculo: os.veiculo,
            placa: os.placa,
            data: os.data
        })))
        .filter((item) => item.servico.tecnico.id === id);

    const totalBruto = itensDoTecnicoNoMes.reduce((soma, i) => soma + i.servico.preco, 0);
    const caixaTecnico = itensDoTecnicoNoMes.reduce(
        (soma, i) => soma + (i.servico.preco * i.servico.comissaoAplicada) / 100,
        0,
    );
    const caixaEmpresa = totalBruto - caixaTecnico;

    return (
        <main className="container">
            <Cabecalho
                titulo={`Serviços do ${tecnico.nome} (${tecnico.funcao} com ${tecnico.comissao}%)`}
                descricao={`${itensDoTecnicoNoMes.length} serviços realizados`}
                href="/tecnicos"
                label="Voltar para técnicos"
            >
                <button
                    className={styles.botaoRelatorio}
                    onClick={() =>
                        baixarRelatorio(
                            tecnico.nome,
                            tecnico.funcao,
                            tecnico.comissao,
                            itensDoTecnicoNoMes,
                            mes,
                            ano,
                        )
                    }
                    aria-label="Baixar relatório do técnico"
                >
                    <Download size={16} aria-hidden="true" />
                    Baixar relatório do mês
                </button>
            </Cabecalho>

            <ContainerCardsTotais
                caixaTotal={totalBruto}
                caixaEmpresa={caixaEmpresa}
                caixaTecnicos={caixaTecnico}
                labelTecnicos={`Faturamento do(a) ${tecnico.nome}`}
            />

            <SeletorMes
                mes={mes}
                ano={ano}
                onChange={(m, a) => { setMes(m); setAno(a); }}
            />
            
            <div className="tabelaContainer">
                {itensDoTecnicoNoMes.length === 0 ? (
                    <p className={styles.semServicos}>
                        Nenhum serviço registrado para este técnico neste período.
                    </p>
                ) : (
                    <TabelaItensTecnico itens={itensDoTecnicoNoMes} />
                )}
            </div>
        </main>
    );
}