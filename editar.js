const API_URL = "https://musicas-backend.vercel.app";
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const inputTitulo = document.getElementById("titulo");
const inputArtista = document.getElementById("artista");
const inputGenero = document.getElementById("genero");
const inputAno = document.getElementById("ano");
const inputDuracao = document.getElementById("duracao");
const botaoSalvar = document.getElementById("botaoSalvar");

async function carregarDadosMusica() {
  if (!id) {
    window.location.href = "index.html";
    return;
  }

  try {
    const resposta = await fetch(`${API_URL}/`);
    const musicas = await resposta.json();
    const musica = musicas.find((m) => String(m.id) === String(id));

    if (musica) {
      inputTitulo.value = musica.titulo;
      inputArtista.value = musica.artista;
      inputGenero.value = musica.genero;
      inputAno.value = musica.ano;
      inputDuracao.value = musica.duracao;
    } else {
      alert("Música não encontrada.");
      window.location.href = "index.html";
    }
  } catch (erro) {
    console.error("Erro ao carregar música:", erro);
  }
}

botaoSalvar.addEventListener("click", async () => {
  const titulo = inputTitulo.value.trim();
  const artista = inputArtista.value.trim();
  const genero = inputGenero.value.trim();
  const ano = inputAno.value;
  const duracao = inputDuracao.value;

  if (!titulo || !artista || !genero || !ano || !duracao) {
    alert("Preencha todos os campos!");
    return;
  }

  try {
    const resposta = await fetch(`${API_URL}/musicas/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        titulo,
        artista,
        genero,
        ano: Number(ano),
        duracao: Number(duracao)
      })
    });

    if (resposta.ok) {
      window.location.href = "index.html";
    } else {
      alert("Erro ao salvar alterações.");
    }
  } catch (erro) {
    console.error("Erro ao atualizar música:", erro);
  }
});

carregarDadosMusica();