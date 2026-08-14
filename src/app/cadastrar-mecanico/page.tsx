"use client";

// hooks
import { useCampoObrigatorio } from "../../../hooks/useCampoObrigatorio";

// componentes
import { CampoEntrada } from "@/components/CampoEntrada/CampoEntrada";
import { Botao } from "@/components/Botao/Botao";
import { ContainerCardsTotais } from "@/components/ContainerCardTotais/ContainerCardsTotais";

// domínio
import { Mecanico } from "@/domain/Mecanico";

// css
import styles from "./cadastro-mecanico.module.css";

// icones
import { Check } from "lucide-react";

export default function CadastroMecPage() {
  const nome = useCampoObrigatorio();
  const comissao = useCampoObrigatorio();

  const cadastrarMecanico = () => {
    nome.aoPerderFoco();
    comissao.aoPerderFoco();

    if (nome.erro || comissao.erro) {
      return;
    }

    try {
      const novoMecanico = new Mecanico(nome.valor, Number(comissao.valor));
      console.log("Mecânico criado:", novoMecanico);
    } catch (erro) {
      if (erro instanceof Error) {
        alert(erro.message);
      }
    }
  };

  return (
    <main className="container">
      <ContainerCardsTotais />

      <h1>Cadastro de mecânicos</h1>

      <form className={styles.formularioMecanico}>
        <CampoEntrada
          label="Nome"
          placeholder="Nome do mecânico"
          value={nome.valor}
          onChange={nome.setValor}
          onBlur={nome.aoPerderFoco}
          erro={nome.erro}
          type="text"
        />

        <CampoEntrada
          label="Comissão"
          placeholder="Comissão do mecânico"
          value={comissao.valor}
          onChange={comissao.setValor}
          onBlur={comissao.aoPerderFoco}
          erro={comissao.erro}
          type="number"
        />

        <Botao icone={Check} texto="Salvar" onClick={cadastrarMecanico} />
      </form>
    </main>
  );
}