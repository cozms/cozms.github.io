/* =====================================================================
   NÉVOA DA FÁBRICA - site do jogo (um jogo da VC Informática)
   Organização:
   1. Variáveis e reset      2. Componentes comuns     3. Cabeçalho, menu e rodapé
   4. Tema do jogo (blocos, pedra escura, botões verdes, fonte pixelada)
   5. Páginas internas       6. Contato (formulário)   7. Responsivo
   ===================================================================== */

/* ---------- 1. Variáveis e reset ---------- */
:root {
  --fundo: #140a30;
  --fundo-2: #21104d;
  --roxo: #7b3fe4;
  --ciano: #2de2e6;
  --amarelo: #ffd23f;
  --rosa: #ff4fa3;
  --texto: #ece8ff;
  --texto-suave: #b9b0e0;
  --cartao: rgba(255, 255, 255, 0.07);
  --borda: rgba(255, 255, 255, 0.14);
  --largura: 1120px;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: 90px; }
body {
  margin: 0;
  font-family: "Segoe UI", Roboto, Arial, sans-serif;
  line-height: 1.65;
  color: var(--texto);
  background: var(--fundo);
}
img, svg { max-width: 100%; display: block; }
img { height: auto; }
a { color: var(--ciano); }
a:hover { color: var(--amarelo); }
h1, h2, h3 { line-height: 1.15; margin: 0 0 0.6em; }
p { margin: 0 0 1em; }
ul, ol { padding-left: 1.2em; }
:focus-visible { outline: 3px solid var(--amarelo); outline-offset: 3px; }

.container { width: min(var(--largura), 92%); margin-inline: auto; }
.secao { padding: 72px 0; }
.centro { text-align: center; }
.pular-conteudo {
  position: absolute; left: -999px; top: 8px; background: var(--amarelo); color: #000;
  padding: 10px 16px; border-radius: 8px; z-index: 100; font-weight: 700;
}
.pular-conteudo:focus { left: 8px; }

