"use client";

import { useState } from "react";
import { ChartBar, CirclePlus, Menu, UserPlus, Users, Wrench } from "lucide-react";

import { ItemMenu } from "../ItemMenu/ItemMenu";
import styles from "./Sidebar.module.css";

export function Sidebar() {
    const [menuAberto, setMenuAberto] = useState(false);

    return (
        <>
            <button
                className={styles.botaoMenu}
                onClick={() => setMenuAberto(true)}
                aria-label="Abrir menu"
            >
                <Menu size={20} />
            </button>

            {menuAberto && (
                <div
                    className={styles.overlay}
                    onClick={() => setMenuAberto(false)}
                />
            )}

            <aside
                className={`${styles.sidebar} ${menuAberto ? styles.sidebarAberta : ""}`}
            >
                <div className={styles.logo}>
                    <span>Nome da oficina</span>
                </div>

                <nav className={styles.nav}>

                    <ItemMenu
                        href="/servicos"
                        icone={Wrench}
                        texto="Serviços do mês"
                    />
                    <ItemMenu
                        href="/lancar-servico"
                        icone={CirclePlus}
                        texto="Lançar serviço"
                    />
                    <ItemMenu href="/tecnicos" icone={Users} texto="Técnicos" />
                    <ItemMenu href="/resumo" icone={ChartBar} texto="Resumo" />
                    <ItemMenu
                        href="/cadastrar-tecnico"
                        icone={UserPlus}
                        texto="Cadastrar técnico"
                    />
                </nav>

                <div className={styles.rodape}>
                    <span>MG sistemas</span>
                </div>
            </aside>
        </>
    );
}
