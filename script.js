const input = document.getElementById("tarefaInput");
const lista = document.getElementById("listaTarefas");

// carregar tarefas salvas
window.onload = function () {
    const tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
    tarefas.forEach(tarefa => criarTarefa(tarefa.texto, tarefa.concluida));
};

function adicionarTarefa() {
    const texto = input.value;

    if (texto === "") {
        alert("Digite uma tarefa!");
        return;
    }

    criarTarefa(texto, false);
    salvarTarefas();
    input.value = "";
}

function criarTarefa(texto, concluida) {
    const li = document.createElement("li");
    li.textContent = texto;

    if (concluida) {
        li.classList.add("concluida");
    }

    li.onclick = function () {
        li.classList.toggle("concluida");
        salvarTarefas();
    };

    const btnRemover = document.createElement("button");
    btnRemover.textContent = "X";

    btnRemover.onclick = function (e) {
        e.stopPropagation();
        lista.removeChild(li);
        salvarTarefas();
    };

    li.appendChild(btnRemover);
    lista.appendChild(li);
}

function salvarTarefas() {
    const tarefas = [];

    document.querySelectorAll("li").forEach(li => {
        tarefas.push({
            texto: li.firstChild.textContent,
            concluida: li.classList.contains("concluida")
        });
    });

    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

document.getElementById("btnAdicionar").addEventListener("click", adicionarTarefa);

input.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        adicionarTarefa();
    }
});