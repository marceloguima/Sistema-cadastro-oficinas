import { Tecnico } from "./Tecnico";

export class FechamentoMensal {
    id: string;
    private _tecnico: Tecnico;
    private _mes: number;
    private _ano: number;
    private _totalServicos: number;
    private _totalComissao: number;

    constructor(
        tecnico: Tecnico,
        mes: number,
        ano: number,
        totalServicos: number,
        totalComissao: number,
        id: string = crypto.randomUUID(),
    ) {
        this.id = id;
        this._tecnico = tecnico;
        this.validarMes(mes);
        this._mes = mes;
        this.validarAno(ano);
        this._ano = ano;
        this.validarTotalServicos(totalServicos);
        this._totalServicos = totalServicos;
        this.validarTotalComissao(totalComissao);
        this._totalComissao = totalComissao;
    }

    private validarMes(valor: number): void {
        if (valor > 12 || valor < 1) {
            throw new Error("O valor do mês precisa estar entre um e doze.");
        }
    }

    private validarAno(valor: number): void {
        if (valor < 0) {
            throw new Error("O valor do ano não pode ser negativo.");
        }
    }

    private validarTotalServicos(valor: number): void {
        if (valor < 0) {
            throw new Error("O valor dos serviços não pode ser negativo.");
        }
    }

    private validarTotalComissao(valor: number): void {
        if (valor < 0) {
            throw new Error("O valor da comissão não pode ser negativo.");
        }
    }

    get tecnico(): Tecnico {
        return this._tecnico;
    }

    get mes(): number {
        return this._mes;
    }

    get ano(): number {
        return this._ano;
    }

    get totalServicos(): number {
        return this._totalServicos;
    }

    get totalComissao(): number {
        return this._totalComissao;
    }
}
