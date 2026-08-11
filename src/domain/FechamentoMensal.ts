import { Mecanico } from "./Mecanico";

export class FechamentoMensal {
    id: string;
    private _mecanico: Mecanico;
    private _mes: number;
    private _ano: number;
    private _totalServicos: number;
    private _totalComissao: number;

    constructor(
        mecanico: Mecanico,
        mes: number,
        ano: number,
        totalServicos: number,
        totalComissao: number,
        id: string = crypto.randomUUID(),
    ) {
        this.id = id;
        this._mecanico = mecanico;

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
            throw new Error(
                "O valor do mes precisa ser maior que zero e menor que treze.",
            );
        }
    }
    private validarAno(valor: number): void {
        if (valor < 0) {
            throw new Error("O valor do ano não pode ser negativo.");
        }
    }

    private validarTotalServicos(valor: number): void {
        if (valor < 0) {
            throw new Error("O valor do serviço não pode ser negativo.");
        }
    }

    private validarTotalComissao(valor: number): void {
        if (valor < 0 || valor > 100) {
            throw new Error(
                "O valor da comissão não pode ser negativo e nem maior que 100.",
            );
        }
    }

    get mecanico(): Mecanico {
        return this._mecanico;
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
