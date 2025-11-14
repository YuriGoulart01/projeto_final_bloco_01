import { Produto } from "./Produto";

export class Brinquedo extends Produto {
    
    private _faixaEtaria: number;

    constructor(nomeProduto: string, tipoProduto: number, idProduto:number, preco: number, marca: string, faixaEtaria: number){
        super(nomeProduto,tipoProduto,idProduto,preco,marca);
        this._faixaEtaria = faixaEtaria
    }

    public get getFaixaEtaria(): number{
        return this._faixaEtaria
    }

    public set setFaixaEtaria(faixaEtaria: number){
        this._faixaEtaria = faixaEtaria
    }

     public visualizar(): void {
        console.log(`\nO(A) ${this.getNomeProduto}, da marca ${this.getMarca}, e faixa etaria ${this._faixaEtaria} anos e custa (R$) ${this.getPreco}`)
    }
}