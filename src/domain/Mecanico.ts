export class Mecanico {
    id:string
    nome: string;
    private _comissao: number;

    constructor(nome: string, comissao: number, id: string = crypto.randomUUID()) {
        this.id = id
        this.nome = nome;
       this.validarComissao(comissao)  
       this._comissao= comissao
    }

    private validarComissao(valor: number): void {
        if (valor < 0) {
            throw new Error("O valor da comissão não pode ser negativo.");
        } else if (valor > 100) {
            throw new Error("O valor da comissão não pode ser maior que 100.");
        }
    }

     get comissao(): number {
  return this._comissao;
}

set comissao(valor: number) {
  this.validarComissao(valor)
  this._comissao = valor
}
}
