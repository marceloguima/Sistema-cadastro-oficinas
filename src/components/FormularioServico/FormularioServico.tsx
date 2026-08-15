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

/**
 * Estrutura dos dados tratados e validados que o formulário entrega no callback `onSalvar`.
 */
export interface DadosFormularioServico {
    tipoServico: string;
    veiculo: string;
    placa?: string;
    tecnico: Tecnico;
    preco: number;
    data: Date;
}

/**
 * Propriedades aceitas pelo componente `FormularioServico`.
 */
interface FormularioServicoProps {
    /** Serviço existente para pré-preenchimento em caso de edição */
    servico?: Servico;
    /** Texto a ser exibido no botão de submissão (ex: "Salvar", "Salvar alterações") */
    textoBotao: string;
    /** Se verdadeiro e não for edição, inicializa o campo de data com a data atual */
    preencherDataAtual?: boolean;
    /** Callback disparado após validação com sucesso dos dados do formulário */
    onSalvar: (dados: DadosFormularioServico) => void;
}

/**
 * Mapeamento de mensagens de erro por identificador de campo.
 */
type ErrosFormulario = Record<string, string | null>;

/**
 * Retorna a data local atual no formato exigido pelo input do tipo date (`YYYY-MM-DD`).
 */
function dataAtualParaCampo(): string {
    const hoje = new Date();
    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");

    return `${ano}-${mes}-${dia}`;
}

/**
 * Componente reutilizável de formulário para lançamento e edição de serviços.
 * Gerencia o estado dos campos, validação em tempo real ao perder o foco (onBlur)
 * e submissão final dos dados.
 */
export function FormularioServico({
    servico,
    textoBotao,
    preencherDataAtual = false,
    onSalvar,
}: FormularioServicoProps) {
    // Estados do formulário — inicializados com dados do serviço (caso esteja em edição) ou valores padrão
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

    // Efeito para preencher a data atual no lançamento de novo serviço (quando configurado)
    useEffect(() => {
        if (!servico && preencherDataAtual) {
            setData(dataAtualParaCampo());
        }
    }, [servico, preencherDataAtual]);

    /**
     * Limpa o erro de um campo específico assim que o usuário digita uma alteração.
     */
    const limparErro = (campo: string) => {
        setErros((errosAtuais) => ({ ...errosAtuais, [campo]: null }));
    };

    /**
     * Valida um campo individualmente ao perder o foco (evento onBlur).
     */
    const validarCampo = (campo: string) => {
        switch (campo) {
            case "tipoServico":
                setErros((errosAtuais) => ({
                    ...errosAtuais,
                    tipoServico: campoObrigatorio(tipoServico),
                }));
                break;
            case "veiculo":
                setErros((errosAtuais) => ({
                    ...errosAtuais,
                    veiculo: campoObrigatorio(veiculo),
                }));
                break;
            case "tecnico":
                setErros((errosAtuais) => ({
                    ...errosAtuais,
                    tecnico: tecnico ? null : "Selecione um técnico.",
                }));
                break;
            case "preco": {
                const precoNumerico = Number(preco);
                const erroPreco = !preco.trim()
                    ? "Este campo é obrigatório."
                    : !Number.isFinite(precoNumerico) || precoNumerico <= 0
                      ? "Informe um valor maior que zero."
                      : null;

                setErros((errosAtuais) => ({
                    ...errosAtuais,
                    preco: erroPreco,
                }));
                break;
            }
            case "data":
                setErros((errosAtuais) => ({
                    ...errosAtuais,
                    data: campoObrigatorio(data),
                }));
                break;
        }
    };

    /**
     * Valida todos os campos ao submeter o formulário e repassa os dados caso válidos.
     */
    const salvar = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        // Converte o preço e valida todos os campos obrigatórios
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

        // Se houver qualquer erro ou técnico não selecionado, interrompe a submissão
        if (Object.values(novosErros).some(Boolean) || !tecnico) {
            return;
        }

        // Emite os dados formatados e tipados para o callback externo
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
            {/* Campo: Tipo de Serviço */}
            <CampoEntrada
                label="Tipo de serviço"
                placeholder="Ex: Troca de óleo"
                value={tipoServico}
                obrigatorio
                onChange={(valor) => {
                    setTipoServico(valor);
                    limparErro("tipoServico");
                }}
                onBlur={() => validarCampo("tipoServico")}
                erro={erros.tipoServico}
            />

            {/* Campo: Veículo */}
            <CampoEntrada
                label="Veículo"
                placeholder="Ex: Strada"
                value={veiculo}
                obrigatorio
                onChange={(valor) => {
                    setVeiculo(valor);
                    limparErro("veiculo");
                }}
                onBlur={() => validarCampo("veiculo")}
                erro={erros.veiculo}
            />

            {/* Campo: Placa (opcional) */}
            <CampoEntrada
                label="Placa"
                placeholder="Ex: ABC1D23"
                value={placa}
                onChange={setPlaca}
            />

            {/* Campo: Técnico (Select) */}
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
                onBlur={() => validarCampo("tecnico")}
                erro={erros.tecnico}
                options={tecnicosMock.map((item) => ({
                    value: item.id,
                    label: `${item.nome} - ${item.funcao}`,
                }))}
            />

            {/* Linha agrupada: Valor do Serviço e Data */}
            <div className={styles.dataValor}>
                {/* Campo: Valor do Serviço */}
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
                    onBlur={() => validarCampo("preco")}
                    erro={erros.preco}
                />

                {/* Campo: Data */}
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
                    onBlur={() => validarCampo("data")}
                    erro={erros.data}
                />
            </div>

            {/* Botão de Ação */}
            <Botao texto={textoBotao} type="submit" icone={Check} />
        </form>
    );
}
