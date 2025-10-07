class Aluno {
    constructor(id, nome, turma, matricula) {
        this.id = id;
        this.nome = nome;
        this.turma = turma;
        this.matricula = matricula;
    }
}

const requisicaoGet = async () => {
    document.getElementById("carregando").innerText = "Carregando...";
    const resposta = await fetch("https://tech4me-alunos.fly.dev/alunos");
    const listaAlunos = await resposta.json();
    document.getElementById("carregando").innerText = "";
    return listaAlunos;
};

const requisicaoPost = async (aluno) => {
    await fetch("https://tech4me-alunos.fly.dev/alunos", {
        method: "POST",
        body: JSON.stringify(aluno),
        headers: { "Content-Type": "application/json" }
    });
    alert("Aluno cadastrado com sucesso!");
};

const requisicaoDelete = async (id) => {
    await fetch(`https://tech4me-alunos.fly.dev/alunos/${id}`, {
        method: "DELETE"
    });
    alert("Aluno deletado com sucesso!");
};

const criarAluno = (idNome, idTurma, idMatricula) => {
    const nome = document.getElementById(idNome).value;
    const turma = document.getElementById(idTurma).value;
    const matricula = document.getElementById(idMatricula).value;
    return new Aluno(null, nome, turma, matricula);
};

const exibirAlunos = (listaAlunos) => {
    const corpoTabela = document.getElementById("corpo-tabela");
    corpoTabela.innerHTML = "";

    listaAlunos.forEach((aluno, index) => {
        const linha = document.createElement("tr");

        const tdId = document.createElement("td");
        tdId.innerText = aluno.id;

        const tdNome = document.createElement("td");
        tdNome.innerText = aluno.nome;

        const tdTurma = document.createElement("td");
        tdTurma.innerText = aluno.turma;

        const tdMatricula = document.createElement("td");
        tdMatricula.innerText = aluno.matricula;

        const tdAcoes = document.createElement("td");
        const botaoDeletar = document.createElement("button");
        botaoDeletar.innerText = "Deletar";
        botaoDeletar.addEventListener("click", async () => {
            await requisicaoDelete(aluno.id);
            listaAlunos.splice(index, 1); 
            exibirAlunos(listaAlunos); 
        });
        tdAcoes.appendChild(botaoDeletar);

        linha.appendChild(tdId);
        linha.appendChild(tdNome);
        linha.appendChild(tdTurma);
        linha.appendChild(tdMatricula);
        linha.appendChild(tdAcoes);

        corpoTabela.appendChild(linha);
    });
};

document.getElementById("cadastro-alunos").addEventListener("submit", async (evento) => {
    evento.preventDefault();
    const aluno = criarAluno("nome", "turma", "matricula");
    await requisicaoPost(aluno);
});

document.getElementById("exibir-alunos").addEventListener("click", async () => {
    const lista = await requisicaoGet();
    exibirAlunos(lista);
});

document.getElementById("btn-buscar-nome").addEventListener("click", async () => {
    const nomeBuscado = document.getElementById("buscar-nome").value.toLowerCase();
    const lista = await requisicaoGet();
    const filtrados = lista.filter(a => a.nome.toLowerCase().includes(nomeBuscado));
    exibirAlunos(filtrados);
});

document.getElementById("btn-buscar-turma").addEventListener("click", async (evento) => {
    // evita submissão caso esteja dentro de form
    if (evento && evento.preventDefault) evento.preventDefault();

    const turmaBuscada = document.getElementById("buscar-turma").value.trim().toLowerCase();

    const lista = await requisicaoGet();
    const filtrados = lista.filter(a => {
        const turma = (a.turma || "").toString().trim().toLowerCase();
        return turma.includes(turmaBuscada);
    });

    if (filtrados.length === 0) {
        alert("Nenhum aluno encontrado para a turma: " + turmaBuscada);
    }

    exibirAlunos(filtrados);
});