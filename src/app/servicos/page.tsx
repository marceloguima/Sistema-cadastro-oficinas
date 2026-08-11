import { ContainerCardsTotais } from "@/components/ContainerCardTotais/ContainerCardsTotais";

import styles from "./servico.module.css"
import { TabelaServicos } from "@/components/TabelaServicos/TabelaServicos";
import { servicosMock } from "@/mocks/dadosMocks";


export default function ServicosPage() {
  return (
    <main className="container">
      <ContainerCardsTotais/>
      <h1>Serviços do mês</h1>
      <TabelaServicos servicos={servicosMock}/>
    </main>
  );
}