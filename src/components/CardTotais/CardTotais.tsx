import React from "react";
import styles from "./CardTotais.module.css";
import { LucideIcon } from "lucide-react";

import { formatarMoeda } from "@/utils/formatarMoeda";

interface CardTotaisProps {
    icone: LucideIcon;
    descricao: string;
    valor: number;
    classVariante: string;
}

export function CardTotais({
    icone: Icone,
    descricao,
    valor,
    classVariante,
}: CardTotaisProps) {
    return (
        <div className={`${styles.container} ${classVariante}`}>
            {Icone && <Icone size={22} className={classVariante} />}

            <div className={styles.dadosContainer}>
                <span className={`${styles.descricao} ${classVariante}`}>
                    {descricao}
                </span>
                <span
                    className={`${styles.valor} ${classVariante}`}
                >{formatarMoeda(valor)}</span>
            </div>
        </div>
    );
}
