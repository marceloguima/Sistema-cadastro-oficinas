"use client";

import {
    DadosFormularioOrdem,
    FormularioServico,
} from "@/components/FormularioServico/FormularioServico";
import { Servico } from "@/domain/Servico";
import { OrdemServico } from "@/domain/OrdemServico";
import { Cabecalho } from "@/components/Cabecalho/Cabecalho";

export default function LancarServicoPage() {
    const salvarServico = (dados: DadosFormularioOrdem) => {
        try {
            const servicosRealizados = dados.itens.map(
                (item) => new Servico(item.tecnico, item.tipoServico, item.preco)
            );

            const novaOrdem = new OrdemServico(
                dados.veiculo,
                dados.cliente,
                dados.placa,
                dados.data,
                servicosRealizados
            );

            console.log("Ordem de serviço criada:", novaOrdem);
            alert("Ordem salva com sucesso (verifique o console).");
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
                textoBotao="Salvar Ordem"
                preencherDataAtual
                onSalvar={salvarServico}
            />
        </main>
    );
}
