// Dados prontos — não precisa mudar.
const cursos = [
  { nome: "HTML", area: "Estrutura" },
  { nome: "CSS", area: "Estilo" },
  { nome: "JavaScript", area: "Comportamento" },
];

const lista = document.querySelector("#lista");
const busca = document.querySelector("#busca");

function render(texto = "") {

    lista.innerHTML = ""

    const filtrados = cursos.filter(curso => curso.nome.toLowerCase().includes(texto.toLowerCase()));
    if (filtrados.length === 0) {
        const filtroVazio = document.createElement("li")
        filtroVazio.textContent = "Nada encontrado."
        lista.appendChild(filtroVazio)
    } else {
        const correspondente = filtrados.map((curso) => {
            const li = document.createElement("li")
            li.textContent = curso.nome;
            return li
        })
        lista.append(...correspondente);
    }

}

render()

busca.addEventListener("input", () => {
    render(busca.value);
});