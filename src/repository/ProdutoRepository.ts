import { Produto } from "../model/Produto";

export interface ProdutoRepository {

    listarTodosProdutos():void;
    cadastrar(produto: Produto):void;
    atualizar(produto:Produto):void;
    deletar(numero:number):void;
}