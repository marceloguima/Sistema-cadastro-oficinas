"use client";

import { FormEvent, useState } from "react";
import { Check } from "lucide-react";

import { Botao } from "@/components/Botao/Botao";
import { CampoEntrada } from "@/components/CampoEntrada/CampoEntrada";
import { Tecnico } from "@/domain/Tecnico";
import { campoObrigatorio } from "@/utils/Validacoes";
import styles from "./FormularioTecnico.module.css";

/**
 * Estrutura dos dados validados entregues no callback `onSalvar`.
 */
export interface DadosFormularioTecnico {
    nome: string;
    funcao: string;
    comissao: number;
}

/**
 * Propriedades aceitas pelo componente `FormularioTecnico`.
 */
interface FormularioTecnicoProps {
    /** Técnico existente para pré-preenchimento em caso de edição */
    tecnico?: Tecnico;
    /** Texto a ser exibido no botão de submissão (ex: "Salvar", "Salvar alterações") */
    textoBotao: string;
    /** Callback disparado após validação com sucesso dos dados do formulário */
    onSalvar: (dados: DadosFormularioTecnico) => void;
}

/**
 * Mapeamento de mensagens de erro por identificador de campo.
 */
type ErrosFormulario = Record<string, string | null>;

/**
 * Componente reutilizável de formulário para cadastro e edição de técnicos.
 * Suporta inicialização com dados existentes para edição e validação de campos.
 */
export function FormularioTecnico({
    tecnico,
    textoBotao,
    onSalvar,
}: FormularioTecnicoProps) {
    const [nome, setNome] = useState(tecnico?.nome ?? "");
    const [funcao, setFuncao] = useState(tecnico?.funcao ?? "");
    const [comissao, setComissao] = useState(
        tecnico !== undefined ? String(tecnico.comissao) : "",
    );
    const [erros, setErros] = useState<ErrosFormulario>({});

    const limparErro = (campo: string) => {
        setErros((errosAtuais) => ({ ...errosAtuais, [campo]: null }));
    };

    const validarCampo = (campo: string) => {
        switch (campo) {
            case "nome":
                setErros((errosAtuais) => ({
                    ...errosAtuais,
                    nome: campoObrigatorio(nome),
                }));
                break;
            case "funcao":
                setErros((errosAtuais) => ({
                    ...errosAtuais,
                    funcao: campoObrigatorio(funcao),
                }));
                break;
            case "comissao": {
                const comissaoNumerica = Number(comissao);
                let erroComissao: string | null = null;
                if (!comissao.trim()) {
                    erroComissao = "Este campo é obrigatório.";
                } else if (
                    !Number.isFinite(comissaoNumerica) ||
                    comissaoNumerica < 0
                ) {
                    erroComissao = "A comissão não pode ser negativa.";
                } else if (comissaoNumerica > 100) {
                    erroComissao = "A comissão não pode ser maior que 100.";
                }

                setErros((errosAtuais) => ({
                    ...errosAtuais,
                    comissao: erroComissao,
                }));
                break;
            }
        }
    };

    const salvar = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const comissaoNumerica = Number(comissao);
        let erroComissao: string | null = null;
        if (!comissao.trim()) {
            erroComissao = "Este campo é obrigatório.";
        } else if (!Number.isFinite(comissaoNumerica) || comissaoNumerica < 0) {
            erroComissao = "A comissão não pode ser negativa.";
        } else if (comissaoNumerica > 100) {
            erroComissao = "A comissão não pode ser maior que 100.";
        }

        const novosErros = {
            nome: campoObrigatorio(nome),
            funcao: campoObrigatorio(funcao),
            comissao: erroComissao,
        };

        setErros(novosErros);

        if (Object.values(novosErros).some(Boolean)) {
            return;
        }

        onSalvar({
            nome: nome.trim(),
            funcao: funcao.trim(),
            comissao: comissaoNumerica,
        });
    };

    return (
        <form className={styles.formulario} onSubmit={salvar}>
            <CampoEntrada
                label="Nome"
                placeholder="Nome do técnico"
                value={nome}
                obrigatorio
                onChange={(valor) => {
                    setNome(valor);
                    limparErro("nome");
                }}
                onBlur={() => validarCampo("nome")}
                erro={erros.nome}
            />

            <CampoEntrada
                label="Função"
                placeholder="Ex: Mecânico, eletricista ou alinhador"
                value={funcao}
                obrigatorio
                onChange={(valor) => {
                    setFuncao(valor);
                    limparErro("funcao");
                }}
                onBlur={() => validarCampo("funcao")}
                erro={erros.funcao}
            />

            <CampoEntrada
                label="Comissão (%)"
                placeholder="Comissão do técnico"
                type="number"
                value={comissao}
                obrigatorio
                onChange={(valor) => {
                    setComissao(valor);
                    limparErro("comissao");
                }}
                onBlur={() => validarCampo("comissao")}
                erro={erros.comissao}
            />

            <Botao texto={textoBotao} type="submit" icone={Check} />
        </form>
    );
}
