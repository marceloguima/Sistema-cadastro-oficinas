import { Trash2 } from "lucide-react";
import { CampoEntrada } from "@/components/CampoEntrada/CampoEntrada";
import styles from "./ItemServicoForm.module.css";

interface ItemServicoFormProps {
    tipoServico: string;
    preco: string;
    idTecnico: string;
    tecnicosOpcoes: { value: string; label: string }[];
    erros: { tipoServico?: string | null; preco?: string | null; tecnico?: string | null };
    podeRemover: boolean;
    onChangeTipo: (valor: string) => void;
    onChangePreco: (valor: string) => void;
    onChangeTecnico: (valor: string) => void;
    onBlurTipo: () => void;
    onBlurPreco: () => void;
    onBlurTecnico: () => void;
    onRemover: () => void;
}

export function ItemServicoForm({
    tipoServico,
    preco,
    idTecnico,
    tecnicosOpcoes,
    erros,
    podeRemover,
    onChangeTipo,
    onChangePreco,
    onChangeTecnico,
    onBlurTipo,
    onBlurPreco,
    onBlurTecnico,
    onRemover,
}: ItemServicoFormProps) {
    return (
        <div className={styles.itemRow}>
            <div className={styles.camposItem}>
                <CampoEntrada
                    label="Tipo de serviço"
                    placeholder="Ex: Troca de óleo"
                    value={tipoServico}
                    obrigatorio
                    onChange={onChangeTipo}
                    onBlur={onBlurTipo}
                    erro={erros.tipoServico}
                />
                
                <CampoEntrada
                    label="Técnico"
                    placeholder="Selecione o técnico"
                    type="select"
                    value={idTecnico}
                    obrigatorio
                    onChange={onChangeTecnico}
                    onBlur={onBlurTecnico}
                    erro={erros.tecnico}
                    options={tecnicosOpcoes}
                />

                <CampoEntrada
                    label="Valor"
                    placeholder="Ex: 100"
                    type="number"
                    value={preco}
                    obrigatorio
                    onChange={onChangePreco}
                    onBlur={onBlurPreco}
                    erro={erros.preco}
                />
            </div>
            
            <button 
                type="button" 
                className={styles.botaoRemover} 
                onClick={onRemover} 
                disabled={!podeRemover}
                aria-label="Remover serviço"
                title={!podeRemover ? "A ordem deve ter pelo menos um serviço" : "Remover serviço"}
            >
                <Trash2 size={20} />
            </button>
        </div>
    );
}
