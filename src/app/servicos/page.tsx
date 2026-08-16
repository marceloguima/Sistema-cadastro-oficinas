"use client";

import { ContainerCardsTotais } from "@/components/ContainerCardTotais/ContainerCardsTotais";

import styles from "./servico.module.css";
import { TabelaServicos } from "@/components/TabelaServicos/TabelaServicos";
import { servicosMock } from "@/mocks/dadosMocks";
import { ModalConfirmacao } from "@/components/ModalConfirmacao/ModalConfirmacao";

import { useState } from "react";
import { Servico } from "@/domain/Servico";
import { Cabecalho } from "@/components/Cabecalho/Cabecalho";

export default function ServicosPage() {
    const [servicoParaApagar, setServicoParaApagar] = useState<Servico | null>(
        null,
    );

    const confirmarApagar = () => {
        if (!servicoParaApagar) return;
        // lógica de apagar de fato, usando servicoParaApagar.id
        setServicoParaApagar(null); // fecha o modal depois
    };

    const cancelarApagar = () => {
        setServicoParaApagar(null);
    };


    return (
        <main className="container">
            <Cabecalho titulo="Serviços do mês" descricao={`${servicosMock.length} serviços cadastrados`} />
            <ContainerCardsTotais />
            {/* <h1 className={styles.titulo}>Serviços do mês</h1> */}
            {/* Tabela container compartilha estilos vindo de global css */}
            <div className="tabelaContainer">
                <TabelaServicos
                    servicos={servicosMock}
                    onClickDelet={setServicoParaApagar}
                />
            </div>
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
