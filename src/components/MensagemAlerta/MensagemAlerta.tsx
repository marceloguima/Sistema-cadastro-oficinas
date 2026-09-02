import styles from "./MensagemAlerta.module.css";

interface MensagemAlertaProps {
    mensagem: string;
}

export function MensagemAlerta({ mensagem }: MensagemAlertaProps) {
    return (
        <div className={styles.container}>
            <p className={styles.mensagem}>{mensagem}</p>
        </div>
    );
}