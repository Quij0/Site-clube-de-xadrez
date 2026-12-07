document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement;
  const menuButton = document.querySelector(".menu-toggle");
  const menu = document.querySelector("#menu-principal");
  const themeButtons = document.querySelectorAll(".theme-toggle");

  if (menuButton && menu) {
    const consultaMobile = window.matchMedia("(max-width: 900px)");
    function sincronizarMenu() {
      if (consultaMobile.matches) {
        menuButton.hidden = false;
        menu.hidden = menuButton.getAttribute("aria-expanded") !== "true";
      } else {
        menuButton.hidden = true;
        menu.hidden = false;
        menuButton.setAttribute("aria-expanded", "true");
      }
    }
    sincronizarMenu();
    consultaMobile.addEventListener("change", () => {
      menuButton.setAttribute("aria-expanded", consultaMobile.matches ? "false" : "true");
      sincronizarMenu();
    });
    menuButton.addEventListener("click", () => {
      const aberto = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!aberto));
      menu.hidden = aberto;
      menuButton.querySelector(".sr-only").textContent = aberto ? "Abrir menu" : "Fechar menu";
      menuButton.querySelector(".menu-icon").textContent = aberto ? "☰" : "×";
    });
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.matchMedia("(max-width: 900px)").matches) {
          menu.hidden = true;
          menuButton.setAttribute("aria-expanded", "false");
          menuButton.querySelector(".sr-only").textContent = "Abrir menu";
          menuButton.querySelector(".menu-icon").textContent = "☰";
        }
      });
    });
  }

  let temaSalvo = "claro";
  try {
    temaSalvo = localStorage.getItem("tema-clube-xeque-mate") || "claro";
  } catch (erro) {
    temaSalvo = "claro";
  }

  function aplicarTema(tema) {
    html.setAttribute("data-tema", tema);
    themeButtons.forEach((button) => {
      const escuro = tema === "escuro";
      button.setAttribute("aria-pressed", String(escuro));
      button.setAttribute("aria-label", escuro ? "Ativar tema claro" : "Ativar tema escuro");
      const label = button.querySelector(".theme-label");
      if (label) label.textContent = escuro ? "Tema claro" : "Tema escuro";
    });
  }

  aplicarTema(temaSalvo);
  themeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const proximoTema = html.getAttribute("data-tema") === "escuro" ? "claro" : "escuro";
      aplicarTema(proximoTema);
      try {
        localStorage.setItem("tema-clube-xeque-mate", proximoTema);
      } catch (erro) {

      }
    });
  });

  const form = document.querySelector(".contact-form");
  if (form) {
    const campos = Array.from(form.querySelectorAll("input, select, textarea"));
    const feedback = form.querySelector(".form-feedback");

    function validarCampo(campo) {
      const erro = document.getElementById(`erro-${campo.id}`);
      const valido = campo.checkValidity();
      campo.setAttribute("aria-invalid", String(!valido));
      if (erro) {
        if (valido) {
          erro.textContent = "";
        } else if (campo.validity.valueMissing) {
          erro.textContent = "Este campo é obrigatório.";
        } else if (campo.validity.typeMismatch) {
          erro.textContent = "Informe um e-mail válido.";
        } else if (campo.validity.patternMismatch) {
          erro.textContent = "Informe o telefone no formato (34) 99999-9999.";
        } else if (campo.validity.rangeUnderflow || campo.validity.rangeOverflow) {
          erro.textContent = "Informe uma idade entre 6 e 120 anos.";
        } else if (campo.validity.tooShort) {
          erro.textContent = `Digite pelo menos ${campo.minLength} caracteres.`;
        } else {
          erro.textContent = "Verifique o valor informado.";
        }
      }
      return valido;
    }

    campos.forEach((campo) => {
      campo.addEventListener("blur", () => validarCampo(campo));
      campo.addEventListener("input", () => {
        if (campo.hasAttribute("aria-invalid")) validarCampo(campo);
      });
      campo.addEventListener("change", () => validarCampo(campo));
    });

    form.addEventListener("submit", (evento) => {
      const todosValidos = campos.map(validarCampo).every(Boolean);
      if (!todosValidos) {
        evento.preventDefault();
        feedback.textContent = "Revise os campos destacados antes de enviar.";
        const primeiroInvalido = campos.find((campo) => !campo.checkValidity());
        if (primeiroInvalido) primeiroInvalido.focus();
      } else {
        feedback.textContent = "Formulário validado. Seu aplicativo de e-mail será aberto para concluir o envio.";
      }
    });
  }
});