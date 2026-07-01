// ===============================
// ESTOQUE DOS PRODUTOS
// ===============================

let estoque = {
    acai: 120,
    morango: 25,
    banana: 80,
    oreo: 35,
    granola: 18,
    leitepo: 20,
    condensado: 40,
    nutella: 22,
    pacoca: 250
};

// ===============================
// ATUALIZA A TABELA
// ===============================

function atualizarEstoque() {

    document.getElementById("acai").innerHTML = estoque.acai + " Litros";
    document.getElementById("morango").innerHTML = estoque.morango + " Kg";
    document.getElementById("banana").innerHTML = estoque.banana + " Unidades";
    document.getElementById("oreo").innerHTML = estoque.oreo + " Pacotes";
    document.getElementById("granola").innerHTML = estoque.granola + " Kg";
    document.getElementById("leitepo").innerHTML = estoque.leitepo + " Kg";
    document.getElementById("condensado").innerHTML = estoque.condensado + " Latas";
    document.getElementById("nutella").innerHTML = estoque.nutella + " Potes";
    document.getElementById("pacoca").innerHTML = estoque.pacoca + " Unidades";

}

// ===============================
// RETIRAR PRODUTO
// ===============================

function retirarProduto(produto, quantidade){

    if(estoque[produto] >= quantidade){

        estoque[produto] -= quantidade;

        atualizarEstoque();

        verificarEstoque();

    }else{

        alert("Estoque insuficiente!");

    }

}

// ===============================
// ADICIONAR PRODUTO
// ===============================

function adicionarProduto(produto, quantidade){

    estoque[produto] += quantidade;

    atualizarEstoque();

}

// ===============================
// VERIFICAR ESTOQUE BAIXO
// ===============================

function verificarEstoque(){

    for(let item in estoque){

        if(estoque[item] <= 10){

            alert("⚠ Atenção! O estoque de " + item + " está baixo.");

        }

    }

}

// ===============================
// BOTÃO COMPRAR
// ===============================

let botoes = document.querySelectorAll(".produto button");

botoes.forEach(function(botao){

    botao.addEventListener("click", function(){

        let pagamento = prompt(
`Escolha a forma de pagamento:

1 - PIX
2 - Cartão de Crédito
3 - Cartão de Débito
4 - Dinheiro`
);

        if(pagamento == "1"){

            alert("✅ Pedido realizado!\nPagamento via PIX.");

        }

        else if(pagamento == "2"){

            alert("✅ Pedido realizado!\nPagamento no Cartão de Crédito.");

        }

        else if(pagamento == "3"){

            alert("✅ Pedido realizado!\nPagamento no Cartão de Débito.");

        }

        else if(pagamento == "4"){

            alert("✅ Pedido realizado!\nPagamento em Dinheiro.");

        }

        else{

            alert("Forma de pagamento inválida.");

            return;

        }

        // Diminui o estoque automaticamente

        retirarProduto("acai",1);
        retirarProduto("banana",1);
        retirarProduto("morango",1);
        retirarProduto("oreo",1);

    });

});

// ===============================
// ANIMAÇÃO NO BOTÃO
// ===============================

const botaoPedido = document.querySelector(".banner button");

botaoPedido.addEventListener("click", function(){

    window.scrollTo({

        top:700,

        behavior:"smooth"

    });

});

// ===============================
// CARREGA A TABELA
// ===============================

atualizarEstoque();

verificarEstoque();