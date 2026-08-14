"use client";

import { use } from "react";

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
    // O id vindo da URL identifica qual serviço deve iniciar o formulário.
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
        // O mesmo id é preservado para caracterizar uma atualização, não um novo serviço.
        const servicoAtualizado = new Servico(
            dados.mecanico,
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
            <h1>Editar serviço</h1>
            <FormularioServico
                servico={servico}
                textoBotao="Salvar alterações"
                onSalvar={salvarEdicao}
            />
        </main>
    );
}
