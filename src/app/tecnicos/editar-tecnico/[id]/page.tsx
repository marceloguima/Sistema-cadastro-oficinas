"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import styles from "./editar-tecnico.module.css";

import {
    DadosFormularioTecnico,
    FormularioTecnico,
} from "@/components/FormularioTecnico/FormularioTecnico";
import { Tecnico } from "@/domain/Tecnico";
import { tecnicosMock } from "@/mocks/dadosMocks";

interface PageProps {
    params: Promise<{ id: string }>;
}

export default function EditarTecnicoPage({ params }: PageProps) {
    const { id } = use(params);
    const tecnico = tecnicosMock.find((item) => item.id === id);

    if (!tecnico) {
        return (
            <main className="container">
                <h1>Técnico não encontrado</h1>
                <p>O ID buscado foi: {id}</p>
            </main>
        );
    }

    const salvarEdicao = (dados: DadosFormularioTecnico) => {
        try {
            const tecnicoAtualizado = new Tecnico(
                dados.nome,
                dados.funcao,
                dados.comissao,
                tecnico.id,
            );

            console.log("Técnico atualizado (simulado):", tecnicoAtualizado);
        } catch (erro) {
            if (erro instanceof Error) {
                alert(erro.message);
            }
        }
    };

    return (
        <main className="container">
            <div className={styles.cabecalho}>
                <Link href="/tecnicos" className={styles.linkVoltar}>
                    <ArrowLeft size={16} aria-hidden="true" />
                    Voltar para técnicos
                </Link>
                <h1>Editar técnico</h1>
            </div>
            <FormularioTecnico
                tecnico={tecnico}
                textoBotao="Salvar alterações"
                onSalvar={salvarEdicao}
            />
        </main>
    );
}
