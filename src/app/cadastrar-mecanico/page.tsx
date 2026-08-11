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

export default function CadastroMecPage() {
    const [nome, setNome] = useState("");
    const [comissao, setComissao] = useState("");

    const [mensagemErroNome, setMensagemErroNome] = useState(false);
    const [mensagemErroComissao, setMensagemErroComissao] = useState(false);
    const [mensagemSucessoNome, setMensagemSucessoNome] = useState(false);
    const [mensagemSucessoComissao, setMensagemSucessoComissao] =
        useState(false);

    const nomeValido = nome.length > 1;
    const comissaoValida = comissao !== "";

    const validaCampo = () => {
        if (!nomeValido) {
            setMensagemErroNome(true);
            setMensagemSucessoNome(false);
            setTimeout(() => {
                setMensagemErroNome(false);
            }, 3000);
        } else if (nomeValido) {
            setMensagemSucessoNome(true);
        }

        if (!comissaoValida) {
            setMensagemErroComissao(true);
            setMensagemSucessoComissao(false);
            setTimeout(() => {
                setMensagemErroComissao(false);
            }, 3000);
        } else if (comissaoValida) {
            setMensagemSucessoComissao(true);
        }
    };

    const cadastrarMecanico = () => {
        validaCampo();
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
                                O nome do mecânico é obrigatório com no mínimo 2
                                letras.
                            </span>
                        </div>
                    )}
                    {mensagemSucessoNome && (
                        <div className={styles.containerMensagem}>
                            <CircleCheckBig size={14} color="green" />
                            <span className={styles.mensagemSucesso}>Ok.</span>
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
                                A comissão do mecânico é obrigatória.
                            </span>
                        </div>
                    )}

                    {mensagemSucessoComissao && (
                        <div className={styles.containerMensagem}>
                            <span className={styles.mensagemSucesso}>
                                <CircleCheckBig size={14} color="green" /> Ok.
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
