# 🎨 Front-end: A Evolução da Lista de Nomes

Este projeto foi criado para mostrar como uma aplicação web cresce e ganha "superpoderes" quando saímos do ambiente puramente local para uma integração com servidores reais.

## 🚀 O que você vai aprender?

Este projeto está dividido em duas etapas fundamentais:

### 1. Etapa Local (`script.js`)
É o ponto de partida. Aqui aprendemos:
- **Manipulação de DOM**: Como pegar elementos do HTML e alterar o que aparece na tela.
- **Arrays**: Como guardar uma lista de nomes em uma variável.
- **Eventos**: Como fazer algo acontecer quando o usuário clica em um botão ou aperta "Enter".
- **Limitação**: Se você der F5 na página, os dados somem porque eles existem apenas na memória temporária do navegador.

### 2. Etapa com API (`script-api.js`)
É o nível profissional. Aqui aprendemos:
- **Comunicação Assíncrona**: O uso de `async` e `await` para esperar o servidor responder.
- **Fetch API**: Como enviar e receber dados de um servidor externo.
- **Persistência**: Agora os nomes são salvos no Back-end. Mesmo que você feche o navegador, os dados estarão lá quando voltar!

## 📁 Arquivos do Projeto

- `index.html`: A estrutura da página, dividida em dois cards para comparação.
- `style.css`: O visual que organiza a visualização lado a lado.
- `script.js`: A lógica simples e local (Etapa 1).
- `script-api.js`: A lógica conectada ao servidor (Etapa 2).

## 💡 Dica para o Aluno
Abra o console do navegador (F12) e vá na aba **Network (Rede)**. Quando você clicar no botão "Adicionar na API", você verá a "conversa" acontecendo entre o seu navegador e o servidor!

## 🛠️ Como Clonar e Rodar

1.  **Clone o repositório**:
    ```bash
    git clone https://github.com/Cosamores/aula-frontend-1.git
    ```
2.  **Acesse a pasta**:
    ```bash
    cd aula-frontend-1
    ```
3.  **Abra o projeto**:
    - Basta abrir o arquivo `index.html` no seu navegador.
    - **Dica**: Use a extensão "Live Server" no VS Code para uma melhor experiência.

> **Importante**: Para a "Etapa 2" funcionar, você precisa estar com o [Servidor Back-end](https://github.com/Cosamores/aula-backend-1.git) rodando na sua máquina!

---
*Bons estudos!*
