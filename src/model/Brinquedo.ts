import { Produto } from "./Produto";

export class Brinquedo extends Produto {
    
    private _faixaEtaria: number;

    constructor(nomeProduto: string, tipoProduto: string, idProduto:number, preco: number, marca: string, faixaEtaria: number){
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
        console.log(`\nO seu ${this.getNomeProduto}, da marca ${this.getMarca}, e faixa etaria ${this._faixaEtaria} e custa (R$) ${this.getPreco}`)
    }
}