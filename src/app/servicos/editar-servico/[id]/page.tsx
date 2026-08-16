"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import styles from "./editar-servico.module.css";

import { ContainerCardsTotais } from "@/components/ContainerCardTotais/ContainerCardsTotais";
import {
    DadosFormularioServico,
    FormularioServico,
} from "@/components/FormularioServico/FormularioServico";
import { Servico } from "@/domain/Servico";
import { servicosMock } from "@/mocks/dadosMocks";

interface PageProps {
    params: Promise<{ id: string }>;
}

export default function EditarServicoPage({ params }: PageProps) {
    const { id } = use(params);
    const servico = servicosMock.find((item) => item.id === id);

    if (!servico) {
        return (
            <main className="container">
                <h1>Serviço não encontrado</h1>
                <p>O ID buscado foi: {id}</p>
            </main>
        );
    }

    const salvarEdicao = (dados: DadosFormularioServico) => {
        const servicoAtualizado = new Servico(
            dados.tecnico,
            dados.tipoServico,
            dados.veiculo,
            dados.preco,
            dados.data,
            dados.placa,
            servico.id,
        );

        console.log("Serviço atualizado (simulado):", servicoAtualizado);
    };

    return (
        <main className="container">
            <ContainerCardsTotais />
            <div className={styles.cabecalho}>
                <Link href={`/servicos/visualizar-servicos-do-tecnico/${servico.tecnico.id}`} className={styles.linkVoltar}>
                    <ArrowLeft size={16} aria-hidden="true" />
                    Voltar para serviços do {servico.tecnico.nome}
                </Link>
                <h1>Editar serviço</h1>
            </div>
            <FormularioServico
                servico={servico}
                textoBotao="Salvar alterações"
                onSalvar={salvarEdicao}
            />
        </main>
    );
}
