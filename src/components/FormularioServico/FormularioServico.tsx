"use client";

import { FormEvent, useEffect, useState } from "react";
import { Check } from "lucide-react";

import { Botao } from "@/components/Botao/Botao";
import { CampoEntrada } from "@/components/CampoEntrada/CampoEntrada";
import { Tecnico } from "@/domain/Tecnico";
import { Servico } from "@/domain/Servico";
import { tecnicosMock } from "@/mocks/dadosMocks";
import { campoObrigatorio } from "@/utils/Validacoes";
import styles from "./FormularioServico.module.css";

export interface DadosFormularioServico {
    tipoServico: string;
    veiculo: string;
    placa?: string;
    tecnico: Tecnico;
    preco: number;
    data: Date;
}

interface FormularioServicoProps {
    servico?: Servico;
    textoBotao: string;
    preencherDataAtual?: boolean;
    onSalvar: (dados: DadosFormularioServico) => void;
}

type ErrosFormulario = Record<string, string | null>;

function dataAtualParaCampo(): string {
    const hoje = new Date();
    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");

    return `${ano}-${mes}-${dia}`;
}

export function FormularioServico({
    servico,
    textoBotao,
    preencherDataAtual = false,
    onSalvar,
}: FormularioServicoProps) {
    const [tipoServico, setTipoServico] = useState(servico?.tipoServico ?? "");
    const [veiculo, setVeiculo] = useState(servico?.veiculo ?? "");
    const [placa, setPlaca] = useState(servico?.placa ?? "");
    const [tecnico, setTecnico] = useState<Tecnico | null>(
        servico?.tecnico ?? null,
    );
    const [preco, setPreco] = useState(servico ? String(servico.preco) : "");
    const [data, setData] = useState(
        servico ? servico.data.toISOString().slice(0, 10) : "",
    );
    const [erros, setErros] = useState<ErrosFormulario>({});

    useEffect(() => {
        if (!servico && preencherDataAtual) {
            setData(dataAtualParaCampo());
        }
    }, [servico, preencherDataAtual]);

    const limparErro = (campo: string) => {
        setErros((errosAtuais) => ({ ...errosAtuais, [campo]: null }));
    };

    const salvar = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const precoNumerico = Number(preco);
        const novosErros = {
            tipoServico: campoObrigatorio(tipoServico),
            veiculo: campoObrigatorio(veiculo),
            tecnico: tecnico ? null : "Selecione um técnico.",
            preco: !preco.trim()
                ? "Este campo é obrigatório."
                : !Number.isFinite(precoNumerico) || precoNumerico <= 0
                  ? "Informe um valor maior que zero."
                  : null,
            data: campoObrigatorio(data),
        };

        setErros(novosErros);

        if (Object.values(novosErros).some(Boolean) || !tecnico) {
            return;
        }

        onSalvar({
            tipoServico,
            veiculo,
            placa: placa.trim() || undefined,
            tecnico,
            preco: precoNumerico,
            data: new Date(data),
        });
    };

    return (
        <form className={styles.formulario} onSubmit={salvar}>
            <CampoEntrada
                label="Tipo de serviço"
                placeholder="Ex: Troca de óleo"
                value={tipoServico}
                obrigatorio
                onChange={(valor) => {
                    setTipoServico(valor);
                    limparErro("tipoServico");
                }}
                erro={erros.tipoServico}
            />

            <CampoEntrada
                label="Veículo"
                placeholder="Ex: Strada"
                value={veiculo}
                obrigatorio
                onChange={(valor) => {
                    setVeiculo(valor);
                    limparErro("veiculo");
                }}
                erro={erros.veiculo}
            />

            <CampoEntrada
                label="Placa"
                placeholder="Ex: ABC1D23"
                value={placa}
                onChange={setPlaca}
            />

            <CampoEntrada
                label="Técnico"
                placeholder="Selecione o técnico"
                type="select"
                value={tecnico?.id ?? ""}
                obrigatorio
                onChange={(idTecnico) => {
                    const selecionado = tecnicosMock.find(
                        (item) => item.id === idTecnico,
                    );
                    setTecnico(selecionado ?? null);
                    limparErro("tecnico");
                }}
                erro={erros.tecnico}
                options={tecnicosMock.map((item) => ({
                    value: item.id,
                    label: `${item.nome} - ${item.funcao}`,
                }))}
            />

            <div className={styles.dataValor}>
                <CampoEntrada
                    label="Valor do serviço"
                    placeholder="Ex: 100"
                    type="number"
                    value={preco}
                    obrigatorio
                    onChange={(valor) => {
                        setPreco(valor);
                        limparErro("preco");
                    }}
                    erro={erros.preco}
                />

                <CampoEntrada
                    label="Data"
                    placeholder="Selecione a data"
                    type="date"
                    value={data}
                    obrigatorio
                    onChange={(valor) => {
                        setData(valor);
                        limparErro("data");
                    }}
                    erro={erros.data}
                />
            </div>

            <Botao texto={textoBotao} type="submit" icone={Check} />
        </form>
    );
}
