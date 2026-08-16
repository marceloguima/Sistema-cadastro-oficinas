"use client";

import {
    DadosFormularioServico,
    FormularioServico,
} from "@/components/FormularioServico/FormularioServico";
import { Servico } from "@/domain/Servico";
import { Cabecalho } from "@/components/Cabecalho/Cabecalho";

export default function LancarServicoPage() {
    const salvarServico = (dados: DadosFormularioServico) => {
        try {
            const novoServico = new Servico(
                dados.tecnico,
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
            <Cabecalho href="/servicos" label="Voltar para serviços do mês" titulo="Lançamentos de serviços" descricao="Preencha os dados abaixo" />
            <FormularioServico
                textoBotao="Salvar"
                preencherDataAtual
                onSalvar={salvarServico}
            />
        </main>
    );
}