/* ---------- 2. Componentes comuns ---------- */
.botao {
  display: inline-block; padding: 14px 28px; border-radius: 999px; border: 0; cursor: pointer;
  background: var(--amarelo); color: #1a0b3d; font: inherit; font-weight: 800;
  text-transform: uppercase; letter-spacing: 0.06em; text-decoration: none; font-size: 0.95rem;
  transition: transform 0.15s, box-shadow 0.15s;
}
.botao:hover { color: #1a0b3d; transform: translateY(-3px); box-shadow: 0 8px 22px rgba(255, 210, 63, 0.35); }
.botao-sec { background: transparent; color: var(--ciano); border: 2px solid var(--ciano); }
.botao-sec:hover { color: #1a0b3d; background: var(--ciano); box-shadow: 0 8px 22px rgba(45, 226, 230, 0.3); }
.botoes { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 22px; }

.cartao {
  background: var(--cartao); border: 1px solid var(--borda); border-radius: 18px; padding: 26px;
  transition: transform 0.2s, border-color 0.2s;
}
.cartao:hover { transform: translateY(-5px); border-color: var(--ciano); }
.cartao img { width: 56px; height: 56px; margin-bottom: 14px; }
.cartao h3 { font-size: 1.15rem; color: #fff; }
.cartao p:last-child { margin-bottom: 0; }

.grade { display: grid; gap: 22px; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); }
.grade-2 { display: grid; gap: 40px; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); align-items: center; }

/* ---------- 3. Cabeçalho, menu e rodapé ---------- */
.topo {
  position: sticky; top: 0; z-index: 50; display: flex; align-items: center; justify-content: space-between;
  gap: 16px; padding: 10px 4%; background: rgba(20, 10, 48, 0.94); border-bottom: 1px solid var(--borda);
  backdrop-filter: blur(6px);
}
.marca { display: flex; align-items: center; gap: 12px; text-decoration: none; color: #fff; font-weight: 800; letter-spacing: 0.05em; text-transform: uppercase; }
.marca img { width: 42px; height: 42px; }
.menu ul { list-style: none; display: flex; gap: 6px; margin: 0; padding: 0; }
.menu a {
  display: block; padding: 10px 14px; border-radius: 10px; color: #fff; text-decoration: none;
  font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; font-size: 0.88rem;
}
.menu a::before { content: "\25B8"; color: var(--amarelo); margin-right: 6px; }  /* setinha do menu */
.menu a:hover, .menu a[aria-current="page"] { background: rgba(255, 255, 255, 0.12); color: var(--amarelo); }
.menu-botao {
  display: none; background: transparent; color: #fff; border: 2px solid var(--borda); border-radius: 10px;
  font-size: 1.5rem; padding: 4px 12px; cursor: pointer;
}

.rodape { background: #0c0620; border-top: 1px solid var(--borda); padding: 56px 0 24px; font-size: 0.95rem; }
.rodape-grade { display: grid; gap: 34px; grid-template-columns: 1.4fr 1fr 1fr; }
.rodape h2 { font-size: 0.9rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--amarelo); }
.rodape ul { list-style: none; padding: 0; margin: 0; }
.rodape li { margin-bottom: 8px; }
.rodape a { color: var(--texto); text-decoration: none; }
.rodape a:hover { color: var(--ciano); text-decoration: underline; }
.rodape .slogan { font-weight: 800; text-transform: uppercase; letter-spacing: 0.04em; color: #fff; }
.rodape-fim { margin-top: 36px; padding-top: 18px; border-top: 1px solid var(--borda); color: var(--texto-suave); font-size: 0.85rem; }

/* ---------- 4. Tema do jogo ---------- */
.tema-jogo {
  --verde: #3c8527; --verde-claro: #5fb23a; --verde-escuro: #1d4d13; --pedra: #2b2b2b; --pedra-2: #383838;
  --fundo: #1a1a1a; --texto: #f1f1f1; --texto-suave: #c4c4c4; --borda: #000;
  --pixel: "Press Start 2P", "Courier New", monospace;
  background-color: var(--fundo);
  background-image: linear-gradient(45deg, #202020 25%, transparent 25%, transparent 75%, #202020 75%),
                    linear-gradient(45deg, #202020 25%, transparent 25%, transparent 75%, #202020 75%);
  background-size: 32px 32px; background-position: 0 0, 16px 16px;
}
.tema-jogo a { color: #8ee06a; }
.tema-jogo a:hover { color: #fff; }
.tema-jogo .topo { background: #111; border-bottom: 4px solid var(--verde); backdrop-filter: none; }
.tema-jogo .marca, .tema-jogo .menu a { font-family: var(--pixel); font-size: 0.68rem; letter-spacing: 0; }
.tema-jogo .menu a { border-radius: 0; }
.tema-jogo .menu a::before { content: ""; margin: 0; }
.tema-jogo .menu a:hover, .tema-jogo .menu a[aria-current="page"] { background: var(--verde); color: #fff; }
/* título de seção (base) */
.titulo-secao { text-align: center; margin-bottom: 1.4em; letter-spacing: 0.02em; }
.titulo-secao::after { content: ""; display: block; width: 90px; height: 8px; margin: 14px auto 0; }
.tema-jogo .titulo-secao, .tema-jogo h1, .tema-jogo h2, .tema-jogo h3 { font-family: var(--pixel); font-weight: 400; line-height: 1.5; text-transform: uppercase; }
.tema-jogo .titulo-secao { font-size: clamp(1.1rem, 3vw, 1.7rem); text-shadow: 3px 3px 0 #000; }
.tema-jogo .titulo-secao::after { background: repeating-linear-gradient(90deg, var(--verde) 0 16px, #6b4636 16px 32px); height: 8px; border-radius: 0; }

/* botão em estilo bloco (bordas "chanfradas" feitas só com box-shadow) */
.tema-jogo .botao {
  border-radius: 0; background: var(--verde); color: #fff; font-family: var(--pixel); font-size: 0.8rem; font-weight: 400;
  letter-spacing: 0; padding: 16px 24px; text-shadow: 2px 2px 0 rgba(0, 0, 0, 0.6);
  box-shadow: inset -4px -4px 0 var(--verde-escuro), inset 4px 4px 0 var(--verde-claro), 0 0 0 4px #000;
}
.tema-jogo .botao:hover { background: #4aa032; color: #fff; transform: none; box-shadow: inset -4px -4px 0 var(--verde-escuro), inset 4px 4px 0 #7ad24f, 0 0 0 4px #fff; }
.tema-jogo .botao-sec { background: #6b6b6b; box-shadow: inset -4px -4px 0 #3c3c3c, inset 4px 4px 0 #9a9a9a, 0 0 0 4px #000; }
.tema-jogo .botao-sec:hover { background: #7d7d7d; box-shadow: inset -4px -4px 0 #4a4a4a, inset 4px 4px 0 #b0b0b0, 0 0 0 4px #fff; }

.hero-jogo { position: relative; height: min(78vh, 600px); min-height: 380px; border-bottom: 6px solid #000; overflow: hidden; background: #0d0626; }
.hero-jogo > img { width: 100%; height: 100%; object-fit: cover; image-rendering: pixelated; }
.hero-jogo::after { content: ""; position: absolute; inset: 0; background: linear-gradient(to top, rgba(0, 0, 0, 0.85), transparent 60%); }
.hero-jogo .conteudo { position: absolute; z-index: 2; left: 0; right: 0; bottom: 34px; text-align: center; padding: 0 4%; }
.hero-jogo h1 { font-size: clamp(1.5rem, 5.4vw, 3.4rem); margin-bottom: 14px; color: #fff;
  text-shadow: 4px 4px 0 #000, 8px 8px 0 var(--verde-escuro); }
.hero-jogo p { font-size: 1.1rem; max-width: 56ch; margin: 0 auto 20px; text-shadow: 2px 2px 0 #000; }

.abas { position: sticky; top: 62px; z-index: 40; background: #111; border-bottom: 4px solid #000; }
.abas ul { list-style: none; margin: 0 auto; padding: 0; display: flex; flex-wrap: wrap; justify-content: center; width: min(var(--largura), 100%); }
.abas a { display: block; padding: 16px 18px; font-family: var(--pixel); font-size: 0.62rem; color: #fff; text-decoration: none; text-transform: uppercase; border-bottom: 4px solid transparent; }
.abas a:hover { background: var(--pedra-2); color: #fff; border-bottom-color: var(--verde-claro); }

.bloco { display: grid; gap: 38px; grid-template-columns: 1fr 1fr; align-items: center; margin-bottom: 64px; }
.bloco.inverso .bloco-img { order: 2; }
.bloco-img img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; image-rendering: pixelated; border: 4px solid #000; box-shadow: 10px 10px 0 #000; background: #0d0626; }
.bloco-texto { background: var(--pedra); border: 4px solid #000; padding: 26px; box-shadow: inset 4px 4px 0 var(--pedra-2), 8px 8px 0 #000; }
.bloco-texto h3 { font-size: 0.95rem; color: #8ee06a; text-shadow: 2px 2px 0 #000; }

.passos { display: grid; gap: 26px; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); }
.passo { background: var(--pedra); border: 4px solid #000; padding: 26px; text-align: center; box-shadow: inset 4px 4px 0 var(--pedra-2), 8px 8px 0 #000; }
.passo img { width: 84px; height: 84px; margin: 0 auto 16px; image-rendering: pixelated; }
.passo h3 { font-size: 0.85rem; color: var(--amarelo); text-shadow: 2px 2px 0 #000; }

.regioes { display: grid; gap: 16px; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); }
.regiao { background: var(--pedra); border: 4px solid #000; border-top: 10px solid var(--verde); padding: 14px 16px; box-shadow: 5px 5px 0 #000; }
.regiao h3 { font-size: 0.7rem; color: #fff; margin-bottom: 8px; }
.regiao p { font-size: 0.9rem; margin: 0; color: var(--texto-suave); }
.regiao.rosa { border-top-color: #ff9ec4; } .regiao.escura { border-top-color: #6b4fa0; } .regiao.agua { border-top-color: #4aa8d8; }
.regiao.fogo { border-top-color: #e5533c; } .regiao.areia { border-top-color: #e6cf86; } .regiao.pedra { border-top-color: #8a93a6; }

.mini-icone { display: flex; align-items: center; gap: 10px; }
.mini-icone img { width: 36px; height: 36px; image-rendering: pixelated; }

.tabela-rolagem { overflow-x: auto; border: 4px solid #000; box-shadow: 8px 8px 0 #000; }
.tabela { width: 100%; border-collapse: collapse; background: var(--pedra); min-width: 520px; }
.tabela th, .tabela td { padding: 12px 16px; text-align: left; border-bottom: 2px solid #000; }
.tabela th { font-family: var(--pixel); font-size: 0.62rem; background: var(--verde); color: #fff; text-transform: uppercase; }
.tabela kbd { background: #111; border: 2px solid #555; border-bottom-width: 4px; padding: 1px 8px; font-family: var(--pixel); font-size: 0.6rem; }

.etapas { counter-reset: etapa; list-style: none; padding: 0; display: grid; gap: 14px; }
.etapas li { counter-increment: etapa; background: var(--pedra); border: 4px solid #000; padding: 14px 16px 14px 70px; position: relative; box-shadow: 5px 5px 0 #000; }
.etapas li::before { content: counter(etapa); position: absolute; left: 14px; top: 10px; width: 40px; height: 40px; display: grid; place-items: center;
  background: var(--verde); border: 3px solid #000; font-family: var(--pixel); font-size: 0.8rem; color: #fff; }

.novidade { background: var(--pedra); border: 4px solid #000; padding: 20px; box-shadow: 6px 6px 0 #000; }
.novidade h3 { font-size: 0.8rem; color: #8ee06a; }
.novidade .versao { font-family: var(--pixel); font-size: 0.6rem; color: var(--amarelo); }

.tema-jogo details { background: var(--pedra); border: 4px solid #000; border-left: 10px solid var(--verde); margin-bottom: 12px; padding: 14px 18px; box-shadow: 5px 5px 0 #000; }
.tema-jogo summary { cursor: pointer; font-weight: 700; font-size: 1.05rem; }
.tema-jogo details p { margin: 12px 0 0; color: var(--texto-suave); }
.tema-jogo .rodape { background: #0b0b0b; border-top: 6px solid var(--verde); }
.tema-jogo .rodape h2 { font-family: var(--pixel); font-size: 0.7rem; color: #8ee06a; }
.aviso { font-size: 0.85rem; color: var(--texto-suave); }


/* ---------- 5. Páginas internas e ligação com a VC Informática ---------- */
.faixa-vc { background: #000; color: var(--texto-suave); font-size: 0.85rem; text-align: center; padding: 6px 10px; border-bottom: 2px solid var(--verde-escuro); }
.faixa-vc a { font-weight: 700; }
.tema-jogo .menu a.externo { background: var(--pedra-2); box-shadow: inset 0 -3px 0 var(--verde); }
.tema-jogo .menu a.externo:hover { background: var(--verde); }

.hero-interno { padding: 64px 0 48px; text-align: center; background: linear-gradient(to bottom, #0d0626, var(--fundo)); border-bottom: 6px solid #000; }
.hero-interno h1 { font-size: clamp(1.3rem, 4.4vw, 2.6rem); color: #fff; text-shadow: 4px 4px 0 #000, 7px 7px 0 var(--verde-escuro); }
.hero-interno p { max-width: 62ch; margin: 0 auto; color: var(--texto-suave); font-size: 1.1rem; }
.etiqueta { display: inline-block; background: var(--verde); border: 3px solid #000; color: #fff; font-family: var(--pixel); font-size: 0.6rem; padding: 8px 12px; margin-bottom: 18px; text-transform: uppercase; }
.destaque { color: var(--amarelo); }
.faixa { background: rgba(0, 0, 0, 0.35); }

.galeria { display: grid; gap: 22px; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); }
.galeria figure { margin: 0; background: var(--pedra); border: 4px solid #000; box-shadow: 6px 6px 0 #000; }
.galeria img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; image-rendering: pixelated; background: #0d0626; }
.galeria figcaption { padding: 10px 14px; font-size: 0.92rem; color: var(--texto-suave); }
.galeria figcaption strong { display: block; color: #fff; font-family: var(--pixel); font-size: 0.62rem; margin-bottom: 6px; text-transform: uppercase; }

.cartao-vc { display: grid; grid-template-columns: auto 1fr auto; gap: 22px; align-items: center; background: var(--pedra); border: 4px solid #000; box-shadow: inset 4px 4px 0 var(--pedra-2), 8px 8px 0 #000; padding: 22px 26px; }
.cartao-vc img { width: 72px; height: 72px; }
.cartao-vc h2 { font-size: 0.85rem; color: #8ee06a; margin-bottom: 8px; }
.cartao-vc p { margin: 0; }

.linha-tempo { list-style: none; padding: 0; margin: 0 auto; max-width: 820px; border-left: 6px solid var(--verde); }
.linha-tempo li { position: relative; padding: 0 0 34px 38px; }
.linha-tempo li::before { content: ""; position: absolute; left: -15px; top: 2px; width: 24px; height: 24px; background: var(--amarelo); border: 4px solid #000; }
.linha-tempo h3 { font-size: 0.8rem; color: #8ee06a; text-shadow: 2px 2px 0 #000; }
.linha-tempo .quando { font-family: var(--pixel); font-size: 0.55rem; color: var(--amarelo); }

.dicas { list-style: none; padding: 0; display: grid; gap: 12px; }
.dicas li { background: var(--pedra); border: 4px solid #000; border-left: 10px solid var(--amarelo); padding: 12px 16px; box-shadow: 4px 4px 0 #000; }
.aviso-spoiler { border: 4px dashed var(--amarelo); padding: 14px 18px; background: rgba(0, 0, 0, 0.35); }
.resumo-lista { columns: 2 280px; column-gap: 34px; }
.resumo-lista li { margin-bottom: 8px; break-inside: avoid; }

.tema-jogo .canais li, .tema-jogo .formulario { background: var(--pedra); border: 4px solid #000; border-radius: 0; box-shadow: inset 4px 4px 0 var(--pedra-2), 6px 6px 0 #000; }
.tema-jogo .canais strong { color: var(--amarelo); font-family: var(--pixel); font-size: 0.55rem; margin-bottom: 6px; }
.tema-jogo .campo input, .tema-jogo .campo select, .tema-jogo .campo textarea { background: #111; border: 3px solid #000; border-radius: 0; box-shadow: inset 3px 3px 0 #2a2a2a; }
.tema-jogo .campo input:focus, .tema-jogo .campo select:focus, .tema-jogo .campo textarea:focus { border-color: var(--verde-claro); }
.tema-jogo .campo.invalido input, .tema-jogo .campo.invalido select, .tema-jogo .campo.invalido textarea { border-color: #e5533c; }
.tema-jogo .erro { color: #ff9a8a; }
.tema-jogo .redes a { border: 3px solid #000; border-radius: 0; background: var(--pedra-2); color: #fff; box-shadow: 3px 3px 0 #000; }
.tema-jogo .redes a:hover { background: var(--verde); color: #fff; }
.tema-jogo .mensagem-sucesso { background: rgba(95, 178, 58, 0.18); border: 4px solid var(--verde-claro); border-radius: 0; }

@media (max-width: 720px) {
  .cartao-vc { grid-template-columns: 1fr; text-align: center; }
  .cartao-vc img { margin-inline: auto; }
}

/* ---------- 6. Contato ---------- */
.contato-grade { display: grid; gap: 34px; grid-template-columns: 1fr 1.3fr; align-items: start; }
.canais { list-style: none; padding: 0; margin: 0; display: grid; gap: 14px; }
.canais li { background: var(--cartao); border: 1px solid var(--borda); border-radius: 14px; padding: 14px 18px; }
.canais strong { display: block; color: var(--amarelo); font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.1em; }
.redes { display: flex; flex-wrap: wrap; gap: 10px; list-style: none; padding: 0; margin: 10px 0 0; }
.redes a { display: inline-block; border: 2px solid var(--ciano); border-radius: 999px; padding: 6px 16px; font-weight: 700; text-decoration: none; }
.redes a:hover { background: var(--ciano); color: #1a0b3d; }

.formulario { background: var(--cartao); border: 1px solid var(--borda); border-radius: 20px; padding: 28px; }
.campo { margin-bottom: 18px; }
.campo label { display: block; font-weight: 700; margin-bottom: 6px; }
.campo input, .campo select, .campo textarea {
  width: 100%; padding: 12px 14px; border-radius: 10px; border: 2px solid var(--borda);
  background: rgba(0, 0, 0, 0.35); color: #fff; font: inherit;
}
.campo textarea { min-height: 140px; resize: vertical; }
.campo input:focus, .campo select:focus, .campo textarea:focus { border-color: var(--ciano); outline: none; }
.campo select option { color: #000; }
.campo.invalido input, .campo.invalido select, .campo.invalido textarea { border-color: var(--rosa); }
.erro { color: #ff8fc3; font-size: 0.85rem; min-height: 1.2em; margin: 4px 0 0; }
.campo-check { display: flex; gap: 10px; align-items: flex-start; font-size: 0.92rem; }
.campo-check input { width: auto; margin-top: 5px; }
.mensagem-sucesso { background: rgba(45, 226, 230, 0.15); border: 2px solid var(--ciano); border-radius: 14px; padding: 16px; margin-top: 18px; }
[hidden] { display: none !important; }

/* ---------- 7. Responsivo ---------- */
@media (max-width: 900px) {
  .hero .container, .contato-grade, .bloco { grid-template-columns: 1fr; }
  .bloco.inverso .bloco-img { order: 0; }
  .rodape-grade { grid-template-columns: 1fr 1fr; }
  .hero-arte { order: -1; }
}
@media (max-width: 720px) {
  .menu-botao { display: block; }
  .menu { display: none; position: absolute; left: 0; right: 0; top: 100%; background: #140a30; border-bottom: 1px solid var(--borda); padding: 10px 4% 16px; }
  .tema-jogo .menu { background: #111; border-bottom: 4px solid var(--verde); }
  .menu.aberto { display: block; }
  .menu ul { flex-direction: column; }
  .abas { top: 58px; }
  .abas a { padding: 12px 10px; font-size: 0.5rem; }
  .rodape-grade { grid-template-columns: 1fr; }
  .secao { padding: 52px 0; }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .hero-arte img { animation: none; }
  .botao, .cartao { transition: none; }
}

/* Títulos alinhados à esquerda (o enfeite acompanha o texto) e ajuste do herói do jogo no celular */
.titulo-secao.esq { text-align: left; }
.titulo-secao.esq::after { margin-left: 0; }
@media (max-width: 720px) {
  .hero-jogo { height: 70vh; }
  .hero-jogo > img { object-position: 62% center; }
}
