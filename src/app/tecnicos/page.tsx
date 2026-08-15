import Link from "next/link";
import { UserPlus } from "lucide-react";

import { tecnicosMock } from "@/mocks/dadosMocks";
import tabelaStyles from "@/components/Tabela/Tabela.module.css";
import styles from "./tecnicos.module.css";

export default function TecnicosPage() {
    return (
        <main className="container">
            <div className={styles.cabecalho}>
                <div>
                    <h1>Técnicos</h1>
                    <p>{tecnicosMock.length} cadastrados</p>
                </div>

                <Link href="/cadastrar-tecnico" className={styles.botaoCadastrar}>
                    <UserPlus size={18} aria-hidden="true" />
                    Cadastrar técnico
                </Link>
            </div>

            <div className={styles.tabelaContainer}>
                <table className={tabelaStyles.tabela}>
                    <thead>
                        <tr>
                            <th>Nome</th>
                            <th>Função</th>
                            <th>Comissão</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tecnicosMock.map((tecnico) => (
                            <tr key={tecnico.id}>
                                <td data-label="Nome">{tecnico.nome}</td>
                                <td data-label="Função">{tecnico.funcao}</td>
                                <td data-label="Comissão">{tecnico.comissao}%</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </main>
    );
}
