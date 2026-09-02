import { Servico } from "./Servico";

export class OrdemServico {
    id: string;
    private _veiculo: string;
    private _cliente: string;
    private _placa: string;
    data: Date;
    private _itens: Servico[];

    constructor(
        veiculo: string,
        cliente: string,
        placa: string,
        data: Date,
        itens: Servico[],
        id: string = crypto.randomUUID(),
    ) {
        this.id = id;
        this.validarTexto(veiculo, "veículo");
        this._veiculo = veiculo;
        this.validarTexto(cliente, "cliente");
        this._cliente = cliente;
        this.validarTexto(placa, "placa");
        this._placa = placa;
        this.data = data;
        
        if (!itens || itens.length === 0) {
            throw new Error("Uma Ordem de Serviço precisa ter pelo menos um item.");
        }
        this._itens = itens;
    }

    private validarTexto(valor: string, nomeCampo: string): void {
        if (!valor.trim()) {
            throw new Error(`O campo ${nomeCampo} é obrigatório.`);
        }
    }

    get veiculo(): string {
        return this._veiculo;
    }

    set veiculo(valor: string) {
        this.validarTexto(valor, "veículo");
        this._veiculo = valor;
    }

    get cliente(): string {
        return this._cliente;
    }

    set cliente(valor: string) {
        this.validarTexto(valor, "cliente");
        this._cliente = valor;
    }

    get placa(): string {
        return this._placa;
    }

    set placa(valor: string) {
        this.validarTexto(valor, "placa");
        this._placa = valor;
    }

    get itens(): Servico[] {
        return this._itens;
    }
    
    get totalOrdem(): number {
        return this._itens.reduce((total, item) => total + item.preco, 0);
    }
}
