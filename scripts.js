// Seleciona o botão de upload (provavelmente um botão estilizado)
const uploadBtn = document.getElementById("upload-btn");

// Seleciona o input do tipo "file" (oculto), responsável por receber a imagem
const inputUpload = document.getElementById("image-upload");

// Quando o botão de upload for clicado...
uploadBtn.addEventListener("click", () => {
    // ...simula o clique no input de upload real (para abrir o seletor de arquivos)
    inputUpload.click();
});


// Função que lê o conteúdo de um arquivo (como uma imagem) usando FileReader
function lerConteudoDoArquivo(arquivo) {
    return new Promise((resolve, reject) => {
        const leitor = new FileReader(); // Cria um leitor de arquivos

        // Quando o leitor terminar de ler o arquivo com sucesso...
        leitor.onload = () => {
            // Retorna um objeto com a URL da imagem e o nome do arquivo
            resolve({ url: leitor.result, nome: arquivo.name });
        };

        // Caso aconteça algum erro na leitura do arquivo...
        leitor.onerror = () => {
            // Rejeita a promessa e mostra o nome do arquivo com problema
            reject(`Erro na leitura do arquivo ${arquivo.name}`);
        };

        // Inicia a leitura do arquivo em formato Base64 (para exibir a imagem no navegador)
        leitor.readAsDataURL(arquivo);
    });
}


// Seleciona o elemento que exibirá a imagem principal do projeto
const imagemPrincipal = document.querySelector(".main-imagem");

// Seleciona o elemento que exibirá o nome da imagem
const nomeDaImagem = document.querySelector(".container-imagem-nome p");

// Quando o usuário selecionar uma nova imagem...
inputUpload.addEventListener("change", async (evento) => {
    // Pega o primeiro arquivo selecionado
    const arquivo = evento.target.files[0];

    // Verifica se realmente há um arquivo
    if (arquivo) {
        try {
            // Lê o conteúdo do arquivo usando a função anterior
            const conteudoDoArquivo = await lerConteudoDoArquivo(arquivo);

            // Atualiza a imagem principal na tela com a nova imagem escolhida
            imagemPrincipal.src = conteudoDoArquivo.url;

            // Mostra o nome do arquivo abaixo da imagem
            nomeDaImagem.textContent = conteudoDoArquivo.nome;
        } catch (erro) {
            // Caso ocorra algum erro, mostra no console
            console.error("Erro na leitura do arquivo");
        }
    }
});


// Seleciona o input onde o usuário digita as tags
const inputTags = document.getElementById("input-tags");

// Seleciona o elemento onde as tags serão exibidas (geralmente uma <ul> ou <div>)
const listaTags = document.getElementById("lista-tags");


// Adiciona um evento de clique na lista de tags
listaTags.addEventListener("click", (evento) => {
    // Se o clique for em um elemento com a classe "remove-tag" (ícone de fechar)...
    if (evento.target.classList.contains("remove-tag")) {
        // Pega o elemento pai da tag (o <li> inteiro)
        const tagQueQueremosRemover = evento.target.parentElement;

        // Remove essa tag da lista
        listaTags.removeChild(tagQueQueremosRemover);
    }
});


// Define as tags que são válidas no sistema
const tagsDisponiveis = [
    "Front-end",
    "Programação",
    "Data Science",
    "Full-stack",
    "HTML",
    "CSS",
    "JavaScript"
];

// Simula a verificação se uma tag existe no banco de dados ou sistema
async function verificaTagsDisponiveis(tagTexto) {
    return new Promise((resolve) => {
        // Simula um tempo de espera de 1 segundo (como se estivesse consultando um servidor)
        setTimeout(() => {
            // Retorna true se a tag estiver na lista de tags disponíveis
            resolve(tagsDisponiveis.includes(tagTexto));
        }, 1000);
    });
}


