"use client";

import { Check } from "lucide-react";

import { Botao } from "@/components/Botao/Botao";
import { CampoEntrada } from "@/components/CampoEntrada/CampoEntrada";
import { Tecnico } from "@/domain/Tecnico";
import { useCampoObrigatorio } from "../../../hooks/useCampoObrigatorio";
import styles from "./cadastro-tecnico.module.css";

export default function CadastroTecnicoPage() {
  const nome = useCampoObrigatorio();
  const funcao = useCampoObrigatorio();
  const comissao = useCampoObrigatorio();

  const cadastrarTecnico = () => {
    nome.aoPerderFoco();
    funcao.aoPerderFoco();
    comissao.aoPerderFoco();

    if (nome.erro || funcao.erro || comissao.erro) {
      return;
    }

    try {
      const novoTecnico = new Tecnico(
        nome.valor,
        funcao.valor,
        Number(comissao.valor),
      );
      console.log("Técnico criado:", novoTecnico);
    } catch (erro) {
      if (erro instanceof Error) {
        alert(erro.message);
      }
    }
  };

  return (
    <main className="container">
      <h1>Cadastro de técnico</h1>

      <form className={styles.formularioTecnico}>
        <CampoEntrada
          label="Nome"
          placeholder="Nome do técnico"
          value={nome.valor}
          onChange={nome.setValor}
          onBlur={nome.aoPerderFoco}
          erro={nome.erro}
          obrigatorio
          type="text"
        />

        <CampoEntrada
          label="Função"
          placeholder="Ex: Mecânico, eletricista ou alinhador"
          value={funcao.valor}
          onChange={funcao.setValor}
          onBlur={funcao.aoPerderFoco}
          erro={funcao.erro}
          obrigatorio
          type="text"
        />

        <CampoEntrada
          label="Comissão"
          placeholder="Comissão do técnico"
          value={comissao.valor}
          onChange={comissao.setValor}
          onBlur={comissao.aoPerderFoco}
          erro={comissao.erro}
          obrigatorio
          type="number"
        />

        <Botao icone={Check} texto="Salvar" onClick={cadastrarTecnico} />
      </form>
    </main>
  );
}
