export class Tecnico {
    id: string;
    nome: string;
    funcao: string;
    private _comissao: number;

    constructor(
        nome: string,
        funcao: string,
        comissao: number,
        id: string = crypto.randomUUID(),
    ) {
        this.id = id;
        this.validarTexto(nome, "nome");
        this.nome = nome;
        this.validarTexto(funcao, "função");
        this.funcao = funcao;
        this.validarComissao(comissao);
        this._comissao = comissao;
    }

    private validarTexto(valor: string, nomeCampo: string): void {
        if (!valor.trim()) {
            throw new Error(`O campo ${nomeCampo} é obrigatório.`);
        }
    }

    private validarComissao(valor: number): void {
        if (valor < 0) {
            throw new Error("O valor da comissão não pode ser negativo.");
        }

        if (valor > 100) {
            throw new Error("O valor da comissão não pode ser maior que 100.");
        }
    }

    get comissao(): number {
        return this._comissao;
    }

    set comissao(valor: number) {
        this.validarComissao(valor);
        this._comissao = valor;
    }
}
