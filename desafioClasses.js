const readline = require('readline');

class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar() {
        let ataque = "";
        
        if (this.tipo === "mago") {
            ataque = "usou magia";
        } else if (this.tipo === "guerreiro") {
            ataque = "usou espada";
        } else if (this.tipo === "monge") {
            ataque = "usou artes marciais";
        } else if (this.tipo === "bardo") {
            ataque = "usou melodia encantadora";
        } else if (this.tipo === "arqueiro") {
            ataque = "usou arco e flecha";
        } else {
            ataque = "usou um ataque desconhecido";
        }

        console.log(`\no ${this.tipo} atacou usando ${ataque}`);
    }
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function criarHeroi() {
    console.log("=== CRIADOR DE HERÓIS ===");
    console.log("Tipos disponíveis: mago, guerreiro, monge, bardo, arqueiro\n");
    
    function perguntarNome() {
        rl.question("Digite o nome do herói: ", (nome) => {
            if (!nome.trim()) {
                console.log("Nome não pode estar vazio! Tente novamente.");
                return perguntarNome();
            }
            perguntarIdade(nome);
        });
    }
    
    function perguntarIdade(nome) {
        rl.question("Digite a idade do herói: ", (idadeInput) => {
            const idade = parseInt(idadeInput);
            
            if (isNaN(idade) || idade <= 0) {
                console.log("Idade inválida! Digite um número positivo.");
                return perguntarIdade(nome);
            }
            perguntarTipo(nome, idade);
        });
    }
    
    function perguntarTipo(nome, idade) {
        console.log("\nTipos disponíveis:");
        console.log("1 - Mago");
        console.log("2 - Guerreiro");
        console.log("3 - Monge");
        console.log("4 - Bardo");
        console.log("5 - Arqueiro");
        
        rl.question("Escolha o tipo (1-5): ", (opcao) => {
            let tipo;
            
            switch (opcao) {
                case "1":
                    tipo = "mago";
                    break;
                case "2":
                    tipo = "guerreiro";
                    break;
                case "3":
                    tipo = "monge";
                    break;
                case "4":
                    tipo = "bardo";
                    break;
                case "5":
                    tipo = "arqueiro";
                    break;
                default:
                    console.log("Opção inválida! Escolha entre 1 e 5.");
                    return perguntarTipo(nome, idade);
            }
            
            finalizarCriacao(nome, idade, tipo);
        });
    }
    
    function finalizarCriacao(nome, idade, tipo) {
        const heroi = new Heroi(nome, idade, tipo);
        
        console.log("\n" + "=".repeat(40));
        console.log("HERÓI CRIADO COM SUCESSO!");
        console.log(`Nome: ${heroi.nome}`);
        console.log(`Idade: ${heroi.idade}`);
        console.log(`Classe: ${heroi.tipo}`);
        console.log("=".repeat(40));
        
        heroi.atacar();
        rl.close();
    }

    perguntarNome();
}

criarHeroi();