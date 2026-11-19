const API_URL = "https://musicas-backend.vercel.app";
const listaMusicas = document.getElementById("listaMusicas");

async function carregarMusicas() {
  try {
    const resposta = await fetch(`${API_URL}/`);
    const musicas = await resposta.json();

    listaMusicas.innerHTML = "";

    musicas.forEach((musica) => {
      const card = document.createElement("article");
      card.className = "musica";

      card.innerHTML = `
        <h2>${musica.titulo}</h2>
        <p class="artista">${musica.artista}</p>
        <p class="detalhes">${musica.genero} | ${musica.ano} | ${musica.duracao} min</p>
        <div class="acoes">
          <a class="editar" href="editar.html?id=${musica.id}">Editar</a>
          <button class="apagar" onclick="apagarMusica(${musica.id})">Apagar</button>
        </div>
      `;

      listaMusicas.appendChild(card);
    });
  } catch (erro) {
    console.error("Erro ao carregar músicas:", erro);
  }
}

async function apagarMusica(id) {
  const confirmar = confirm("Tem certeza que deseja apagar esta música?");
  if (!confirmar) return;

  try {
    const resposta = await fetch(`${API_URL}/musicas/${id}`, {
      method: "DELETE"
    });

    if (resposta.ok) {
      carregarMusicas();
    } else {
      alert("Erro ao apagar a música.");
    }
  } catch (erro) {
    console.error("Erro ao apagar música:", erro);
  }
}

carregarMusicas();