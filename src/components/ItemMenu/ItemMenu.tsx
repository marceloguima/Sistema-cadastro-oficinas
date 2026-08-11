"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// icones
import { LucideIcon } from "lucide-react";

// css
import styles from "./ItemMenu.module.css"

interface ItemMenuProps {
  icone: LucideIcon;
  texto: string;
  href: string;
}

export function ItemMenu({ icone: Icone, texto, href }: ItemMenuProps) {
  const caminhoAtual = usePathname();
  const estaAtivo = caminhoAtual === href;

  return (
    <Link href={href} className={`${styles.item} ${estaAtivo ? styles.itemAtivo : ""}`}>
      <Icone size={18} />
      <span>{texto}</span>
    </Link>
  );
}