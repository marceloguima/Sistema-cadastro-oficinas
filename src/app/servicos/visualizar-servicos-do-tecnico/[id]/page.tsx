"use client";

import { use, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";

import { TabelaServicos } from "@/components/TabelaServicos/TabelaServicos";
import { ModalConfirmacao } from "@/components/ModalConfirmacao/ModalConfirmacao";
import { ContainerCardsTecnico } from "@/components/ContainerCardsTecnico/ContainerCardsTecnico";
import { Servico } from "@/domain/Servico";
import { servicosMock, tecnicosMock } from "@/mocks/dadosMocks";
import { formatarMoeda } from "@/utils/formatarMoeda";
import { Cabecalho } from "@/components/Cabecalho/Cabecalho";
import styles from "./visualizar-servicos-do-tecnico.module.css";

interface PageProps {
    params: Promise<{ id: string }>;
}

/**
 * Gera e dispara o download de um relatório em .txt com os serviços do técnico.
 */
function baixarRelatorio(
    nomeTecnico: string,
    funcao: string,
    comissao: number,
    servicos: Servico[],
) {
    const totalBruto = servicos.reduce((soma, s) => soma + s.preco, 0);
    const caixaTecnico = totalBruto * (comissao / 100);

    const linhas: string[] = [];
    const separador = "=".repeat(60);
    const agora = new Date().toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });

    linhas.push(separador);
    linhas.push(`RELATÓRIO DE SERVIÇOS`);
    linhas.push(separador);
    linhas.push(`Técnico : ${nomeTecnico}`);
    linhas.push(`Função  : ${funcao}`);
    linhas.push(`Comissão: ${comissao}%`);
    linhas.push(`Emitido em: ${agora}`);
    linhas.push(separador);
    linhas.push("");

    if (servicos.length === 0) {
        linhas.push("Nenhum serviço registrado para este técnico.");
    } else {
        servicos.forEach((s, i) => {
            linhas.push(`${i + 1}. ${s.tipoServico}`);
            linhas.push(`   Veículo : ${s.veiculo}${s.placa ? ` (${s.placa})` : ""}`);
            linhas.push(`   Data    : ${s.data.toLocaleDateString("pt-BR")}`);
            linhas.push(`   Valor   : ${formatarMoeda(s.preco)}`);
            linhas.push("");
        });

        linhas.push(separador);
        linhas.push(`Total de serviços : ${servicos.length}`);
        linhas.push(`Faturamento bruto : ${formatarMoeda(totalBruto)}`);
        linhas.push(
            `Caixa do técnico  : ${formatarMoeda(caixaTecnico)} (${comissao}%)`,
        );
        linhas.push(separador);
    }

    const conteudo = linhas.join("\n");
    const blob = new Blob([conteudo], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `relatorio-${nomeTecnico.toLowerCase().replace(/\s+/g, "-")}.txt`;
    a.click();
    URL.revokeObjectURL(url);
}

export default function VisualizarServicosdoTecnicoPage({ params }: PageProps) {
    const { id } = use(params);

    const tecnico = tecnicosMock.find((item) => item.id === id);

    const servicosDotecnico = servicosMock.filter(
        (servico) => servico.tecnico.id === id,
    );

    const [servicoParaApagar, setServicoParaApagar] = useState<Servico | null>(
        null,
    );

    const confirmarApagar = () => {
        if (!servicoParaApagar) return;
        setServicoParaApagar(null);
    };

    const cancelarApagar = () => {
        setServicoParaApagar(null);
    };

    if (!tecnico) {
        return (
            <main className="container">
                <h1>Técnico não encontrado</h1>
                <p>O ID buscado foi: {id}</p>
            </main>
        );
    }



    return (
        <main className="container">

            <Cabecalho titulo={`Serviços do ${tecnico.nome}`} descricao={` ${servicosDotecnico.length} serviços realizados`} href="/tecnicos" label="Voltar para técnicos">
                <button
                    className={styles.botaoRelatorio}
                    onClick={() =>
                        baixarRelatorio(
                            tecnico.nome,
                            tecnico.funcao,
                            tecnico.comissao,
                            servicosDotecnico,
                        )
                    }
                    aria-label="Baixar relatório do técnico"
                >
                    <Download size={16} aria-hidden="true" />
                    Baixar relatório
                </button>
            </Cabecalho>
            {/* <div className={styles.cabecalho}>
                <Link href="/tecnicos" className={styles.linkVoltar}>
                    <ArrowLeft size={16} aria-hidden="true" />
                    Voltar para técnicos
                </Link>

                <div className={styles.cabecalhoTopo}>
                    <div>
                        <h1>Serviços de {tecnico.nome}</h1>
                        <p>
                            {tecnico.funcao} &mdash; {servicosDotecnico.length}{" "}
                            {servicosDotecnico.length === 1
                                ? "serviço encontrado"
                                : "serviços encontrados"}
                        </p>
                    </div>
                    <button
                        className={styles.botaoRelatorio}
                        onClick={() =>
                            baixarRelatorio(
                                tecnico.nome,
                                tecnico.funcao,
                                tecnico.comissao,
                                servicosDotecnico,
                            )
                        }
                        aria-label="Baixar relatório do técnico"
                    >
                        <Download size={16} aria-hidden="true" />
                        Baixar relatório
                    </button>
                </div>
            </div> */}

            <ContainerCardsTecnico
                tecnico={tecnico}
                servicos={servicosDotecnico}
            />

            {servicosDotecnico.length === 0 ? (
                <p className={styles.semServicos}>
                    Nenhum serviço registrado para este técnico.
                </p>
            ) : (
                <div className="tabelaContainer">
                    <TabelaServicos
                        servicos={servicosDotecnico}
                        onClickDelet={setServicoParaApagar}
                    />
                </div>
            )}

            {servicoParaApagar && (
                <ModalConfirmacao
                    titulo="Deletar serviço"
                    mensagem={`Tem certeza que quer apagar o serviço "${servicoParaApagar.tipoServico}" do veículo "${servicoParaApagar.veiculo}"?`}
                    onConfirmar={confirmarApagar}
                    onCancelar={cancelarApagar}
                />
            )}
        </main>
    );
}
