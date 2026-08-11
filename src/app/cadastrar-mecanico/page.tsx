"use client";

// componente
import { CampoEntrada } from "@/components/CampoEntrada/CampoEntrada";
import { Botao } from "@/components/Botao/Botao";
import { ContainerCardsTotais } from "@/components/ContainerCardTotais/ContainerCardsTotais";

// css
import styles from "./cadastro-mecanico.module.css";

// icones
import { Check, CircleAlert, CircleCheckBig } from "lucide-react";

import { useState } from "react";
import { campoObrigatorio } from "@/utils/Validacoes";

export default function CadastroMecPage() {
    const [nome, setNome] = useState("");
    const [comissao, setComissao] = useState("");

    const [mensagemErroNome, setMensagemErroNome] = useState<string | null>(
        null,
    );
    const [mensagemErroComissao, setMensagemErroComissao] = useState<
        string | null
    >(null);

    const [mensagemSucessoNome, setMensagemSucessoNome] = useState(true);
    const [mensagemSucessoComissao, setMensagemSucessoComissao] =
        useState(true);

    const validaCampoNome = () => {
        const resultadoCampoNome = campoObrigatorio(nome);
        setMensagemErroNome(resultadoCampoNome);
    };

    const validaCampoComissao = () => {
        const resultadoCampoComissao = campoObrigatorio(comissao);
        setMensagemErroComissao(resultadoCampoComissao);
    };

    const cadastrarMecanico = () => {
        validaCampoNome();
        validaCampoComissao();
    };

    return (
        // estilos global pro container, pois todas as paginas que contem container usa mesmo estilo.
        <main className="container">
            <ContainerCardsTotais />

            <h1>Cadastro de mecânicos</h1>

            <form className={styles.formularioMecanico}>
                <div className={styles.containerCampo}>
                    <CampoEntrada
                        label="Nome"
                        placeholder="Nome do mecânico"
                        value={nome}
                        onChange={setNome}
                        type="text"
                    />
                    {mensagemErroNome && (
                        <div className={styles.containerMensagem}>
                            <CircleAlert size={14} color="red" />
                            <span className={styles.mensagemErro}>
                                {mensagemErroNome}
                            </span>
                        </div>
                    )}
                    {mensagemErroNome === null &&
                        nome !== "" &&
                        mensagemSucessoNome && (
                            <div className={styles.containerMensagem}>
                                <CircleCheckBig size={14} color="green" />
                                <span className={styles.mensagemSucesso}>
                                    Ok.
                                </span>
                            </div>
                        )}
                </div>

                <div className={styles.containerCampo}>
                    <CampoEntrada
                        label="Comissão"
                        placeholder="Comissão do mecânico"
                        value={comissao}
                        onChange={setComissao}
                        type="number"
                    />

                    {mensagemErroComissao && (
                        <div className={styles.containerMensagem}>
                            <CircleAlert size={14} color="red" />
                            <span className={styles.mensagemErro}>
                                {mensagemErroComissao}
                            </span>
                        </div>
                    )}

                    {mensagemErroComissao === null &&
                        comissao !== "" &&
                        mensagemSucessoComissao && (
                            <div className={styles.containerMensagem}>
                                <span className={styles.mensagemSucesso}>
                                    <CircleCheckBig size={14} color="green" />{" "}
                                    Ok.
                                </span>
                            </div>
                        )}
                </div>
                <Botao
                    icone={Check}
                    texto="Salvar"
                    onClick={cadastrarMecanico}
                />
            </form>
        </main>
    );
}
