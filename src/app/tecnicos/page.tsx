"use client";

import { useState } from "react";
import Link from "next/link";
import { UserPlus } from "lucide-react";

import { Tecnico } from "@/domain/Tecnico";
import { tecnicosMock } from "@/mocks/dadosMocks";
import { TabelaTecnicos } from "@/components/TabelaTecnicos/TabelaTecnicos";
import { ModalConfirmacao } from "@/components/ModalConfirmacao/ModalConfirmacao";
import { Cabecalho } from "@/components/Cabecalho/Cabecalho";
import styles from "./tecnicos.module.css";

/**
 * Página de listagem e gestão de técnicos.
 * Utiliza o componente TabelaTecnicos com o menu de 3 pontinhos flutuante e o ModalConfirmacao para exclusões.
 */
export default function TecnicosPage() {
    // Lista de técnicos controlada em estado local
    const [tecnicos, setTecnicos] = useState<Tecnico[]>(tecnicosMock);

    // Estado do técnico selecionado para exclusão
    const [tecnicoParaApagar, setTecnicoParaApagar] = useState<Tecnico | null>(null);

    /**
     * Confirma a exclusão do técnico e remove da lista.
     */
    const confirmarApagarTecnico = () => {
        if (!tecnicoParaApagar) return;

        setTecnicos((atuais) =>
            atuais.filter((item) => item.id !== tecnicoParaApagar.id),
        );

        setTecnicoParaApagar(null);
    };

    /**
     * Cancela a exclusão do técnico.
     */
    const cancelarApagarTecnico = () => {
        setTecnicoParaApagar(null);
    };

    return (
        <main className="container">
            {/* Cabeçalho da página */}
            <Cabecalho href="/servicos" label="Voltar para serviços do mês" titulo="Seus técnicos" descricao={`${tecnicos.length} cadastrados`} >
                <Link
                    href="/cadastrar-tecnico"
                    className={styles.botaoCadastrar}
                >
                    <UserPlus size={18} aria-hidden="true" />
                    Cadastrar técnico
                </Link>
            </Cabecalho>



            {/* Tabela de técnicos com menu de 3 pontinhos (Visualizar serviços, Editar, Apagar) */}
            {/* Tabela container compartilha estilos vindo de global css */}
            <div className="tabelaContainer">
                <TabelaTecnicos
                    tecnicos={tecnicos}
                    onApagar={setTecnicoParaApagar}
                />
            </div>

            {/* Modal de confirmação reutilizado para exclusão segura */}
            {tecnicoParaApagar && (
                <ModalConfirmacao
                    titulo="Excluir técnico"
                    mensagem={`Tem certeza que deseja apagar o técnico "${tecnicoParaApagar.nome}" (${tecnicoParaApagar.funcao})?`}
                    onConfirmar={confirmarApagarTecnico}
                    onCancelar={cancelarApagarTecnico}
                />
            )}
        </main>
    );
}
