"use client";

import React from "react";
import { ContainerCardsTotais } from "@/components/ContainerCardTotais/ContainerCardsTotais";
import { CampoEntrada } from "@/components/CampoEntrada/CampoEntrada";
import { Botao } from "@/components/Botao/Botao";

import styles from "./lancarServico.module.css";
import { useState } from "react";

const LancarServicoPage = () => {
    const [tipoServico, setTipoServico] = useState("");
    const [valorServico, setValorServico] = useState("");
    const [veiculo, setVeiculo] = useState("");
    const [mecanico, setMecanico] = useState("");
    const [data, setData] = useState("");

    return (
        <main className="container">
            <ContainerCardsTotais />
            <h1>Lançamentos de serviços</h1>
            <form className={styles.formulario}>
                <CampoEntrada
                    label="Tipo de serviço"
                    placeholder="Ex: troca de óleo"
                    type="text"
                    value={tipoServico}
                    onChange={setTipoServico}
                />

                <CampoEntrada
                    label="Veículo"
                    placeholder="Ex: Strada"
                    type="text"
                    value={veiculo}
                    onChange={setVeiculo}
                />
                <CampoEntrada
                    label="Mecânico"
                    placeholder="mecânico que executou o serviço"
                    type="text"
                    value={mecanico}
                    onChange={setMecanico}
                />

                <div className={styles.dataValor}>
                    <CampoEntrada
                        label="Valor do serviço"
                        placeholder="Ex: 100"
                        type="number"
                        value={valorServico}
                        onChange={setValorServico}
                    />
                    <CampoEntrada
                        label="Data"
                        placeholder="Selecione a data"
                        type="date"
                        value={data}
                        onChange={setData}
                    />
                </div>
                <Botao texto="Salvar" />
            </form>
        </main>
    );
};

export default LancarServicoPage;
