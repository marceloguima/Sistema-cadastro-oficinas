"use client";

import { FormEvent, useEffect, useState } from "react";
import { Check, Plus } from "lucide-react";

import { Botao } from "@/components/Botao/Botao";
import { CampoEntrada } from "@/components/CampoEntrada/CampoEntrada";
import { Tecnico } from "@/domain/Tecnico";
import { OrdemServico } from "@/domain/OrdemServico";
import { tecnicosMock } from "@/mocks/dadosMocks";
import { campoObrigatorio } from "@/utils/Validacoes";
import { ItemServicoForm } from "./ItemServicoForm";
import { formatarMoeda } from "@/utils/formatarMoeda";
import styles from "./FormularioServico.module.css";

export interface ItemFormulario {
    id: string; // id temporário para o react key
    tipoServico: string;
    preco: string;
    tecnicoId: string;
    erros: {
        tipoServico?: string | null;
        preco?: string | null;
        tecnico?: string | null;
    };
}

export interface DadosFormularioOrdem {
    veiculo: string;
    cliente: string;
    placa: string;
    data: Date;
    itens: {
        tipoServico: string;
        preco: number;
        tecnico: Tecnico;
    }[];
}

interface FormularioServicoProps {
    ordem?: OrdemServico;
    textoBotao: string;
    preencherDataAtual?: boolean;
    onSalvar: (dados: DadosFormularioOrdem) => void;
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
    ordem,
    textoBotao,
    preencherDataAtual = false,
    onSalvar,
}: FormularioServicoProps) {
    const [veiculo, setVeiculo] = useState(ordem?.veiculo ?? "");
    const [cliente, setCliente] = useState(ordem?.cliente ?? "");
    const [placa, setPlaca] = useState(ordem?.placa ?? "");
    const [data, setData] = useState(
        ordem ? ordem.data.toISOString().slice(0, 10) : "",
    );
    const [erros, setErros] = useState<ErrosFormulario>({});

    const [itens, setItens] = useState<ItemFormulario[]>(
        ordem
            ? ordem.itens.map((i) => ({
                  id: crypto.randomUUID(),
                  tipoServico: i.tipoServico,
                  preco: String(i.preco),
                  tecnicoId: i.tecnico.id,
                  erros: {},
              }))
            : [
                  {
                      id: crypto.randomUUID(),
                      tipoServico: "",
                      preco: "",
                      tecnicoId: "",
                      erros: {},
                  },
              ],
    );

    useEffect(() => {
        if (!ordem && preencherDataAtual) {
            setData(dataAtualParaCampo());
        }
    }, [ordem, preencherDataAtual]);

    const limparErro = (campo: string) => {
        setErros((errosAtuais) => ({ ...errosAtuais, [campo]: null }));
    };

    const validarCampo = (campo: string) => {
        switch (campo) {
            case "veiculo":
                setErros((e) => ({ ...e, veiculo: campoObrigatorio(veiculo) }));
                break;
            case "cliente":
                setErros((e) => ({ ...e, cliente: campoObrigatorio(cliente) }));
                break;
            case "placa":
                setErros((e) => ({ ...e, placa: campoObrigatorio(placa) }));
                break;
            case "data":
                setErros((e) => ({ ...e, data: campoObrigatorio(data) }));
                break;
        }
    };

    const atualizarItem = (id: string, campo: keyof ItemFormulario, valor: any) => {
        setItens((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, [campo]: valor } : item
            )
        );
    };

    const limparErroItem = (id: string, campo: string) => {
        setItens((prev) =>
            prev.map((item) => {
                if (item.id !== id) return item;
                return { ...item, erros: { ...item.erros, [campo]: null } };
            })
        );
    };

    const validarItem = (id: string, campo: string) => {
        setItens((prev) =>
            prev.map((item) => {
                if (item.id !== id) return item;
                let erro = null;
                if (campo === "tipoServico") {
                    erro = campoObrigatorio(item.tipoServico);
                } else if (campo === "tecnico") {
                    erro = item.tecnicoId ? null : "Selecione um técnico.";
                } else if (campo === "preco") {
                    const precoNum = Number(item.preco);
                    if (!item.preco.trim()) erro = "Este campo é obrigatório.";
                    else if (!Number.isFinite(precoNum) || precoNum <= 0)
                        erro = "Informe um valor maior que zero.";
                }
                return { ...item, erros: { ...item.erros, [campo]: erro } };
            })
        );
    };

    const adicionarItem = () => {
        setItens((prev) => [
            ...prev,
            {
                id: crypto.randomUUID(),
                tipoServico: "",
                preco: "",
                tecnicoId: "",
                erros: {},
            },
        ]);
    };

    const removerItem = (id: string) => {
        setItens((prev) => prev.filter((item) => item.id !== id));
    };

    const salvar = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const novosErros = {
            veiculo: campoObrigatorio(veiculo),
            cliente: campoObrigatorio(cliente),
            placa: campoObrigatorio(placa),
            data: campoObrigatorio(data),
        };
        setErros(novosErros);

        let itensValidos = true;
        const itensTratados = itens.map((item) => {
            const erroTipo = campoObrigatorio(item.tipoServico);
            const erroTecnico = item.tecnicoId ? null : "Selecione um técnico.";
            const precoNum = Number(item.preco);
            let erroPreco = null;
            if (!item.preco.trim()) erroPreco = "Este campo é obrigatório.";
            else if (!Number.isFinite(precoNum) || precoNum <= 0)
                erroPreco = "Informe um valor maior que zero.";

            if (erroTipo || erroTecnico || erroPreco) itensValidos = false;

            return {
                ...item,
                erros: { tipoServico: erroTipo, tecnico: erroTecnico, preco: erroPreco },
            };
        });

        setItens(itensTratados);

        if (Object.values(novosErros).some(Boolean) || !itensValidos) {
            return;
        }

        const itensFinais = itensTratados.map((item) => ({
            tipoServico: item.tipoServico,
            preco: Number(item.preco),
            tecnico: tecnicosMock.find((t) => t.id === item.tecnicoId)!,
        }));

        onSalvar({
            veiculo,
            cliente,
            placa,
            data: new Date(data),
            itens: itensFinais,
        });
    };

    const totalCalculado = itens.reduce((soma, item) => {
        const p = Number(item.preco);
        return soma + (Number.isFinite(p) ? p : 0);
    }, 0);

    const tecnicosOpcoes = tecnicosMock.map((item) => ({
        value: item.id,
        label: `${item.nome} - ${item.funcao}`,
    }));

    return (
        <form className={styles.formulario} onSubmit={salvar}>
            <div className={styles.camposOrdem}>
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
                <CampoEntrada
                    label="Cliente"
                    placeholder="Ex: Seu João"
                    value={cliente}
                    obrigatorio
                    onChange={(valor) => {
                        setCliente(valor);
                        limparErro("cliente");
                    }}
                    onBlur={() => validarCampo("cliente")}
                    erro={erros.cliente}
                />
                <CampoEntrada
                    label="Placa"
                    placeholder="Ex: ABC1D23"
                    value={placa}
                    obrigatorio
                    onChange={(valor) => {
                        setPlaca(valor);
                        limparErro("placa");
                    }}
                    onBlur={() => validarCampo("placa")}
                    erro={erros.placa}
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
                    onBlur={() => validarCampo("data")}
                    erro={erros.data}
                />
            </div>

            <div className={styles.secaoServicos}>
                <h3 className={styles.tituloSecao}>Serviços realizados</h3>
                {itens.map((item) => (
                    <ItemServicoForm
                        key={item.id}
                        tipoServico={item.tipoServico}
                        preco={item.preco}
                        idTecnico={item.tecnicoId}
                        tecnicosOpcoes={tecnicosOpcoes}
                        erros={item.erros}
                        podeRemover={itens.length > 1}
                        onChangeTipo={(v) => { atualizarItem(item.id, "tipoServico", v); limparErroItem(item.id, "tipoServico"); }}
                        onChangePreco={(v) => { atualizarItem(item.id, "preco", v); limparErroItem(item.id, "preco"); }}
                        onChangeTecnico={(v) => { atualizarItem(item.id, "tecnicoId", v); limparErroItem(item.id, "tecnico"); }}
                        onBlurTipo={() => validarItem(item.id, "tipoServico")}
                        onBlurPreco={() => validarItem(item.id, "preco")}
                        onBlurTecnico={() => validarItem(item.id, "tecnico")}
                        onRemover={() => removerItem(item.id)}
                    />
                ))}
                
                <div className={styles.rodapeServicos}>
                    <button type="button" className={styles.botaoAdicionar} onClick={adicionarItem}>
                        <Plus size={16} /> Adicionar serviço
                    </button>
                    <div className={styles.totalizador}>
                        Total da ordem: <span>{formatarMoeda(totalCalculado)}</span>
                    </div>
                </div>
            </div>

            <Botao texto={textoBotao} type="submit" icone={Check} />
        </form>
    );
}