// Adiciona um evento de tecla no campo de tags
inputTags.addEventListener("keypress", async (evento) => {
    // Se a tecla pressionada for "Enter"...
    if (evento.key === "Enter") {
        // Impede que o formulário seja enviado
        evento.preventDefault();

        // Pega o texto digitado, removendo espaços extras
        const tagTexto = inputTags.value.trim();

        // Se o campo não estiver vazio...
        if (tagTexto !== "") {
            try {
                // Verifica se a tag digitada existe na lista de tags disponíveis
                const tagExiste = await verificaTagsDisponiveis(tagTexto);

                if (tagExiste) {
                    // Cria um novo elemento <li> para exibir a tag na tela
                    const tagNova = document.createElement("li");

                    // Define o HTML interno da tag (texto + botão de remover)
                    tagNova.innerHTML = `<p>${tagTexto}</p> <img src="./img/close-black.svg" class="remove-tag">`;

                    // Adiciona a nova tag à lista de tags exibidas
                    listaTags.appendChild(tagNova);

                    // Limpa o campo de entrada
                    inputTags.value = "";
                } else {
                    // Se a tag não for válida, mostra um alerta
                    alert("Tag não foi encontrada.");
                }
            } catch (error) {
                // Caso ocorra algum erro na verificação, mostra mensagens de erro
                console.error("Erro ao verificar a existência da tag");
                alert("Erro ao verificar a existência da tag. Verifique o console.");
            }
        }
    }
});


// Seleciona o botão "Publicar"
const botaoPublicar = document.querySelector(".botao-publicar");

// Função que simula a publicação de um projeto
async function publicarProjeto(nomeDoProjeto, descricaoProjeto, tagsProjeto) {
    return new Promise((resolve, reject) => {
        // Simula um tempo de espera de 2 segundos
        setTimeout(() => {
            // Gera um resultado aleatório (50% de chance de sucesso)
            const deuCerto = Math.random() > 0.5;

            if (deuCerto) {
                // Resolve a promessa com uma mensagem de sucesso
                resolve("Projeto publicado com sucesso.");
            } else {
                // Rejeita a promessa com uma mensagem de erro
                reject("Erro ao publicar o projeto.");
            }
        }, 2000);
    });
}


// Quando o botão "Publicar" for clicado...
botaoPublicar.addEventListener("click", async (evento) => {
    // Impede o envio automático do formulário
    evento.preventDefault();

    // Pega os valores do formulário (nome, descrição e tags)
    const nomeDoProjeto = document.getElementById("nome").value;
    const descricaoDoProjeto = document.getElementById("descricao").value;

    // Cria um array com o texto de todas as tags adicionadas
    const tagsProjeto = Array.from(listaTags.querySelectorAll("p")).map((tag) => tag.textContent);

    try {
        // Tenta "publicar" o projeto (simulação)
        const resultado = await publicarProjeto(nomeDoProjeto, descricaoDoProjeto, tagsProjeto);

        // Mostra a mensagem de sucesso no console e um alerta
        console.log(resultado);
        alert("Deu tudo certo!");
    } catch (error) {
        // Caso ocorra erro, mostra mensagem de erro
        console.log("Deu errado: ", error);
        alert("Deu tudo errado!");
    }
});


// Seleciona o botão "Descartar"
const botaoDescartar = document.querySelector(".botao-descartar");

// Quando o botão "Descartar" for clicado...
botaoDescartar.addEventListener("click", (evento) => {
    // Impede o envio do formulário
    evento.preventDefault();

    // Seleciona o formulário e reseta todos os campos
    const formulario = document.querySelector("form");
    formulario.reset();

    // Restaura a imagem principal para o padrão inicial
    imagemPrincipal.src = "./img/imagem1.png";

    // Restaura o nome da imagem padrão
    nomeDaImagem.textContent = "image_projeto.png";

    // Remove todas as tags adicionadas
    listaTags.innerHTML = "";
});
