// Structured translations (pt-BR / en / es) for privacy.html and terms.html.
(function () {
  "use strict";
  var page = document.body.getAttribute("data-legal-page");
  if (!page) return;

  var NAV = {
    "pt-BR": {
      navHome: "Início",
      navDownload: "Download",
      navPrivacy: "Privacidade",
      navTerms: "Termos de Uso",
      navNotices: "Avisos de licença",
      tocTitle: "Nesta página",
      langLabel: "Idioma",
      brandHome: "Início do Hermes",
      footerBefore: "Feito por ",
      footerAfter: ". Seu Mac, em cada janela."
    },
    en: {
      navHome: "Home",
      navDownload: "Download",
      navPrivacy: "Privacy",
      navTerms: "Terms of Use",
      navNotices: "Third-Party Notices",
      tocTitle: "On this page",
      langLabel: "Language",
      brandHome: "Hermes home",
      footerBefore: "Built by ",
      footerAfter: ". Your Mac, in every window."
    },
    es: {
      navHome: "Inicio",
      navDownload: "Descargar",
      navPrivacy: "Privacidad",
      navTerms: "Términos de Uso",
      navNotices: "Avisos de licencia",
      tocTitle: "En esta página",
      langLabel: "Idioma",
      brandHome: "Inicio de Hermes",
      footerBefore: "Hecho por ",
      footerAfter: ". Tu Mac, en cada ventana."
    }
  };

  var CONTENT = {
    privacy: {
      "pt-BR": {
        title: "Política de Privacidade · Hermes",
        description: "Como o Hermes trata dados no aplicativo local (LAN), no site estático, na newsletter opcional, no apoio via Pix e na futura transição freemium v1.0.",
        heading: "Política de Privacidade",
        updated: "Última atualização: 29 de dezembro de 2026",
        callout: "Resumo direto: durante a Beta v0.x, o aplicativo Hermes opera 100% na sua rede local (LAN), sem exigir conta, sem nuvem e sem enviar telemetria. Este site não usa cookies de rastreamento.",
        sections: [
          { id: "identificacao", h: "1. Responsável e abrangência", p: ["Esta política descreve como o projeto Hermes (ecossistema THEROVERSE, mantido por Anthero Vieira Neto) trata dados pessoais em conformidade com a LGPD (Lei nº 13.709/2018) e princípios do GDPR.", "Ela se aplica ao aplicativo Hermes (servidor macOS e clientes Ubuntu, Windows, Android e iOS) e ao site oficial em use-hermes.github.io."] },
          { id: "app-lan", h: "2. Funcionamento local do aplicativo (Beta v0.x)", p: ["O streaming de janelas, área de transferência compartilhada, transferência de arquivos e descoberta de dispositivos ocorrem diretamente entre os aparelhos da sua rede local (LAN)."], li: ["Nenhuma imagem de tela, texto copiado ou arquivo enviado passa por servidores externos.", "Não há criação de conta obrigatória nem coleta de telemetria de uso na fase Beta v0.x.", "As preferências do app ficam armazenadas localmente no próprio dispositivo."] },
          { id: "permissoes", h: "3. Permissões do sistema operacional", p: ["No macOS, o Hermes solicita Gravação de Tela (para capturar a janela que você escolheu transmitir) e Acessibilidade (para enviar cliques, teclado e ações de minimizar/maximizar). Essas permissões são gerenciadas integralmente pelo sistema operacional e podem ser revogadas a qualquer momento em Ajustes do Sistema."] },
          { id: "site-static", h: "4. Site estático, GitHub API e localStorage", p: ["O site use-hermes.github.io é servido pelo GitHub Pages. Não instalamos cookies de publicidade ou analytics de terceiros."], li: ["Usamos apenas localStorage (chave hermes-lang) para lembrar o idioma escolhido entre visitas.", "O navegador consulta a API pública do GitHub para exibir a última release e a contagem de estrelas, sujeita à política de privacidade do GitHub."] },
          { id: "newsletter", h: "5. Newsletter opcional", p: ["Caso você informe seu e-mail no formulário de novidades, ele é enviado para newsletter.thero.live (infraestrutura Firebase/Resend) exclusivamente para enviar avisos de versões e novidades do Hermes, incluindo a chegada da v1.0. Nunca vendemos sua lista e você pode solicitar remoção a qualquer momento."] },
          { id: "pix", h: "6. Apoio voluntário via Pix", p: ["Doações voluntárias via Pix são processadas diretamente pelo sistema bancário brasileiro. O Hermes não coleta dados de cartão nem armazena comprovantes pelo site. O apoio via Pix é espontâneo e não configura compra antecipada de licença paga."] },
          { id: "transicao-v1", h: "7. Transição para o modelo freemium (v1.0+)", p: ["A partir da versão 1.0, o Hermes manterá uma versão gratuita com recursos limitados e oferecerá uma versão paga com recursos completos. Caso você opte por assinar ou comprar o plano pago no futuro, os dados de cobrança serão tratados por processadores de pagamento terceirizados (com política própria e aviso prévio nesta página antes do início de qualquer cobrança)."] },
          { id: "direitos", h: "8. Direitos do titular e contato", p: ["Nos termos da LGPD/GDPR, você pode solicitar confirmação, acesso, correção ou exclusão do seu e-mail da newsletter pelos canais oficiais públicos listados em use-hermes.github.io (GitHub: github.com/use-hermes/use-hermes.github.io ou portfólio an.thero.live)."] }
        ]
      },
      en: {
        title: "Privacy Policy · Hermes",
        description: "How Hermes handles data across the local LAN app, static site, optional newsletter, voluntary Pix tips, and the upcoming v1.0 freemium model.",
        heading: "Privacy Policy",
        updated: "Last updated: December 29, 2026",
        callout: "Short version: during Beta v0.x, the Hermes app runs 100% on your local network (LAN) with no required account, no cloud relay, and no telemetry. This website uses zero tracking cookies.",
        sections: [
          { id: "identificacao", h: "1. Controller and scope", p: ["This policy explains how Hermes (part of the THEROVERSE ecosystem, maintained by Anthero Vieira Neto) handles personal data under Brazil's LGPD (Law 13,709/2018) and GDPR principles.", "It applies to the Hermes application (macOS server and Ubuntu, Windows, Android, and iOS clients) and to use-hermes.github.io."] },
          { id: "app-lan", h: "2. Local-only app operation (Beta v0.x)", p: ["Window streaming, shared clipboard, file transfers, and device discovery run directly between devices on your local network (LAN)."], li: ["No screen frames, clipboard content, or transferred files pass through external servers.", "There is no required account and no usage telemetry in Beta v0.x.", "App preferences remain stored locally on your own device."] },
          { id: "permissoes", h: "3. Operating system permissions", p: ["On macOS, Hermes requests Screen Recording (to capture windows you choose to stream) and Accessibility (to inject clicks, typing, and minimize/maximize actions). You can revoke these permissions at any time in System Settings."] },
          { id: "site-static", h: "4. Static site, GitHub API, and localStorage", p: ["use-hermes.github.io is hosted on GitHub Pages. We do not set advertising or third-party analytics cookies."], li: ["We use only localStorage (key hermes-lang) to remember your chosen language.", "Your browser queries the public GitHub API for the latest release and star count, subject to GitHub's privacy policy."] },
          { id: "newsletter", h: "5. Optional newsletter", p: ["If you subscribe with your email, it is sent to newsletter.thero.live (Firebase/Resend) solely for major Hermes updates, including the v1.0 launch. We never sell your email and you may unsubscribe at any time."] },
          { id: "pix", h: "6. Voluntary Pix support", p: ["Voluntary Pix tips are handled directly by Brazil's banking network. Hermes does not collect card data on this site. Pix tips are voluntary and do not constitute an advance license purchase."] },
          { id: "transicao-v1", h: "7. Transition to freemium (v1.0+)", p: ["Starting with v1.0, Hermes will keep a limited free tier alongside a full paid tier. If you choose a paid plan in the future, billing details will be processed by third-party payment providers under their own policies, and this page will be updated with advance notice before billing starts."] },
          { id: "direitos", h: "8. Your rights and contact", p: ["Under LGPD/GDPR, you may request access, correction, or deletion of your newsletter email through our official public links at use-hermes.github.io (github.com/use-hermes/use-hermes.github.io or an.thero.live)."] }
        ]
      },
      es: {
        title: "Política de Privacidad · Hermes",
        description: "Cómo trata Hermes los datos en la app local (LAN), el sitio estático, la newsletter opcional, Pix voluntario y el futuro modelo freemium v1.0.",
        heading: "Política de Privacidad",
        updated: "Última actualización: 29 de diciembre de 2026",
        callout: "Resumen directo: durante la Beta v0.x, la app Hermes funciona 100% en tu red local (LAN), sin cuenta obligatoria, sin nube y sin telemetría. Este sitio no usa cookies de rastreo.",
        sections: [
          { id: "identificacao", h: "1. Responsable y alcance", p: ["Esta política explica cómo Hermes (ecosistema THEROVERSE, mantenido por Anthero Vieira Neto) trata datos personales según la LGPD (Ley 13.709/2018 de Brasil) y principios del GDPR.", "Se aplica a la aplicación Hermes y al sitio use-hermes.github.io."] },
          { id: "app-lan", h: "2. Funcionamiento local de la app (Beta v0.x)", p: ["La transmisión de ventanas, portapapeles compartido, archivos y descubrimiento ocurren directamente en tu red local (LAN)."], li: ["Ninguna imagen de pantalla, texto copiado o archivo pasa por servidores externos.", "No hay cuenta obligatoria ni telemetría en la Beta v0.x.", "Las preferencias se guardan localmente en cada dispositivo."] },
          { id: "permissoes", h: "3. Permisos del sistema operativo", p: ["En macOS, Hermes solicita Grabación de pantalla y Accesibilidad únicamente para transmitir ventanas e inyectar entradas. Puedes revocarlos en Ajustes del Sistema en cualquier momento."] },
          { id: "site-static", h: "4. Sitio estático, API de GitHub y localStorage", p: ["El sitio se sirve desde GitHub Pages sin cookies de publicidad ni analytics de terceros."], li: ["Solo usamos localStorage (clave hermes-lang) para recordar tu idioma.", "El navegador consulta la API pública de GitHub para la última release y estrellas."] },
          { id: "newsletter", h: "5. Newsletter opcional", p: ["Si te suscribes con tu correo, se envía a newsletter.thero.live (Firebase/Resend) únicamente para avisos importantes de Hermes, incluida la v1.0. Nunca vendemos tu dirección y puedes pedir la baja cuando quieras."] },
          { id: "pix", h: "6. Apoyo voluntario vía Pix", p: ["Las donaciones vía Pix se procesan directamente en la red bancaria brasileña. El apoyo es espontáneo y no equivale a la compra anticipada de una licencia de pago."] },
          { id: "transicao-v1", h: "7. Transición al modelo freemium (v1.0+)", p: ["A partir de la v1.0, Hermes mantendrá una versión gratuita limitada junto a una versión de pago completa. Si eliges un plan de pago en el futuro, los cobros serán procesados por terceros con aviso previo en esta página antes de cualquier cargo."] },
          { id: "direitos", h: "8. Derechos y contacto", p: ["Puedes solicitar acceso, corrección o eliminación de tu correo de la newsletter mediante los canales públicos en use-hermes.github.io (github.com/use-hermes/use-hermes.github.io o an.thero.live)."] }
        ]
      }
    },
    terms: {
      "pt-BR": {
        title: "Termos de Uso · Hermes",
        description: "Termos de uso do Hermes cobrindo a fase Beta gratuita (v0.x), a transição freemium (v1.0+), o apoio voluntário via Pix e responsabilidades de uso na rede local.",
        heading: "Termos de Uso",
        updated: "Última atualização: 29 de dezembro de 2026",
        callout: "Resumo direto: durante a Beta v0.x o Hermes é gratuito e completo. A partir da v1.0 adotará modelo freemium (versão gratuita com recursos limitados + versão paga completa). O Pix é apoio voluntário, não compra de licença.",
        sections: [
          { id: "aceitacao", h: "1. Aceitação e escopo", p: ["Ao baixar, instalar ou utilizar o Hermes (servidor macOS e clientes Ubuntu, Windows, Android e iOS), você concorda com estes Termos de Uso. Caso não concorde, interrompa o uso e desinstale o software."] },
          { id: "beta", h: "2. Fase Beta gratuita (v0.x)", p: ["Todas as versões da série 0.x são disponibilizadas gratuitamente em caráter Beta, enquanto o produto está em desenvolvimento ativo."], li: ["Recursos podem mudar, ser ajustados ou apresentar falhas temporárias.", "O software Beta é fornecido no estado em que se encontra (as is), sem garantia de disponibilidade ininterrupta."] },
          { id: "modelo-comercial", h: "3. Transição para modelo freemium (v1.0+)", p: ["A partir da versão 1.0, o Hermes passará a operar em modelo freemium:"], li: ["Haverá sempre uma versão gratuita com conjunto limitado de recursos essenciais.", "Recursos avançados e completos passarão a fazer parte da versão paga (planos, valores e condições serão publicados previamente no site antes do lançamento da v1.0).", "O uso gratuito durante a fase Beta v0.x não garante acesso gratuito vitalício aos recursos exclusivos da versão paga v1.0+."] },
          { id: "pix-apoio", h: "4. Apoio voluntário via Pix", p: ["O botão e o QR Code Pix disponíveis no site representam uma contribuição espontânea e não reembolsável para apoiar o desenvolvimento independente. Doações via Pix não constituem assinatura, crédito ou compra antecipada de licença da futura versão paga v1.0+."] },
          { id: "propriedade", h: "5. Propriedade intelectual e terceiros", p: ["A marca Hermes, sua identidade visual e o código-fonte proprietário pertencem ao seu autor (Anthero Vieira Neto / THEROVERSE). Os componentes de terceiros efetivamente incluídos nos instaladores seguem suas respectivas licenças descritas em THIRD-PARTY-NOTICES.md no repositório público."] },
          { id: "responsabilidades", h: "6. Uso responsável na LAN e sideload", p: ["Você é responsável pela segurança da sua rede local e pelos dispositivos onde instala o Hermes."], li: ["Não utilize o software para acessar equipamentos sem autorização expressa do proprietário.", "No iOS/iPadOS, a instalação via IPA não assinado (sideload com AltStore ou Sideloadly) ocorre por conta e risco do usuário."] },
          { id: "limitacao", h: "7. Limitação de responsabilidade", p: ["Na máxima extensão permitida pela lei aplicável, o mantenedor não se responsabiliza por danos indiretos, perda de dados ou interrupções decorrentes do uso da versão Beta v0.x ou de incompatibilidades do sistema operacional."] },
          { id: "alteracoes", h: "8. Alterações e legislação aplicável", p: ["Estes termos poderão ser atualizados antes e após o lançamento da v1.0, sempre refletidos pela data de atualização acima. Estes Termos são regidos pelas leis da República Federativa do Brasil."] }
        ]
      },
      en: {
        title: "Terms of Use · Hermes",
        description: "Terms of Use for Hermes covering the free Beta (v0.x), the freemium transition (v1.0+), voluntary Pix support, and local LAN responsibilities.",
        heading: "Terms of Use",
        updated: "Last updated: December 29, 2026",
        callout: "Short version: Beta v0.x is free with all features enabled. Starting at v1.0, Hermes shifts to a freemium model (limited free tier + full paid tier). Pix tips are voluntary support, not a license purchase.",
        sections: [
          { id: "aceitacao", h: "1. Acceptance and scope", p: ["By downloading, installing, or using Hermes (macOS server and Ubuntu, Windows, Android, and iOS clients), you agree to these Terms of Use. If you disagree, discontinue use and uninstall the software."] },
          { id: "beta", h: "2. Free Beta phase (v0.x)", p: ["All 0.x releases are offered free of charge as a Beta while Hermes is under active development."], li: ["Features may change, evolve, or contain temporary bugs.", "Beta builds are provided as is, without warranties of uninterrupted operation."] },
          { id: "modelo-comercial", h: "3. Transition to freemium (v1.0+)", p: ["Starting with version 1.0, Hermes will operate under a freemium model:"], li: ["A free tier with limited core features will remain available.", "Full and advanced features will require a paid version (pricing and plan terms will be announced on this site before v1.0 launches).", "Free usage during Beta v0.x does not grant lifetime free access to paid v1.0+ features."] },
          { id: "pix-apoio", h: "4. Voluntary Pix support", p: ["Pix contributions made on this website are spontaneous, non-refundable tips supporting independent development. Pix tips are not subscriptions, credits, or advance purchases of a v1.0+ paid license."] },
          { id: "propriedade", h: "5. Intellectual property and third-party software", p: ["The Hermes brand, visual identity, and proprietary source code belong to the author (Anthero Vieira Neto / THEROVERSE). Third-party libraries bundled in official installers remain under their respective licenses listed in THIRD-PARTY-NOTICES.md."] },
          { id: "responsabilidades", h: "6. Responsible LAN use and sideloading", p: ["You are responsible for securing your local network and the devices running Hermes."], li: ["Do not use Hermes to access machines without the owner's authorization.", "Installing the unsigned iOS/iPadOS IPA via sideloading (AltStore or Sideloadly) is at your own discretion."] },
          { id: "limitacao", h: "7. Limitation of liability", p: ["To the fullest extent permitted by law, the maintainer is not liable for indirect damages, data loss, or downtime resulting from using Beta v0.x or OS incompatibilities."] },
          { id: "alteracoes", h: "8. Changes and governing law", p: ["These terms may be updated ahead of and after v1.0, reflected by the update date above. They are governed by the laws of Brazil."] }
        ]
      },
      es: {
        title: "Términos de Uso · Hermes",
        description: "Términos de uso de Hermes sobre la Beta gratuita (v0.x), la transición freemium (v1.0+), el apoyo voluntario vía Pix y el uso responsable en red local.",
        heading: "Términos de Uso",
        updated: "Última actualización: 29 de diciembre de 2026",
        callout: "Resumen directo: durante la Beta v0.x Hermes es gratuito y completo. Desde la v1.0 pasará a un modelo freemium (versión gratuita limitada + versión de pago completa). Pix es apoyo voluntario, no compra de licencia.",
        sections: [
          { id: "aceitacao", h: "1. Aceptación y alcance", p: ["Al descargar, instalar o usar Hermes, aceptas estos Términos de Uso. Si no estás de acuerdo, deja de usarlo y desinstálalo."] },
          { id: "beta", h: "2. Fase Beta gratuita (v0.x)", p: ["Todas las versiones 0.x se ofrecen gratis en fase Beta mientras el producto sigue en desarrollo activo."], li: ["Las funciones pueden cambiar o presentar fallos temporales.", "El software Beta se entrega tal cual, sin garantía de disponibilidad continua."] },
          { id: "modelo-comercial", h: "3. Transición al modelo freemium (v1.0+)", p: ["A partir de la versión 1.0, Hermes operará en un modelo freemium:"], li: ["Seguirá existiendo una versión gratuita con funciones esenciales limitadas.", "Las funciones avanzadas requerirán la versión de pago (planes y precios se anunciarán previamente en este sitio antes del lanzamiento v1.0).", "El uso gratuito en la Beta v0.x no garantiza acceso gratuito vitalicio a las funciones de pago de la v1.0+."] },
          { id: "pix-apoio", h: "4. Apoyo voluntario vía Pix", p: ["Las contribuciones vía Pix son donaciones espontáneas y no reembolsables para apoyar el desarrollo independiente. No constituyen suscripción, crédito ni compra anticipada de una licencia v1.0+."] },
          { id: "propriedade", h: "5. Propiedad intelectual y terceros", p: ["La marca Hermes, su identidad visual y el código propietario pertenecen al autor (Anthero Vieira Neto / THEROVERSE). Las bibliotecas de terceros incluidas en los instaladores siguen las licencias indicadas en THIRD-PARTY-NOTICES.md."] },
          { id: "responsabilidades", h: "6. Uso responsable en LAN y sideload", p: ["Eres responsable de la seguridad de tu red local y de los dispositivos donde instalas Hermes."], li: ["No utilices la app para acceder a equipos sin autorización.", "En iOS/iPadOS, el sideload del IPA sin firmar (AltStore o Sideloadly) queda bajo responsabilidad del usuario."] },
          { id: "limitacao", h: "7. Limitación de responsabilidad", p: ["En la medida máxima permitida por la ley, el mantenedor no responde por daños indirectos, pérdida de datos o interrupciones derivadas de la Beta v0.x."] },
          { id: "alteracoes", h: "8. Cambios y legislación aplicable", p: ["Estos términos podrán actualizarse antes y después de la v1.0, reflejado en la fecha superior. Se rigen por las leyes de Brasil."] }
        ]
      }
    }
  };

  function renderLegal(lang) {
    var navDict = NAV[lang] || NAV["pt-BR"];
    var doc = (CONTENT[page] && CONTENT[page][lang]) || CONTENT[page]["pt-BR"];
    window.HermesI18n.applyI18n(Object.assign({}, navDict, { title: doc.title, description: doc.description }), lang);

    var h1 = document.getElementById("legal-title");
    var updated = document.getElementById("legal-updated");
    var callout = document.getElementById("legal-callout");
    var toc = document.getElementById("legal-toc-list");
    var body = document.getElementById("legal-body");

    if (h1) h1.textContent = doc.heading;
    if (updated) updated.textContent = doc.updated;
    if (callout) callout.textContent = doc.callout;

    if (toc) {
      toc.innerHTML = "";
      doc.sections.forEach(function (sec) {
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = "#" + sec.id;
        a.textContent = sec.h.replace(/^\d+\.\s*/, "");
        li.appendChild(a);
        toc.appendChild(li);
      });
    }

    if (body) {
      body.innerHTML = "";
      doc.sections.forEach(function (sec) {
        var section = document.createElement("section");
        section.className = "legal-section";
        section.id = sec.id;
        var h2 = document.createElement("h2");
        h2.textContent = sec.h;
        section.appendChild(h2);
        (sec.p || []).forEach(function (text) {
          var p = document.createElement("p");
          p.textContent = text;
          section.appendChild(p);
        });
        if (sec.li && sec.li.length) {
          var ul = document.createElement("ul");
          sec.li.forEach(function (item) {
            var li = document.createElement("li");
            li.textContent = item;
            ul.appendChild(li);
          });
          section.appendChild(ul);
        }
        body.appendChild(section);
      });
    }
  }

  window.HermesI18n.bindLangSwitcher(renderLegal);
  renderLegal(window.HermesI18n.initialLang());
})();
