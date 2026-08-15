"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { LucideIcon, MoreVertical } from "lucide-react";
import styles from "./MenuAcoes.module.css";

/**
 * Definição individual de uma opção/item dentro do menu de ações.
 */
export interface ItemMenuAcao {
    /** Rótulo textual da ação (ex: "Visualizar serviços", "Editar", "Apagar") */
    label: string;
    /** Ícone Lucide correspondente à ação */
    icone: LucideIcon;
    /** Função executada ao clicar no item (caso não seja um link) */
    onClick?: () => void;
    /** URL de navegação caso a ação seja um link */
    href?: string;
    /** Define a variante visual da ação ("padrao" ou "perigo" para destacar ações destrutivas) */
    variante?: "padrao" | "perigo";
}

/**
 * Propriedades para o componente `MenuAcoes`.
 */
export interface MenuAcoesProps {
    /** Lista de opções disponíveis no menu */
    itens: ItemMenuAcao[];
    /** Acessibilidade: rótulo aria para o botão de 3 pontinhos */
    ariaLabel?: string;
}

/**
 * Componente unificado e reutilizável de menu de ações flutuante (dropdown de 3 pontinhos).
 * Sem overlay de tela cheia; abre ao lado do botão e detecta automaticamente se deve
 * abrir para cima (nas últimas linhas da tabela/tela) ou para baixo.
 */
export function MenuAcoes({ itens, ariaLabel = "Opções" }: MenuAcoesProps) {
    const [aberto, setAberto] = useState(false);
    const [abrirParaCima, setAbrirParaCima] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    /**
     * Alterna o estado do menu e calcula a melhor direção de abertura (cima vs baixo).
     */
    const toggleMenu = () => {
        if (!aberto && containerRef.current) {
            const rect = containerRef.current.getBoundingClientRect();
            const espacoAbaixo = window.innerHeight - rect.bottom;
            // Altura estimada do menu conforme a quantidade de itens
            const alturaEstimadaMenu = itens.length * 40 + 20;

            // Se o espaço abaixo for insuficiente e houver espaço acima, abre para cima
            if (espacoAbaixo < alturaEstimadaMenu && rect.top > alturaEstimadaMenu) {
                setAbrirParaCima(true);
            } else {
                setAbrirParaCima(false);
            }
        }
        setAberto((prev) => !prev);
    };

    // Efeito para fechar o menu ao clicar fora ou ao pressionar a tecla ESC
    useEffect(() => {
        if (!aberto) return;

        const handleCliqueFora = (event: MouseEvent) => {
            if (
                containerRef.current &&
                !containerRef.current.contains(event.target as Node)
            ) {
                setAberto(false);
            }
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setAberto(false);
            }
        };

        document.addEventListener("mousedown", handleCliqueFora);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("mousedown", handleCliqueFora);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [aberto]);

    /**
     * Executa a ação do item e fecha o menu flutuante.
     */
    const handleItemClick = (item: ItemMenuAcao) => {
        setAberto(false);
        item.onClick?.();
    };

    return (
        <div
            className={`${styles.container} ${aberto ? styles.containerAberto : ""}`}
            ref={containerRef}
        >
            {/* Botão de 3 pontinhos (gatilho do menu) */}
            <button
                type="button"
                className={`${styles.botaoTrigger} ${aberto ? styles.botaoAtivo : ""}`}
                onClick={toggleMenu}
                aria-expanded={aberto}
                aria-haspopup="menu"
                aria-label={ariaLabel}
                title={ariaLabel}
            >
                <MoreVertical size={16} aria-hidden="true" />
            </button>

            {/* Menu flutuante com suporte inteligente a abertura superior ou inferior */}
            {aberto && (
                <div
                    className={`${styles.menuFlutuante} ${abrirParaCima ? styles.menuFlutuanteCima : ""
                        }`}
                    role="menu"
                >
                    <div className={styles.setaMenu}></div>
                    {itens.map((item, index) => {
                        const Icone = item.icone;
                        const classeItem = `${styles.item} ${item.variante === "perigo"
                            ? styles.itemPerigo
                            : styles.itemPadrao
                            }`;

                        // Se possuir link (href), renderiza com Next Link
                        if (item.href) {
                            return (
                                <Link
                                    key={index}
                                    href={item.href}
                                    className={classeItem}
                                    onClick={() => setAberto(false)}
                                    role="menuitem"
                                >
                                    <Icone size={15} aria-hidden="true" />
                                    <span>{item.label}</span>
                                </Link>
                            );
                        }

                        // Caso contrário, renderiza como botão interativo
                        return (
                            <button
                                key={index}
                                type="button"
                                className={classeItem}
                                onClick={() => handleItemClick(item)}
                                role="menuitem"
                            >
                                <Icone size={15} aria-hidden="true" />
                                <span>{item.label}</span>
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
