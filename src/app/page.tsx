import { Mecanico } from "@/domain/Mecanico";

import { redirect } from "next/navigation";

export default function Home() {
    redirect("/servicos");

    const jeferson = new Mecanico("Jeferson", 30);

    console.log(jeferson.comissao); // usa o GET → imprime 30
    jeferson.comissao = 35; // usa o SET → valida e atualiza
    console.log(jeferson.comissao); // usa o GET → imprime 30
    // jeferson.comissao = 150;             // usa o SET → lança erro, bloqueado!

    return (
        <main>
            <h1>Oficina Comissão</h1>
        </main>
    );
}
