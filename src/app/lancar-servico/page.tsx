"use client";

import { ContainerCardsTotais } from "@/components/ContainerCardTotais/ContainerCardsTotais";
import {
    DadosFormularioServico,
    FormularioServico,
} from "@/components/FormularioServico/FormularioServico";
import { Servico } from "@/domain/Servico";

export default function LancarServicoPage() {
    // Enquanto não houver persistência, o serviço criado é exibido no console.
    const salvarServico = (dados: DadosFormularioServico) => {
        try {
            const novoServico = new Servico(
                dados.mecanico,
                dados.tipoServico,
                dados.veiculo,
                dados.preco,
                dados.data,
                dados.placa,
            );

            console.log("Serviço criado:", novoServico);
        } catch (erro) {
            if (erro instanceof Error) {
                alert(erro.message);
            }
        }
    };

    return (
        <main className="container">
            <ContainerCardsTotais />
            <h1>Lançamentos de serviços</h1>
            <FormularioServico
                textoBotao="Salvar"
                preencherDataAtual
                onSalvar={salvarServico}
            />
        </main>
    );
}
