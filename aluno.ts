class Aluno {
    nome: string;
    idade: number;
    curso: string;

    constructor(nome: string, idade: number, curso: string) {
        this.nome = nome;
        this.idade = idade;
        this.curso = curso;
    }

    apresentar(): string {
        return `Olá, meu nome é ${this.nome} e estou matriculado no curso de ${this.curso}.`;
    }
}

// Exemplo de uso
const aluno1 = new Aluno("João", 17, "Programação");
console.log(aluno1.apresentar());