// URL da nossa API
const API_URL = "http://localhost:3000/api/names";

// Pegando os elementos da página (IDs específicos para a API)
const input = document.getElementById("campo_nome_api");
const addButton = document.getElementById("botao_adicionar_api");
const nameList = document.getElementById("lista_nomes_api");

// Função que busca os nomes do Back-end
async function fetchNames() {
  try {
    const response = await fetch(API_URL);
    const names = await response.json();
    renderNames(names);
  } catch (error) {
    console.error("Erro ao buscar nomes:", error);
  }
}

// Função que desenha a lista na tela
function renderNames(names) {
  nameList.innerHTML = "";

  names.forEach((name, index) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = name;

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remover";
    removeButton.className = "remove-btn";

    removeButton.addEventListener("click", () => removeName(index));

    li.appendChild(span);
    li.appendChild(removeButton);
    nameList.appendChild(li);
  });
}

// Função para adicionar um nome via API
async function addName() {
  const name = input.value.trim();

  if (name === "") {
    alert("Digite um nome antes de adicionar.");
    return;
  }

  try {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name })
    });
    
    input.value = "";
    input.focus();
    fetchNames(); // Atualiza a lista
  } catch (error) {
    console.error("Erro ao adicionar nome:", error);
  }
}

// Função para remover um nome via API
async function removeName(index) {
  try {
    await fetch(`${API_URL}/${index}`, {
      method: "DELETE"
    });
    fetchNames(); // Atualiza a lista
  } catch (error) {
    console.error("Erro ao remover nome:", error);
  }
}

// Quando clicar no botão, adiciona o nome
addButton.addEventListener("click", addName);

// Permite adicionar com Enter
input.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addName();
  }
});

// Busca inicial ao carregar a página
fetchNames();