function calcularRank(vitorias, derrotas) {
    let saldo = vitorias - derrotas;
    let nivel = "";

    if (vitorias < 10) {
        nivel = "Ferro";
    } else if (vitorias <= 20) {
        nivel = "Bronze";
    } else if (vitorias <= 50) {
        nivel = "Prata";
    } else if (vitorias <= 80) {
        nivel = "Ouro";
    } else if (vitorias <= 90) {
        nivel = "Diamante";
    } else if (vitorias <= 100) {
        nivel = "Lendário";
    } else {
        nivel = "Imortal";
    }

    return `O jogador tem saldo de ${saldo} e está no nível ${nivel}.`;
}
class Personagem {
    constructor(nome, tipo, nivel) {
        this.nome = nome;
        this.tipo = tipo; // Ex: Mago, Guerreiro, Arqueiro
        this.nivel = nivel;
    }

    exibirInfo() {
        return `Personagem: ${this.nome} | Tipo: ${this.tipo} | Nível: ${this.nivel}`;
    }
}

console.log(calcularRank(85, 20));

const p1 = new Personagem("Arthas", "Guerreiro", 35);
const p2 = new Personagem("Luna", "Arqueira", 50);

console.log(p1.exibirInfo());
console.log(p2.exibirInfo());