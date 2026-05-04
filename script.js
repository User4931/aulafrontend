/**
 * Etapa 1: Desenvolvimento Local (Sem Integração)
 * 
 * Aqui os dados existem apenas na memória do navegador. 
 * Se você atualizar a página (F5), tudo desaparece!
 */

// Aqui vamos guardar os nomes localmente
let namesLocal = [];

// Pegando os elementos da página (IDs específicos para o Local)
const inputLocal = document.getElementById("campo_nome_local");
const addButtonLocal = document.getElementById("botao_adicionar_local");
const nameListLocal = document.getElementById("lista_nomes_local");

// Função que desenha a lista local na tela
function renderNamesLocal() {
  nameListLocal.innerHTML = "";

  namesLocal.forEach((name, index) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = name;

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remover";
    removeButton.className = "remove-btn";

    removeButton.addEventListener("click", () => {
      // Remove do array local
      namesLocal.splice(index, 1);
      renderNamesLocal();
    });

    li.appendChild(span);
    li.appendChild(removeButton);
    nameListLocal.appendChild(li);
  });
}

// Função para adicionar um nome localmente
function addNameLocal() {
  const name = inputLocal.value.trim();

  if (name === "") {
    alert("Digite um nome antes de adicionar.");
    return;
  }

  namesLocal.push(name);
  inputLocal.value = "";
  inputLocal.focus();
  renderNamesLocal();
}

// Quando clicar no botão local
addButtonLocal.addEventListener("click", addNameLocal);

// Permite adicionar com Enter no input local
inputLocal.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addNameLocal();
  }
});

// Inicializa a lista vazia
renderNamesLocal();
