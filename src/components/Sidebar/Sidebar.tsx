"use client";

import { useState } from "react";

// css
import styles from "./Sidebar.module.css";

// components
import { ItemMenu } from "../ItemMenu/ItemMenu";

// icones
import { Wrench, Users, ChartBar, UserPlus, Menu, CirclePlus } from "lucide-react";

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
                        href="/lancar-servicos"
                        icone={CirclePlus}
                        texto="Lançar serviço"
                    />
                    <ItemMenu
                        href="/servicos"
                        icone={Wrench}
                        texto="Serviços do mês"
                    />
                    <ItemMenu
                        href="/mecanicos"
                        icone={Users}
                        texto="Mecânicos"
                    />
                    <ItemMenu href="/resumo" icone={ChartBar} texto="Resumo" />
                    <ItemMenu
                        href="/cadastrar-mecanico"
                        icone={UserPlus}
                        texto="Cadastrar mecânico"
                    />
                </nav>

                <div className={styles.rodape}>
                    <span>MG sistemas</span>
                </div>
            </aside>
        </>
    );
}
