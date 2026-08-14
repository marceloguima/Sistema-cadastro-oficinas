import { Mecanico } from "./Mecanico";

export class Servico {
    id: string;
    mecanico: Mecanico;
    private _tipoServico: string;
    private _veiculo: string;
    placa?: string;

    private _preco: number;
    data: Date;

    constructor(
        mecanico: Mecanico,
        tipoServico: string,
        veiculo: string,
        preco: number,
        data: Date,
        placa?: string,
        id: string = crypto.randomUUID(),
    ) {
        this.id = id;
        this.mecanico = mecanico;
        this.validarTexto(tipoServico, "tipo de serviço");
        this._tipoServico = tipoServico;
        this.validarTexto(veiculo, "veículo");
        this._veiculo = veiculo;
        this.placa = placa;
        this.validarPreco(preco);
        this._preco = preco;
        this.data = data;
    }

    private validarTexto(valor: string, nomeCampo: string): void {
        if (valor.trim() === "") {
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

    get veiculo(): string {
        return this._veiculo;
    }
    set veiculo(valor: string) {
        this.validarTexto(valor, "veículo");
        this._veiculo = valor;
    }
   

    get preco(): number {
        return this._preco;
    }
    set preco(valor: number) {
        this.validarPreco(valor);
        this._preco = valor;
    }
}
