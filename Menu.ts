import readline = require("readline-sync")
import { colors } from "./src/util/Colors";

let opcao:number

while(true){
        console.log(colors.bg.deepgreen, colors.fg.white)
        console.log("\n*****************************************************");
        console.log("\n                    Mercado Impedido                 ");
        console.log("\n*****************************************************");
        console.log("\n1 - Criar/Cadastrar")
        console.log("\n2 - Listar/Buscar")
        console.log("\n3 - Atualizar")
        console.log("\n4 - Excluir/Deletar")
        console.log("\n5 - Sair")
        console.log("\n*****************************************************");

        opcao = readline.questionInt("\nDigite a opcao desejada: ");
        
        if (opcao === 5) {
        console.log("\nAgradecemos a preferencia, volte sempre!!");
        break;}

        switch(opcao){
            case 1:
                console.log("\nCriar/Cadastrar");
                break;
            case 2:
                console.log("\nListar/Buscar");
                break;
            case 3:
                console.log("\nAtualizar");
                break;
            case 4:
                console.log("\nExcluir/Deletar");
                break;

        }
    }