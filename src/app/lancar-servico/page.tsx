"use client";

// components
import { ContainerCardsTotais } from "@/components/ContainerCardTotais/ContainerCardsTotais";
import { CampoEntrada } from "@/components/CampoEntrada/CampoEntrada";
import { Botao } from "@/components/Botao/Botao";

// icones
import { Check } from "lucide-react";

// hooks
import { useCampoObrigatorio } from "../../../hooks/useCampoObrigatorio";

// classes
import { Mecanico } from "@/domain/Mecanico";
import { Servico } from "@/domain/Servico";

// dados
import { mecanicosMock } from "@/mocks/dadosMocks";

import styles from "./lancarServico.module.css";
import { useState } from "react";

export default function LancarServicoPage() {
    const tipoServico = useCampoObrigatorio();
    const veiculo = useCampoObrigatorio();
    const valorServico = useCampoObrigatorio();
    const data = useCampoObrigatorio();

    const [mecanico, setMecanico] = useState<Mecanico | null>(null);
    const [erroMecanico, setErroMecanico] = useState<string | null>(null);

    const salvarServico = () => {
        tipoServico.aoPerderFoco();
        veiculo.aoPerderFoco();
        valorServico.aoPerderFoco();
        data.aoPerderFoco();
        setErroMecanico(mecanico ? null : "Selecione um mecânico.");

        if (
            tipoServico.erro ||
            veiculo.erro ||
            valorServico.erro ||
            data.erro ||
            !mecanico
        ) {
            return;
        }

        try {
            const novoServico = new Servico(
                mecanico,
                tipoServico.valor,
                veiculo.valor,
                Number(valorServico.valor),
                new Date(data.valor),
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
            <form className={styles.formulario}>
                <CampoEntrada
                    label="Tipo de serviço"
                    placeholder="Ex: Troca de óleo"
                    type="text"
                    value={tipoServico.valor}
                    onChange={tipoServico.setValor}
                    onBlur={tipoServico.aoPerderFoco}
                    erro={tipoServico.erro}
                />

                <CampoEntrada
                    label="Veículo"
                    placeholder="Ex: Strada"
                    type="text"
                    value={veiculo.valor}
                    onChange={veiculo.setValor}
                    onBlur={veiculo.aoPerderFoco}
                    erro={veiculo.erro}
                />

                <CampoEntrada
                    label="Mecânico"
                    placeholder="Selecione o mecânico"
                    type="select"
                    value={mecanico?.id ?? ""}
                    onChange={(id) => {
                        const selecionado = mecanicosMock.find(
                            (mec) => mec.id === id,
                        );
                        setMecanico(selecionado ?? null);
                        setErroMecanico(null);
                    }}
                    erro={erroMecanico}
                    options={mecanicosMock.map((mec) => ({
                        value: mec.id,
                        label: mec.nome,
                    }))}
                />

                <div className={styles.dataValor}>
                    <CampoEntrada
                        label="Valor do serviço"
                        placeholder="Ex: 100"
                        type="number"
                        value={valorServico.valor}
                        onChange={valorServico.setValor}
                        onBlur={valorServico.aoPerderFoco}
                        erro={valorServico.erro}
                    />
                    <CampoEntrada
                        label="Data"
                        placeholder="Selecione a data"
                        type="date"
                        value={data.valor}
                        onChange={data.setValor}
                        onBlur={data.aoPerderFoco}
                        erro={data.erro}
                    />
                </div>

                <Botao texto="Salvar" onClick={salvarServico} icone={Check} />
            </form>
        </main>
    );
}
