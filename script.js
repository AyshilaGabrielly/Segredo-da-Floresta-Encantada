// 🎵 Sons e elementos
const musica = document.getElementById("musica-fundo");
const somClick = document.getElementById("som-click");
const somFinal = document.getElementById("som-final");
const botaoSom = document.getElementById("sound-toggle");
const inventarioDiv = document.getElementById("inventory");
const inventarioLista = document.getElementById("inventory-list");
const barraProgresso = document.getElementById("progress");
const energiaTexto = document.getElementById("energy");
const dificuldadeDiv = document.getElementById("difficulty-select");

let somLigado = true;
let inventario = [];
let progresso = 0;
let energia = 100;
let dificuldade = "medio";

// 🎶 Funções de som
function tocarSomClick() {
  if (somLigado) somClick.play();
}
function tocarSomFinal() {
  if (somLigado) somFinal.play();
}
function toggleSom() {
  somLigado = !somLigado;
  musica.muted = !somLigado;
  botaoSom.textContent = somLigado ? "🔊 Música: Ligada" : "🔇 Música: Desligada";
}

// 🎒 Inventário
function toggleInventario() {
  inventarioDiv.classList.toggle("hidden");
}
function adicionarItem(item) {
  if (!inventario.includes(item)) {
    inventario.push(item);
    atualizarInventario();
  }
}
function atualizarInventario() {
  inventarioLista.innerHTML = "";
  if (inventario.length === 0) {
    inventarioLista.innerHTML = "<li>Nenhum item coletado ainda.</li>";
  } else {
    inventario.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = "✨ " + item;
      inventarioLista.appendChild(li);
    });
  }
}

// ⚔️ Jogo
function iniciarJogo(nivel) {
  dificuldade = nivel;
  dificuldadeDiv.classList.add("hidden");

  document.getElementById("scene-image").classList.remove("hidden");
  document.getElementById("story-text").classList.remove("hidden");
  document.getElementById("options").classList.remove("hidden");

  mudarCena(
    "https://upload.wikimedia.org/wikipedia/commons/a/a8/Enchanted_forest_path.jpg",
    "<p>Você chega à entrada da floresta encantada. Sua missão é encontrar o Coração da Floresta. Escolha com sabedoria...</p>",
    `<button onclick="escolherOpcao('entrar')">🌲 Entrar na floresta</button>
     <button onclick="escolherOpcao('voltar')">🏡 Voltar para casa</button>`
  );
}

// Atualiza barra de progresso e energia
function atualizarHUD(avanco = 0, perda = 0) {
  progresso = Math.min(progresso + avanco, 100);
  energia = Math.max(energia - perda, 0);
  barraProgresso.style.width = `${progresso}%`;
  energiaTexto.textContent = energia;

  if (energia <= 0) {
    mudarCena(
      "https://upload.wikimedia.org/wikipedia/commons/b/b7/Dark_forest_night.jpg",
      "<p>Você está exausto e a floresta o envolve em sombras. Sua jornada termina aqui...</p>",
      `<button onclick="escolherOpcao('reiniciar')">💀 Tentar novamente</button>`
    );
  }
}

// Muda as cenas
function mudarCena(imagemUrl, texto, botoesHtml) {
  const imagem = document.getElementById("scene-image");
  const textoEl = document.getElementById("story-text");
  const botoes = document.getElementById("options");

  imagem.style.opacity = 0;
  textoEl.style.opacity = 0;

  setTimeout(() => {
    imagem.src = imagemUrl;
    textoEl.innerHTML = texto;
    botoes.innerHTML = botoesHtml;
    imagem.style.opacity = 1;
    textoEl.style.opacity = 1;
  }, 800);
}

