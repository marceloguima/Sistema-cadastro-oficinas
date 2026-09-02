"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import styles from "./editar-servico.module.css";

import {
    DadosFormularioOrdem,
    FormularioServico,
} from "@/components/FormularioServico/FormularioServico";
import { Servico } from "@/domain/Servico";
import { OrdemServico } from "@/domain/OrdemServico";
import { ordensServicoMock } from "@/mocks/dadosMocks";

interface PageProps {
    params: Promise<{ id: string }>;
}

export default function EditarServicoPage({ params }: PageProps) {
    const { id } = use(params);
    const ordem = ordensServicoMock.find((item) => item.id === id);

    if (!ordem) {
        return (
            <main className="container">
                <h1>Ordem de serviço não encontrada</h1>
                <p>O ID buscado foi: {id}</p>
            </main>
        );
    }

    const salvarEdicao = (dados: DadosFormularioOrdem) => {
        const servicosRealizados = dados.itens.map(
            (item) => new Servico(item.tecnico, item.tipoServico, item.preco)
        );

        const ordemAtualizada = new OrdemServico(
            dados.veiculo,
            dados.cliente,
            dados.placa,
            dados.data,
            servicosRealizados,
            ordem.id
        );

        console.log("Ordem de serviço atualizada (simulada):", ordemAtualizada);
        alert("Ordem atualizada com sucesso (verifique o console).");
    };

    return (
        <main className="container">
            <div className={styles.cabecalho}>
                <Link href="/servicos" className={styles.linkVoltar}>
                    <ArrowLeft size={16} aria-hidden="true" />
                    Voltar para serviços
                </Link>
                <h1>Editar ordem de serviço</h1>
            </div>
            <FormularioServico
                ordem={ordem}
                textoBotao="Salvar alterações"
                onSalvar={salvarEdicao}
            />
        </main>
    );
}
