const API_URL = "https://musicas-backend.vercel.app";
const botaoCadastrar = document.getElementById("botaoCadastrar");

botaoCadastrar.addEventListener("click", async () => {
  const titulo = document.getElementById("titulo").value.trim();
  const artista = document.getElementById("artista").value.trim();
  const genero = document.getElementById("genero").value.trim();
  const ano = document.getElementById("ano").value;
  const duracao = document.getElementById("duracao").value;

  if (!titulo || !artista || !genero || !ano || !duracao) {
    alert("Preencha todos os campos!");
    return;
  }

  try {
    const resposta = await fetch(`${API_URL}/musicas`, {
      method: "POST",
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
      alert("Erro ao cadastrar música.");
    }
  } catch (erro) {
    console.error("Erro ao cadastrar música:", erro);
  }
});