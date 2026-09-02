

"use client";

import { useState } from "react";

import { ContainerCardsTotais } from "@/components/ContainerCardTotais/ContainerCardsTotais";
import { TabelaServicos } from "@/components/TabelaServicos/TabelaServicos";
import { ordensServicoMock } from "@/mocks/dadosMocks";
import { ModalConfirmacao } from "@/components/ModalConfirmacao/ModalConfirmacao";
import { Cabecalho } from "@/components/Cabecalho/Cabecalho";
import { SeletorMes } from "@/components/SeletorMes/SeletorMes";
import { OrdemServico } from "@/domain/OrdemServico";
import styles from "./servico.module.css";

const NOMES_MESES_PT = [
    "janeiro", "fevereiro", "março", "abril", "maio", "junho",
    "julho", "agosto", "setembro", "outubro", "novembro", "dezembro",
];

export default function ServicosPage() {
    const hoje = new Date();
    const [mes, setMes] = useState(hoje.getMonth() + 1);
    const [ano, setAno] = useState(hoje.getFullYear());
    const [ordemParaApagar, setOrdemParaApagar] = useState<OrdemServico | null>(null);

    const ordensDoMes = ordensServicoMock.filter(
        (os) => os.data.getMonth() + 1 === mes && os.data.getFullYear() === ano,
    );

    const todosItens = ordensDoMes.flatMap(os => os.itens);

    const caixaTotal = todosItens.reduce((soma, s) => soma + s.preco, 0);
    const caixaTecnicos = todosItens.reduce(
        (soma, s) => soma + (s.preco * s.comissaoAplicada) / 100,
        0,
    );
    const caixaEmpresa = caixaTotal - caixaTecnicos;

    const confirmarApagar = () => {
        if (!ordemParaApagar) return;
        setOrdemParaApagar(null);
    };

    const cancelarApagar = () => setOrdemParaApagar(null);

    return (
        <main className="container"> 
            <Cabecalho
                titulo={`Serviços de ${NOMES_MESES_PT[mes - 1]}`}
                descricao={`${ordensDoMes.length} ordens cadastradas`}
            />

            <ContainerCardsTotais
                caixaTotal={caixaTotal}
                caixaEmpresa={caixaEmpresa}
                caixaTecnicos={caixaTecnicos}
            />

            <SeletorMes
                mes={mes}
                ano={ano}
                onChange={(m, a) => { setMes(m); setAno(a); }}
            />

            <div className="tabelaContainer">
                  {ordensDoMes.length === 0 ? (
                    <p className={styles.semServicos}>
                        Nenhuma ordem registrada neste período.
                    </p>
                ) : (
                    <TabelaServicos
                        ordens={ordensDoMes}
                        onClickDelet={setOrdemParaApagar}
                    />
                )}
            </div>

            {ordemParaApagar && (
                <ModalConfirmacao
                    titulo="Deletar Ordem de Serviço"
                    mensagem={`Tem certeza que quer apagar a ORDEM INTEIRA (incluindo todos os itens) do veículo "${ordemParaApagar.veiculo}"?`}
                    onConfirmar={confirmarApagar}
                    onCancelar={cancelarApagar}
                />
            )}
        </main>
    );
}