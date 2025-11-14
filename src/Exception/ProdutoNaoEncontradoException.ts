export class ProdutoNaoEncontradoException extends Error {
    constructor(id: number){
        super(`Produto ID ${id} não foi encontrado.`);
        this.name = "ProdutoNaoEncontradoException";
    }
}
