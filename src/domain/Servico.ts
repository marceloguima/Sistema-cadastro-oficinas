import { Tecnico } from "./Tecnico";

export class Servico {
    id: string;
    tecnico: Tecnico;
    private _tipoServico: string;
    private _preco: number;

    /**
     * Comissão (%) do técnico registrada no momento da criação do serviço.
     * Imutável: garante que promoções ou ajustes futuros na comissão do técnico
     * não alterem retroativamente o cálculo de serviços já registrados.
     */
    private _comissaoAplicada: number;

    /**
     * @param tecnico          Técnico responsável pelo serviço.
     * @param tipoServico      Descrição do tipo de serviço realizado.
     * @param preco            Valor cobrado pelo serviço (deve ser > 0).
     * @param comissaoAplicada Percentual de comissão a aplicar; se omitido, captura
     *                         `tecnico.comissao` no instante da criação.
     * @param id               UUID do serviço; gerado automaticamente se omitido.
     */
    constructor(
        tecnico: Tecnico,
        tipoServico: string,
        preco: number,
        comissaoAplicada?: number,
        id: string = crypto.randomUUID(),
    ) {
        this.id = id;
        this.tecnico = tecnico;
        this.validarTexto(tipoServico, "tipo de serviço");
        this._tipoServico = tipoServico;
        this.validarPreco(preco);
        this._preco = preco;

        // Snapshot da comissão no momento do registro: se não for passada
        // explicitamente, usa tecnico.comissao como valor padrão.
        this._comissaoAplicada = comissaoAplicada ?? tecnico.comissao;
    }

    private validarTexto(valor: string, nomeCampo: string): void {
        if (!valor.trim()) {
            throw new Error(`O campo ${nomeCampo} é obrigatório.`);
        }
    }

    private validarPreco(valor: number): void {
        if (valor <= 0) {
            throw new Error("O preço precisa ser maior que zero.");
        }
    }

    get tipoServico(): string {
        return this._tipoServico;
    }

    set tipoServico(valor: string) {
        this.validarTexto(valor, "tipo de serviço");
        this._tipoServico = valor;
    }

    get preco(): number {
        return this._preco;
    }

    set preco(valor: number) {
        this.validarPreco(valor);
        this._preco = valor;
    }

    /** Comissão (%) aplicada a este serviço. Somente leitura após a criação. */
    get comissaoAplicada(): number {
        return this._comissaoAplicada;
    }
}
