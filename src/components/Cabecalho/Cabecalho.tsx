import Link from 'next/link'
import styles from './Cabecalho.module.css'
import { ArrowLeft } from 'lucide-react';
interface CabecalhoProps {
    titulo: string;
    descricao: string;
    href?: string;
    label?: string;
    children?: React.ReactNode;
}

export function Cabecalho({ titulo, descricao, href, label, children }: CabecalhoProps) {
    return (
        <header className={styles.container}>
            <div className={styles.areaInfoCabecalho}>
                {href && label && <Link href={href} className={styles.linkVoltar}><ArrowLeft size={18} /> {label}</Link>}
                <div className={styles.tituloDescricao}>
                    <h1 className={styles.titulo}>{titulo}</h1>
                    <span className={styles.descricao}>{descricao}</span>
                </div>
            </div>
            {children}
        </header>
    );
}

