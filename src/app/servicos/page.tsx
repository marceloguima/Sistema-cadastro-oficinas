"use client";

import { ContainerCardsTotais } from "@/components/ContainerCardTotais/ContainerCardsTotais";

import styles from "./servico.module.css";
import { TabelaServicos } from "@/components/TabelaServicos/TabelaServicos";
import { servicosMock } from "@/mocks/dadosMocks";
import { ModalConfirmacao } from "@/components/ModalConfirmacao/ModalConfirmacao";

import { useState } from "react";
import { Servico } from "@/domain/Servico";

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

    const editarServico = () => {
        alert("deletando");
        console.log("deletando");
    };
    return (
        <main className="container">
            <ContainerCardsTotais />
            <h1>Serviços do mês</h1>
            <TabelaServicos
                servicos={servicosMock}
                onClickDelet={setServicoParaApagar}
                onClickEdit={editarServico}
            />
            {servicoParaApagar && (
                <ModalConfirmacao
                    titulo="Deletar serviço"
                    mensagem={`Apagar o serviço "${servicoParaApagar.tipoServico}" do veículo "${servicoParaApagar.veiculo}"?`}
                    onConfirmar={confirmarApagar}
                    onCancelar={cancelarApagar}
                />
            )}
        </main>
    );
}
