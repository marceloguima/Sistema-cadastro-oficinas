"use client";

import { FormEvent, useEffect, useState } from "react";
import { Check } from "lucide-react";

import { Botao } from "@/components/Botao/Botao";
import { CampoEntrada } from "@/components/CampoEntrada/CampoEntrada";
import { Mecanico } from "@/domain/Mecanico";
import { Servico } from "@/domain/Servico";
import { mecanicosMock } from "@/mocks/dadosMocks";
import { campoObrigatorio } from "@/utils/Validacoes";
import styles from "./FormularioServico.module.css";

export interface DadosFormularioServico {
    tipoServico: string;
    veiculo: string;
    placa?: string;
    mecanico: Mecanico;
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

/** Retorna a data local no formato exigido por um campo HTML do tipo date. */
function dataAtualParaCampo(): string {
    const hoje = new Date();
    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");

    return `${ano}-${mes}-${dia}`;
}

/**
 * Formulário compartilhado pelos fluxos de lançamento e edição de serviços.
 * A página que o utiliza decide como persistir os dados recebidos em onSalvar.
 */
export function FormularioServico({
    servico,
    textoBotao,
    preencherDataAtual = false,
    onSalvar,
}: FormularioServicoProps) {
    // Quando existe um serviço, os estados iniciam com seus valores para edição.
    const [tipoServico, setTipoServico] = useState(servico?.tipoServico ?? "");
    const [veiculo, setVeiculo] = useState(servico?.veiculo ?? "");
    const [placa, setPlaca] = useState(servico?.placa ?? "");
    const [mecanico, setMecanico] = useState<Mecanico | null>(
        servico?.mecanico ?? null,
    );
    const [preco, setPreco] = useState(servico ? String(servico.preco) : "");
    const [data, setData] = useState(
        servico ? servico.data.toISOString().slice(0, 10) : "",
    );
    const [erros, setErros] = useState<ErrosFormulario>({});

    // A data é definida no navegador para refletir o dia local de quem usa o sistema.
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

        // A validação é feita antes de chamar a página, que só recebe dados válidos.
        const precoNumerico = Number(preco);
        const novosErros = {
            tipoServico: campoObrigatorio(tipoServico),
            veiculo: campoObrigatorio(veiculo),
            mecanico: mecanico ? null : "Selecione um mecânico.",
            preco: !preco.trim()
                ? "Este campo é obrigatório."
                : !Number.isFinite(precoNumerico) || precoNumerico <= 0
                  ? "Informe um valor maior que zero."
                  : null,
            data: campoObrigatorio(data),
        };

        setErros(novosErros);

        if (Object.values(novosErros).some(Boolean) || !mecanico) {
            return;
        }

        onSalvar({
            tipoServico,
            veiculo,
            placa: placa.trim() || undefined,
            mecanico,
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
                label="Mecânico"
                placeholder="Selecione o mecânico"
                type="select"
                value={mecanico?.id ?? ""}
                obrigatorio
                onChange={(idMecanico) => {
                    const selecionado = mecanicosMock.find(
                        (item) => item.id === idMecanico,
                    );
                    setMecanico(selecionado ?? null);
                    limparErro("mecanico");
                }}
                erro={erros.mecanico}
                options={mecanicosMock.map((item) => ({
                    value: item.id,
                    label: item.nome,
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
