/* =====================================================================
   NÉVOA DA FÁBRICA (site do jogo) - script.js
   Scripts simples, sem bibliotecas:
   1. Menu do celular (botão hambúrguer)
   2. Ano atual no rodapé
   3. Validação do formulário da página de contato
   ===================================================================== */

// 1. Menu do celular ---------------------------------------------------
var botaoMenu = document.querySelector(".menu-botao");
var menu = document.getElementById("menu");

if (botaoMenu && menu) {
  botaoMenu.addEventListener("click", function () {
    var aberto = menu.classList.toggle("aberto");
    botaoMenu.setAttribute("aria-expanded", aberto ? "true" : "false");
  });
}

// 2. Ano atual no rodapé -----------------------------------------------
var anoSpan = document.getElementById("ano");
if (anoSpan) {
  anoSpan.textContent = new Date().getFullYear();
}

// 3. Validação do formulário (só existe em contato.html) ---------------
var formulario = document.getElementById("form-contato");

if (formulario) {
  var campos = [
    { id: "nome", regra: function (v) { return v.trim().length >= 3; }, msg: "Digite seu nome (mínimo 3 letras)." },
    { id: "email", regra: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }, msg: "Digite um e-mail válido, por exemplo nome@email.com." },
    { id: "assunto", regra: function (v) { return v !== ""; }, msg: "Escolha um assunto." },
    { id: "mensagem", regra: function (v) { return v.trim().length >= 10; }, msg: "Escreva uma mensagem com pelo menos 10 caracteres." }
  ];

  function validarCampo(c) {
    var entrada = document.getElementById(c.id);
    var caixa = entrada.parentNode;
    var erro = document.getElementById("erro-" + c.id);
    var ok = c.regra(entrada.value);
    caixa.classList.toggle("invalido", !ok);
    erro.textContent = ok ? "" : c.msg;
    return ok;
  }

  campos.forEach(function (c) {
    document.getElementById(c.id).addEventListener("blur", function () { validarCampo(c); });
  });

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();               // não recarrega a página
    var tudoOk = true;
    campos.forEach(function (c) { if (!validarCampo(c)) { tudoOk = false; } });

    var aceite = document.getElementById("aceite");
    var erroAceite = document.getElementById("erro-aceite");
    if (!aceite.checked) { erroAceite.textContent = "Marque a caixa para continuar."; tudoOk = false; }
    else { erroAceite.textContent = ""; }

    if (tudoOk) {
      // Aqui, num site real, os dados seriam enviados a um servidor.
      document.getElementById("sucesso").hidden = false;
      formulario.reset();
      document.getElementById("sucesso").scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });
}
