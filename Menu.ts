import readline = require("readline-sync")
import { ProdutoController } from "./src/controller/ProdutoController";
import { colors } from "./src/util/Colors";
import { Roupa } from "./src/model/Roupa";
import { Eletrodomestico } from "./src/model/Eletrodomestico";
import { Brinquedo } from "./src/model/Brinquedo";

let produtosController: ProdutoController = new ProdutoController();
let opcao: number, nome: string, tipoProduto: number, idProduto: number, preco: number, marca: string;

while (true) {
    console.log(colors.bg.deepgreen, colors.fg.white)
    console.log("\n*****************************************************");
    console.log("\n                    Mercado Impedido                 ");
    console.log("\n*****************************************************");
    console.log("\n1 - Cadastrar novo produto;")
    console.log("\n2 - Listar todos produtos cadastrados")
    console.log("\n3 - Buscar por ID")
    console.log("\n4 - Atualizar")
    console.log("\n5 - Excluir/Deletar")
    console.log("\n6 - Sair")
    console.log("\n*****************************************************");

    opcao = readline.questionInt("\nDigite a opcao desejada: ");

    if (opcao === 6) {
        console.log("\nAgradecemos a preferencia, volte sempre!!");
        break;
    }

    switch (opcao) {
        case 1:
            nome = readline.question("Nome do produto: ");
            preco = readline.questionFloat("Preco: ");
            if (preco <= 0) {
                console.log("Preço inválido.");
                break;
            }
            console.log("Tipo de produto: \n1-Eletrodomésticos \n2-Brinquedos \n3-Roupas");
            tipoProduto = readline.questionInt("Escolha: ");
            console.log("Qual a marca do produto? ")
            marca = readline.question("")
            idProduto = produtosController.gerarNumero();
            switch (tipoProduto) {
                case 1: {
                    let voltagem = readline.questionInt("Digite a voltagem do eletrodomestico: ");
                    let produto = new Eletrodomestico(nome, tipoProduto, idProduto, preco, marca, voltagem);
                    produtosController.cadastrar(produto);
                    break;
                }
                case 2: {
                    let faixaEtaria = readline.questionInt("Digite a faixa etaria do brinquedo: ");
                    let produto = new Brinquedo(nome, tipoProduto, idProduto, preco, marca, faixaEtaria);
                    produtosController.cadastrar(produto);
                    break;
                }
                case 3: {
                    let tamanho = readline.question("Digite o tamanho da roupa: ");
                    let produto = new Roupa(nome, tipoProduto, idProduto, preco, marca, tamanho);
                    produtosController.cadastrar(produto);
                    break;
                }
                default:
                    console.log("Tipo de produto inválido.");
                    break;
            }   break;

        case 2:
            console.log("\nTodos produtos cadastrados em sistema: ");
            produtosController.listarTodosProdutos();
            break;

        case 3:
            idProduto = readline.questionInt("Digite o ID do produto: ");

            let procurarProduto = produtosController.buscarNoArray(idProduto);

            if (procurarProduto) {
                procurarProduto.visualizar();
            } else {
                console.log(`\nProduto com ID ${idProduto} não encontrado.`);
            }
            break;

        case 4:
            idProduto = readline.questionInt("Digite o ID do produto a atualizar: ");

            let produto = produtosController.buscarNoArray(idProduto);

            if (!produto) {
                console.log(`\nProduto com ID ${idProduto} não encontrado.`);
                break;
            }

            console.log("\nProduto encontrado:");
            produto.visualizar();

            console.log("\nDigite os novos dados:");
            nome = readline.question("Novo nome: ");
            preco = readline.questionFloat("Novo preco: ");
            marca = readline.question("Nova marca: ");

            if (produto.getTipoProduto === 1) {
                let voltagem = readline.questionInt("Nova voltagem: ");
                let atualizado = new Eletrodomestico(nome, 1, idProduto, preco, marca, voltagem);
                produtosController.atualizar(atualizado);

            } else if (produto.getTipoProduto === 2) {
                let faixaEtaria = readline.questionInt("Nova faixa etaria: ");
                let atualizado = new Brinquedo(nome, 2, idProduto, preco, marca, faixaEtaria);
                produtosController.atualizar(atualizado);

            } else if (produto.getTipoProduto === 3) {
                let tamanho = readline.question("Novo tamanho: ");
                let atualizado = new Roupa(nome, 3, idProduto, preco, marca, tamanho);
                produtosController.atualizar(atualizado);
            }
            break;

        case 5:
            idProduto = readline.questionInt("Digite o ID do produto a excluir: ");
            try {
                produtosController.deletar(idProduto);
            } catch (erro: any) {
                console.log(erro.message);
            }
            break;
    }
}