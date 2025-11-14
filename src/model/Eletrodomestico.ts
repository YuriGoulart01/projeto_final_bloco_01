import { Produto } from "./Produto";

export class Eletrodomestico extends Produto{

    private _voltagem: number;

    constructor(nomeProduto: string, tipoProduto: string, idProduto:number, preco: number, marca: string, voltagem: number){
        super(nomeProduto,tipoProduto,idProduto,preco,marca);
        this._voltagem = voltagem
    }

    public get getVoltagem(): number {
        return this._voltagem
    }

    public set setVoltagem(voltagem:number) {
        this._voltagem = voltagem
    }

    public visualizar(): void {
        console.log(`\nO seu ${this.getNomeProduto} com voltagem${this._voltagem}, da marca ${this.getMarca} e custa (R$): ${this.getPreco} `);
    }
}