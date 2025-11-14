export abstract class Produto {
    
    private _nomeProduto: string
    private _tipoProduto: string
    private _idProduto: number
    private _preco: number
    private _marca: string

    constructor(nomeProduto: string, tipoProduto: string, idProduto:number, preco: number, marca: string){
        this._nomeProduto = nomeProduto
        this._tipoProduto = tipoProduto
        this._idProduto = idProduto
        this._preco = preco
        this._marca = marca
    }

    public get getNomeProduto(): string {
        return this._nomeProduto
    }

    public set setNomeProduto(nomeProduto:string){
        this._nomeProduto = nomeProduto
    }

    public get getTipoProduto(): string {
        return this._tipoProduto
    }

    public set setTipoProduto(tipoProduto:string) {
        this._tipoProduto = tipoProduto
    }

    public get getIdProduto(): number {
        return this._idProduto
    }

    public set setIdProduto(idProduto: number) {
        this._idProduto = idProduto
    }

    public get getPreco(): number {
        return this._preco
    }

    public set setPreco (preco:number) {
        this._preco = preco
    }


    public get getMarca(): string {
        return this._marca
    }

    public set setMarca(marca:string) {
        this._marca = marca
    }

    public abstract visualizar(): void;
}