// Escolhas do jogador
function escolherOpcao(opcao) {
  tocarSomClick();

  const perdaBase = dificuldade === "facil" ? 5 : dificuldade === "medio" ? 10 : 20;

  if (opcao === "entrar") {
    atualizarHUD(10, perdaBase);
    mudarCena(
      "https://upload.wikimedia.org/wikipedia/commons/1/10/Mystical_Forest_Sunlight.jpg",
      "<p>A floresta é viva e sussurra segredos antigos. Um brilho chama sua atenção entre as árvores.</p>",
      `<button onclick="escolherOpcao('amuleto')">🔮 Pegar o amuleto brilhante</button>
       <button onclick="escolherOpcao('rio')">💧 Seguir o som da água</button>`
    );
  }

  else if (opcao === "amuleto") {
    adicionarItem("Amuleto da Luz");
    atualizarHUD(10, perdaBase / 2);
    mudarCena(
      "https://upload.wikimedia.org/wikipedia/commons/d/d9/Crystal_ball_light.jpg",
      "<p>O amuleto emite uma energia protetora. Você sente forças renovadas.</p>",
      `<button onclick="escolherOpcao('rio')">💧 Continuar para o rio</button>`
    );
  }

  else if (opcao === "rio") {
    atualizarHUD(15, perdaBase);
    mudarCena(
      "https://upload.wikimedia.org/wikipedia/commons/7/7c/Forest_stream.jpg",
      "<p>Você chega a um rio de águas cristalinas. Há uma ponte de cipós e uma pedra com símbolos antigos.</p>",
      `<button onclick="escolherOpcao('pedra')">🪨 Examinar a pedra</button>
       <button onclick="escolherOpcao('ponte')">🌉 Cruzar pela ponte</button>`
    );
  }

  else if (opcao === "pedra") {
    if (inventario.includes("Amuleto da Luz")) {
      adicionarItem("Mapa Antigo");
      atualizarHUD(20, perdaBase);
      mudarCena(
        "https://upload.wikimedia.org/wikipedia/commons/5/58/Runestone_forest.jpg",
        "<p>O amuleto brilha e revela um mapa escondido, marcando o caminho do portal sagrado.</p>",
        `<button onclick="escolherOpcao('portal')">🌀 Seguir o mapa</button>`
      );
    } else {
      atualizarHUD(0, perdaBase * 2);
      mudarCena(
        "https://upload.wikimedia.org/wikipedia/commons/5/58/Runestone_forest.jpg",
        "<p>Sem o amuleto, os símbolos permanecem inertes. Você sente sua energia se esvaindo...</p>",
        `<button onclick="escolherOpcao('ponte')">🌉 Cruzar pela ponte</button>`
      );
    }
  }

  else if (opcao === "ponte") {
    atualizarHUD(10, perdaBase);
    mudarCena(
      "https://upload.wikimedia.org/wikipedia/commons/b/bc/Forest_bridge.jpg",
      "<p>Uma borboleta dourada cruza seu caminho e deixa um brilho mágico no ar.</p>",
      `<button onclick="escolherOpcao('borboleta')">🦋 Seguir a borboleta</button>`
    );
  }

  else if (opcao === "borboleta") {
    adicionarItem("Pó de Borboleta Dourada");
    atualizarHUD(15, perdaBase);
    mudarCena(
      "https://upload.wikimedia.org/wikipedia/commons/6/6e/Magical_butterfly_forest.jpg",
      "<p>Você coleta o pó mágico da borboleta e sente uma energia mística te envolver.</p>",
      `<button onclick="escolherOpcao('portal')">🌀 Continuar até o portal</button>`
    );
  }

  else if (opcao === "portal") {
    atualizarHUD(20, perdaBase);
    mudarCena(
      "https://upload.wikimedia.org/wikipedia/commons/4/4d/Magic_portal_forest.jpg",
      "<p>O portal sagrado brilha diante de você. Somente quem carrega o amuleto e o pó dourado pode atravessá-lo.</p>",
      `<button onclick="escolherOpcao('atravessar')">🚪 Atravessar o portal</button>`
    );
  }

  else if (opcao === "atravessar") {
    if (inventario.includes("Amuleto da Luz") && inventario.includes("Pó de Borboleta Dourada")) {
      tocarSomFinal();
      atualizarHUD(100, 0);
      mudarCena(
        "https://upload.wikimedia.org/wikipedia/commons/9/9d/Fantasy_forest_crystal.jpg",
        "<p>Você atravessa o portal e alcança o Coração da Floresta. Parabéns, Guardião!</p>",
        `<button onclick="escolherOpcao('reiniciar')">🌿 Jogar novamente</button>`
      );
    } else {
      atualizarHUD(0, perdaBase * 2);
      mudarCena(
        "https://upload.wikimedia.org/wikipedia/commons/f/f0/Magic_portal_fail.jpg",
        "<p>Sem os artefatos, o portal se fecha e você é lançado de volta. Ainda não é o fim da jornada.</p>",
        `<button onclick="escolherOpcao('entrar')">🔁 Tentar novamente</button>`
      );
    }
  }

  else if (opcao === "voltar") {
    mudarCena(
      "https://upload.wikimedia.org/wikipedia/commons/d/d4/House_in_forest.jpg",
      "<p>Você decide voltar para casa, mas a floresta continua te observando...</p>",
      `<button onclick="escolherOpcao('reiniciar')">🌙 Tentar novamente</button>`
    );
  }

  else if (opcao === "reiniciar") {
    location.reload();
  }
}
