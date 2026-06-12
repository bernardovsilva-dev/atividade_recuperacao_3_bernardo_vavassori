// Seleção dos elementos da página
const campoNome = document.getElementById("nome");
const campoTelefone = document.getElementById("telefone");
const botaoAdicionar = document.getElementById("btnAdicionar");
const listaContatos = document.getElementById("listaContatos");
const mensagemErro = document.getElementById("mensagemErro");

// Evento de clique do botão
botaoAdicionar.addEventListener("click", function () {

    // Captura dos valores digitados
    const nome = campoNome.value.trim();
    const telefone = campoTelefone.value.trim();

    // Limpa mensagens anteriores
    mensagemErro.textContent = "";

    // Validação dos campos
    if (nome === "" || telefone === "") {
        mensagemErro.textContent =
            "Preencha todos os campos antes de adicionar um contato.";
        return;
    }

    // Criação dinâmica do item da lista
    const novoContato = document.createElement("li");

    // Conteúdo do item
    novoContato.textContent = `Nome: ${nome} | Telefone: ${telefone}`;

    // Adiciona o item à lista
    listaContatos.appendChild(novoContato);

    // Limpa os campos após o cadastro
    campoNome.value = "";
    campoTelefone.value = "";
});