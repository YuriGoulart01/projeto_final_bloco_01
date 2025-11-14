import { Produto } from "./Produto";

export class Roupa extends Produto{
    
    private _tamanho: string;

    constructor(nomeProduto: string, tipoProduto: number, idProduto: number, preco: number, marca: string, tamanho: string){
        super(nomeProduto,tipoProduto,idProduto,preco,marca)
        this._tamanho = tamanho
    }

    public get getTamanho(): string{
        return this._tamanho
    }

    public set setTamanho(tamanho: string) {
        this._tamanho = tamanho
    }

    public visualizar(): void {
        console.log(`\nO(A) ${this.getNomeProduto} é do tamanho ${this._tamanho}, da marca ${this.getMarca} e custa (R$): ${this.getPreco} `);
    }
}