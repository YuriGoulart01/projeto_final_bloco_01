import { Produto } from "../model/Produto";
import { ProdutoRepository } from "../repository/ProdutoRepository";
import { ProdutoNaoEncontradoException } from "../Exception/ProdutoNaoEncontradoException";

export class ProdutoController implements ProdutoRepository{
    
    private _listaProdutos: Array<Produto> = new Array<Produto>()
    numero:number = 0

    listarTodosProdutos(): void {
        if (this._listaProdutos.length === 0){
            console.log("\nA lista de produtos está vazia.");
            return;
        }

        for (let produto of this._listaProdutos){
            produto.visualizar()
        }
    }

    cadastrar(produto: Produto): void {
        this._listaProdutos.push(produto)
        console.log(`\nO produto ${produto.getNomeProduto} cadastrado com sucesso.`)
    }

    atualizar(produto: Produto): void {
        let indice = this._listaProdutos.findIndex(p => p.getIdProduto === produto.getIdProduto);
        if (indice === -1){
            throw new ProdutoNaoEncontradoException(produto.getIdProduto)
        }

        this._listaProdutos[indice] = produto;
        console.log(`\nO produto ${produto.getNomeProduto} foi atualizado com sucesso.`);
    }

    deletar(numero: number): void {
        let indice = this._listaProdutos.findIndex(p => p.getIdProduto === numero);

        if (indice === -1) {
            throw new ProdutoNaoEncontradoException(numero);
        }
        this._listaProdutos.splice(indice, 1);
        console.log(`\nProduto ID ${numero} deletado com sucesso.`);
    }

    public gerarNumero():number{
        return ++this.numero;
    }

    public buscarNoArray(numero:number): Produto | null {
        for (let produto of this._listaProdutos){
            if(produto.getIdProduto === numero){
                return produto
            }
        }
        return null
    }
}