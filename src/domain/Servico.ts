import { Mecanico } from "./Mecanico";

export class Servico {
    id: string
    mecanico: Mecanico;
    tipoServico: string;
    private _preco: number;
    data: Date;

    constructor( mecanico: Mecanico, tipoServico: string, preco: number, data: Date, id: string = crypto.randomUUID()){
        this.id = id
        this.mecanico = mecanico
        this.tipoServico = tipoServico
        this.validarPreco(preco) 
        this._preco = preco
        this.data = data
 
    }

    private validarPreco(valor: number): void {
        if (valor <= 0) {
            throw new Error("O preço precisa ser maior que zero.");
        } 
    }

    get preco(): number{
       return this._preco
    }
    set preco(valor: number){
      this.validarPreco(valor)
      this._preco = valor
    }


}