// Hermes landing page: shared i18n (pt-BR/en/es), guided OS-aware Downloads,
// live GitHub release resolution, stars counter, Pix copy, and newsletter form.
(function () {
  "use strict";
  var REPO = "use-hermes/use-hermes.github.io";
  var LATEST = "https://github.com/" + REPO + "/releases/latest";

  var PLATFORMS = {
    macos: { asset: "dmg", role: "server", icon: "macOS" },
    linux: { asset: "deb", role: "client", icon: "Ubuntu" },
    windows: { asset: "exe", role: "client", icon: "Windows" },
    android: { asset: "apk", role: "client", icon: "Android" },
    ios: { asset: "ipa", role: "client", icon: "iOS" }
  };

  var I18N = {
    "pt-BR": {
      title: "Hermes: rode os apps do seu Mac em qualquer lugar, como janelas nativas",
      description: "O Hermes transmite janelas individuais do macOS para Ubuntu, Windows, Android e iOS na rede local. Beta gratuita (v0.x); modelo freemium a partir da v1.0.",
      brandHome: "Início do Hermes",
      langLabel: "Idioma",
      navFeatures: "Recursos",
      navHow: "Como funciona",
      navDownload: "Download",
      navCommunity: "Comunidade",
      navSupport: "Apoie",
      navStar: "Estrela",
      starAria: "Deixar uma estrela no GitHub",
      badge: "Beta gratuito (v0.x) · Freemium a partir da v1.0 · LAN local",
      h1a: "Rode os apps do seu Mac em qualquer lugar.",
      h1b: "Como se fossem nativos.",
      sub: "O Hermes transmite janelas individuais do macOS com nitidez Retina, controles nativos, área de transferência compartilhada e abertura rápida pelo Spotlight. Sem sessões lentas de área de trabalho inteira.",
      betaStrong: "Fase Beta (v0.x):",
      betaText: "todos os recursos estão liberados gratuitamente durante o desenvolvimento. A partir da v1.0, o Hermes terá uma versão gratuita com recursos limitados e uma versão paga completa.",
      betaTerms: "Ler Termos de Uso",
      heroNote: "Um app só, papel automático: o macOS é sempre o servidor, qualquer outro aparelho é cliente. Última versão",
      onGithub: "no GitHub",
      stageAria: "Animação mostrando o Hermes abrindo o Xcode do Mac como janela nativa em outro computador com transferência de arquivos e clipboard",
      stageCaption: "Busca no Spotlight, clica e a janela do Mac aparece na sua tela com arquivos e clipboard sincronizados.",
      featuresH2: "Janelas individuais, não uma tela remota inteira.",
      f1t: "Transmissão nativa por janela",
      f1p: "Cada app do macOS abre na sua própria janela nativa, com captura Retina 2x, escala nítida e minimizar, maximizar e redimensionar nos dois sentidos.",
      f2t: "Hermes Spotlight",
      f2p: "abre apps do Mac, apps locais, URLs, calculadora e comandos de terminal (Mac ou cliente) em um lançador nativo rápido.",
      f3t: "Área de transferência compartilhada",
      f3p: "Copie texto, capturas, imagens e arquivos entre o Mac e o cliente, com chaves de privacidade por direção.",
      f4t: "Compartilhamento direto de arquivos",
      f4p: "Arraste e solte arquivos entre aparelhos, com histórico persistente de transferências e abertura da pasta em um clique.",
      f5t: "Reconexão automática na LAN",
      f5p: "O Hermes encontra seu Mac na rede local sem configuração complicada e reconecta ao último servidor ao abrir.",
      f6t: "Privacidade e rede local",
      f6p: "Transmissão direta ponto a ponto na sua LAN. Sem relés na nuvem, sem contas obrigatórias e sem telemetria na Beta.",
      f7t: "Áudio simultâneo",
      f7p: "Ouça o som do Mac junto com o áudio local no desktop ou celular, com volume próprio e sem cortar suas chamadas.",
      f8t: "KVM multi-monitor por borda",
      f8p: "Organize suas telas e leve cursor, scroll e teclado até o Mac no Ubuntu (X11 e Wayland com InputCapture) e no Windows.",
      f9t: "Discos e pendrives compartilhados",
      f9p: "Compartilhe pendrives nos dois sentidos via WebDAV autenticado, sempre opt-in, somente leitura por padrão e com discos do sistema bloqueados.",
      howH2: "Três passos até o seu Mac em outro aparelho.",
      s1t: "1. Instale no Mac (Servidor)",
      s1p: "Versão universal para Apple Silicon e Intel. Na primeira abertura, autorize Gravação de Tela e Acessibilidade em Ajustes do Sistema.",
      s2t: "2. Instale no outro aparelho (Cliente)",
      s2p: "Ubuntu/Debian, Windows, Android ou iOS/iPadOS via sideload. Os clientes encontram seu Mac automaticamente na rede local.",
      s3t: "3. Aperte Alt+Space e trabalhe",
      s3p: "Escolha qualquer app do Mac e ele abre como janela nativa ao lado dos seus programas locais.",
      dlH2: "Baixe o Hermes",
      dlSub: "Identificamos o seu sistema para mostrar exatamente o que instalar primeiro. Todos os instaladores da Beta v0.x são gratuitos; a partir da v1.0, haverá plano gratuito limitado e versão paga.",
      dlBridgeServer: "Seu Mac (Servidor)",
      dlBridgeClient: "Cliente selecionado",
      dlPickLabel: "Usando outro aparelho? Escolha o sistema:",
      dlDetectedMsg: "Detectamos {os} neste aparelho. O instalador certo já está em destaque abaixo.",
      dlRoleHereServer: "Passo 1 · Este aparelho é o Servidor",
      dlRoleHereClient: "Passo 1 · Este aparelho é o Cliente",
      dlRoleOtherServer: "Passo 2 · Instale também no seu Mac",
      dlRoleOtherClient: "Passo 2 · Escolha onde receber as janelas",
      dlSelectedTag: "Selecionado",
      dlYourSystem: "Seu sistema",
      dlAvailable: "Beta gratuita",
      dlSideload: "Sideload",
      dlShaLabel: "Verificar integridade:",
      dlAllReleases: "Histórico de releases",
      dlNotices: "Avisos de licença",
      dlSizePending: "Versão mais recente disponível no GitHub Releases",
      dlUnsigned: "IPA não assinado",
      dlOtherPickTitle: "Instale o cliente no outro aparelho",
      dlOtherPickBody: "Depois de abrir o Hermes no Mac, selecione acima Ubuntu, Windows, Android ou iOS para baixar o app cliente.",
      dlMacNeedTitle: "E no seu Mac, instale o Servidor",
      dlMacNeedBody: "O Mac é sempre quem envia as janelas. Sem o servidor instalado nele, o cliente não tem apps para abrir.",
      dlMacBtn: "Baixar Servidor macOS (.dmg)",
      dlClientQuickBtn: "Escolher Ubuntu (.deb)",
      platformCopy: {
        macos: {
          title: "Servidor macOS (.dmg)",
          body: "Versão universal para Apple Silicon e Intel. É o anfitrião que compartilha seus apps com os clientes na LAN.",
          btn: "Baixar para macOS (.dmg)",
          steps: [
            "Abra o .dmg e arraste o Hermes para Aplicativos.",
            "Conceda Gravação de Tela e Acessibilidade na primeira execução."
          ]
        },
        linux: {
          title: "Cliente Ubuntu / Debian (.deb)",
          body: "Janelas nativas, ícone na bandeja e Hermes Spotlight integrado ao seu desktop Linux.",
          btn: "Baixar para Ubuntu (.deb)",
          steps: [
            "Instale o pacote .deb com a loja de apps ou dpkg -i.",
            "Abra o Hermes e conecte ao seu Mac na mesma rede Wi-Fi ou cabo."
          ],
          extra: "+ Extensão GNOME Spaces opcional (.zip)"
        },
        windows: {
          title: "Cliente Windows (.exe)",
          body: "Apps do Mac abertos como janelas nativas do Windows x64, com ícone na bandeja e Spotlight em Alt+Space.",
          btn: "Baixar para Windows (.exe)",
          steps: [
            "Execute o instalador .exe e conclua o assistente.",
            "O Hermes inicia na bandeja pronto para localizar seu Mac."
          ]
        },
        android: {
          title: "Cliente Android (.apk)",
          body: "Acesse seus apps do Mac no celular ou tablet pela rede local, com ajuste automático de orientação.",
          btn: "Baixar para Android (.apk)",
          steps: [
            "Abra o .apk e permita a instalação de apps externos quando solicitado.",
            "Conecte na mesma rede local do Mac."
          ]
        },
        ios: {
          title: "Cliente iOS / iPadOS (.ipa)",
          body: "Pacote não assinado para sideload via AltStore ou Sideloadly (ainda fora da App Store).",
          btn: "Baixar para iOS (.ipa)",
          steps: [
            "Envie o arquivo .ipa para o AltStore ou Sideloadly no seu computador.",
            "Após instalar, confie no perfil em Ajustes e conecte na LAN."
          ]
        }
      },
      roadH2: "Para onde o Hermes vai agora.",
      r1t: "Polir a ponte",
      r1p: "Latência, moldura das janelas, clipboard e reconexão reforçados pelo uso real.",
      r2t: "Versões assinadas",
      r2p: "Notarização no macOS e instaladores assinados para eliminar avisos do sistema.",
      r3t: "Mais pacotes Linux",
      r3p: "Empacotamento .rpm e outras distros ao lado do .deb.",
      r4t: "Lançamento v1.0 (freemium)",
      r4p: "Versão gratuita mantida com recursos essenciais limitados e plano pago com todos os recursos avançados.",
      ecoH2: "Hermes é uma peça de um universo maior.",
      ecoP: "No THEROVERSE, cada produto resolve uma parte real do caminho. O Hermes é o mensageiro: atravessa a rede local e leva as janelas do seu Mac para onde você estiver.",
      ecoButton: "Explorar o THEROVERSE",
      authorYears: "anos",
      authorBuilding: "construindo software",
      authorH2: "Construído por quem vive entre dois sistemas.",
      authorBioBefore: "Sou ",
      authorBioAfter: ", arquiteto de software sênior e DevOps Engineer. Trabalho com TypeScript, Python, Kubernetes e IA aplicada a produtos reais, do código à cultura de entrega.",
      authorStory: "O Hermes nasceu da vontade de eliminar fricção entre o Mac e todo o resto. Em vez de trocar de máquina para abrir um app, a janela atravessa a rede local e chega até você.",
      authorPortfolio: "Currículo e portfólio",
      communityH2: "Ajude o Hermes a voar mais longe.",
      starH3: "Deixe uma estrela no GitHub",
      starP: "Estrelas ajudam mais desenvolvedores a descobrirem o Hermes e acompanham cada nova release pública.",
      starButton: "Deixar uma estrela no GitHub",
      starSmall: "use-hermes/use-hermes.github.io · releases oficiais",
      newsH3: "Receba as novidades por e-mail",
      newsP: "Um e-mail apenas quando sair recurso novo ou aviso importante, incluindo a chegada da v1.0. Sem spam.",
      newsEmailLabel: "Seu e-mail",
      newsPlaceholder: "voce@exemplo.com",
      newsButton: "Quero receber",
      newsSmallBefore: "Cadastro opcional salvo no serviço do projeto. Leia nossa ",
      newsPrivacyLink: "Política de Privacidade",
      newsSmallAfter: ".",
      newsFooter: "Newsletter",
      newsInvalid: "Confira o e-mail e tente de novo.",
      newsSending: "Cadastrando...",
      newsOk: "Pronto! Você vai receber as novidades do Hermes.",
      newsAlready: "Esse e-mail já está cadastrado. Obrigado!",
      newsError: "Não consegui cadastrar agora. Tente de novo em instantes.",
      newsSoon: "O cadastro está quase pronto. Enquanto isso, deixe uma estrela no GitHub.",
      supportH2: "Apoie o Hermes",
      supportP: "O Hermes está gratuito durante a Beta v0.x e manterá uma versão gratuita limitada após a v1.0 (com plano pago completo). Se o app te ajudou hoje, você pode apoiar o desenvolvimento com um Pix voluntário de qualquer valor. O Pix é uma contribuição espontânea e não equivale à compra antecipada de licença.",
      supportHow: "Aponte a câmera do app do banco para o QR ou copie o código Pix:",
      supportCopy: "Copiar Pix (copia e cola)",
      supportCopied: "Pix copiado!",
      supportCopyFail: "Selecione o código acima e copie",
      supportKey: "Chave Pix aleatória:",
      supportThanks: "Você escolhe o valor no app do banco. Obrigado!",
      supportQrAlt: "QR Code Pix para apoiar o Hermes",
      privacy: "Privacidade",
      terms: "Termos de Uso",
      releases: "Versões",
      license: "Avisos de licença",
      footerBefore: "Feito por ",
      footerAfter: ". Seu Mac, em cada janela.",
      primaryHero: {
        macos: "Baixar Servidor macOS (.dmg)",
        linux: "Baixar para Ubuntu (.deb)",
        windows: "Baixar para Windows (.exe)",
        android: "Baixar para Android (.apk)",
        ios: "Baixar para iOS (.ipa)"
      },
      secondaryMac: "Baixar Servidor macOS (.dmg)",
      secondaryLinux: "Baixar para Ubuntu (.deb)"
    },
    en: {
      title: "Hermes: run your Mac apps anywhere, like native windows",
      description: "Hermes streams individual macOS windows to Ubuntu, Windows, Android and iOS on your LAN. Free Beta (v0.x); freemium starting v1.0.",
      brandHome: "Hermes home",
      langLabel: "Language",
      navFeatures: "Features",
      navHow: "How It Works",
      navDownload: "Download",
      navCommunity: "Community",
      navSupport: "Support",
      navStar: "Star",
      starAria: "Star Hermes on GitHub",
      badge: "Free Beta (v0.x) · Freemium from v1.0 · Local LAN",
      h1a: "Run your Mac apps anywhere.",
      h1b: "Like they're native.",
      sub: "Hermes streams individual macOS windows with Retina sharpness, native controls, shared clipboard, and instant Spotlight launch. No clunky full-desktop remote sessions.",
      betaStrong: "Beta phase (v0.x):",
      betaText: "every feature is free during active development. Starting at v1.0, Hermes will offer a limited free tier alongside a full paid version.",
      betaTerms: "Read Terms of Use",
      heroNote: "One app, automatic role: macOS is always the server, every other device is a client. Latest release",
      onGithub: "on GitHub",
      stageAria: "Animation showing Hermes opening Xcode from a Mac as a native window on another computer with bidirectional files and clipboard",
      stageCaption: "Search in Spotlight, click once, and the Mac window arrives on your screen with synced files and clipboard.",
      featuresH2: "Individual windows, not a whole remote desktop.",
      f1t: "Per-window native streaming",
      f1p: "Each macOS app opens in its own native window with Retina 2x capture, crisp scaling, and bidirectional minimize, maximize, and resize.",
      f2t: "Hermes Spotlight",
      f2p: "launches Mac apps, local apps, URLs, calculator results, and terminal commands (Mac or client) from one fast launcher.",
      f3t: "Shared clipboard",
      f3p: "Copy text, screenshots, images, and files between Mac and client, with per-direction privacy toggles.",
      f4t: "Direct file sharing",
      f4p: "Drag and drop files between devices, with persistent transfer history and one-click folder open.",
      f5t: "Auto-reconnect on LAN",
      f5p: "Hermes discovers your Mac on your local network with zero setup and reconnects to your last server on launch.",
      f6t: "Privacy and local network",
      f6p: "Direct peer-to-peer streaming on your LAN. No cloud relays, no required accounts, and no telemetry during the Beta.",
      f7t: "Simultaneous audio",
      f7p: "Hear Mac audio alongside local audio on desktop or mobile, with independent volume control and no interruptions.",
      f8t: "Multi-monitor edge KVM",
      f8p: "Arrange displays and move cursor, scroll, and keyboard to your Mac on Ubuntu (X11 and Wayland InputCapture) and Windows.",
      f9t: "Shared removable drives",
      f9p: "Share USB drives both ways over authenticated WebDAV, opt-in and read-only by default, with OS system disks always blocked.",
      howH2: "Three steps to your Mac on another device.",
      s1t: "1. Install on Mac (Server)",
      s1p: "Universal build for Apple Silicon and Intel. On first launch, grant Screen Recording and Accessibility in System Settings.",
      s2t: "2. Install on your other device (Client)",
      s2p: "Ubuntu/Debian, Windows, Android, or iOS/iPadOS via sideload. Clients find your Mac automatically on the local network.",
      s3t: "3. Press Alt+Space and work",
      s3p: "Pick any Mac app and it opens as a native window right beside your local apps.",
      dlH2: "Download Hermes",
      dlSub: "We detect your OS to show the exact installer you need first. Every Beta v0.x installer is free; from v1.0, a limited free tier and a full paid tier will launch.",
      dlBridgeServer: "Your Mac (Server)",
      dlBridgeClient: "Selected client",
      dlPickLabel: "On a different device? Choose an OS:",
      dlDetectedMsg: "We detected {os} on this device. The right installer is highlighted below.",
      dlRoleHereServer: "Step 1 · This device is the Server",
      dlRoleHereClient: "Step 1 · This device is the Client",
      dlRoleOtherServer: "Step 2 · Also install on your Mac",
      dlRoleOtherClient: "Step 2 · Pick where windows open",
      dlSelectedTag: "Selected",
      dlYourSystem: "Your system",
      dlAvailable: "Free Beta",
      dlSideload: "Sideload",
      dlShaLabel: "Verify integrity:",
      dlAllReleases: "Release history",
      dlNotices: "Third-Party Notices",
      dlSizePending: "Latest build available on GitHub Releases",
      dlUnsigned: "Unsigned IPA",
      dlOtherPickTitle: "Install the client on your other device",
      dlOtherPickBody: "After opening Hermes on your Mac, pick Ubuntu, Windows, Android, or iOS above to grab the client app.",
      dlMacNeedTitle: "And on your Mac, install the Server",
      dlMacNeedBody: "Your Mac always hosts and sends windows. Without the server running there, clients have no apps to open.",
      dlMacBtn: "Download macOS Server (.dmg)",
      dlClientQuickBtn: "Pick Ubuntu (.deb)",
      platformCopy: {
        macos: {
          title: "macOS Server (.dmg)",
          body: "Universal build for Apple Silicon and Intel. The host that shares your Mac apps on the LAN.",
          btn: "Download for macOS (.dmg)",
          steps: [
            "Open the .dmg and drag Hermes into Applications.",
            "Grant Screen Recording and Accessibility on first run."
          ]
        },
        linux: {
          title: "Ubuntu / Debian Client (.deb)",
          body: "Native windows, tray icon, and Hermes Spotlight built right into your Linux desktop.",
          btn: "Download for Ubuntu (.deb)",
          steps: [
            "Install the .deb package via your software app or dpkg -i.",
            "Open Hermes and connect to your Mac on the same network."
          ],
          extra: "+ Optional GNOME Spaces extension (.zip)"
        },
        windows: {
          title: "Windows Client (.exe)",
          body: "Mac apps as native Windows x64 windows, with tray icon and Alt+Space Spotlight.",
          btn: "Download for Windows (.exe)",
          steps: [
            "Run the .exe installer and finish the wizard.",
            "Hermes launches in the tray ready to discover your Mac."
          ]
        },
        android: {
          title: "Android Client (.apk)",
          body: "Use your Mac apps on phone or tablet over your LAN, with automatic orientation fit.",
          btn: "Download for Android (.apk)",
          steps: [
            "Open the .apk and allow external installation when prompted.",
            "Connect on the same local network as your Mac."
          ]
        },
        ios: {
          title: "iOS / iPadOS Client (.ipa)",
          body: "Unsigned package for sideloading with AltStore or Sideloadly (not yet on the App Store).",
          btn: "Download for iOS (.ipa)",
          steps: [
            "Load the .ipa into AltStore or Sideloadly from your computer.",
            "Trust the profile in Settings and connect over your LAN."
          ]
        }
      },
      roadH2: "Where Hermes flies next.",
      r1t: "Polish the bridge",
      r1p: "Latency, window chrome, clipboard, and reconnect hardening from real-world use.",
      r2t: "Signed builds",
      r2p: "macOS notarization and signed installers so first launch has no scary warnings.",
      r3t: "More Linux packages",
      r3p: ".rpm packaging and other distros alongside .deb.",
      r4t: "v1.0 launch (freemium)",
      r4p: "Limited free tier stays available, joined by a paid tier with all advanced features.",
      ecoH2: "Hermes is one piece of a larger universe.",
      ecoP: "In THEROVERSE, every product solves a practical part of the journey. Hermes is the messenger that carries your Mac windows across your local network.",
      ecoButton: "Explore THEROVERSE",
      authorYears: "years",
      authorBuilding: "building software",
      authorH2: "Built by someone who lives between two systems.",
      authorBioBefore: "I'm ",
      authorBioAfter: ", a senior software architect and DevOps Engineer working with TypeScript, Python, Kubernetes, and applied AI, from code to delivery culture.",
      authorStory: "Hermes started from the drive to remove friction between macOS and everything else. Instead of switching machines for one app, the window comes to you.",
      authorPortfolio: "Résumé & portfolio",
      communityH2: "Help Hermes fly further.",
      starH3: "Star on GitHub",
      starP: "Stars help more developers discover Hermes and follow every public release.",
      starButton: "Star on GitHub",
      starSmall: "use-hermes/use-hermes.github.io · official releases",
      newsH3: "Get updates by email",
      newsP: "One email only when a major feature or notice lands, including the v1.0 launch. No spam.",
      newsEmailLabel: "Your email",
      newsPlaceholder: "you@example.com",
      newsButton: "Sign me up",
      newsSmallBefore: "Optional sign-up stored by the project service. Read our ",
      newsPrivacyLink: "Privacy Policy",
      newsSmallAfter: ".",
      newsFooter: "Newsletter",
      newsInvalid: "Check your email and try again.",
      newsSending: "Signing you up...",
      newsOk: "Done! You will receive Hermes updates by email.",
      newsAlready: "That email is already subscribed. Thank you!",
      newsError: "Could not subscribe right now. Please try again shortly.",
      newsSoon: "Sign-ups are almost ready. Meanwhile, star Hermes on GitHub.",
      supportH2: "Support Hermes",
      supportP: "Hermes is free during Beta v0.x and will keep a limited free tier after v1.0 (alongside a full paid tier). If the app helps you today, you can leave a voluntary Pix tip of any amount. Pix is a spontaneous donation and is not an advance license purchase.",
      supportHow: "Scan the QR code with your banking app or copy the Pix code:",
      supportCopy: "Copy Pix code",
      supportCopied: "Pix code copied!",
      supportCopyFail: "Select the code above and copy it",
      supportKey: "Random Pix key:",
      supportThanks: "You pick the amount in your banking app. Thank you!",
      supportQrAlt: "Pix QR code to support Hermes",
      privacy: "Privacy",
      terms: "Terms of Use",
      releases: "Releases",
      license: "Third-Party Notices",
      footerBefore: "Built by ",
      footerAfter: ". Your Mac, in every window.",
      primaryHero: {
        macos: "Download macOS Server (.dmg)",
        linux: "Download for Ubuntu (.deb)",
        windows: "Download for Windows (.exe)",
        android: "Download for Android (.apk)",
        ios: "Download for iOS (.ipa)"
      },
      secondaryMac: "Download macOS Server (.dmg)",
      secondaryLinux: "Download for Ubuntu (.deb)"
    },
    es: {
      title: "Hermes: ejecuta las apps de tu Mac en cualquier lugar, como ventanas nativas",
      description: "Hermes transmite ventanas individuales de macOS a Ubuntu, Windows, Android e iOS en tu red local. Beta gratuita (v0.x); modelo freemium desde la v1.0.",
      brandHome: "Inicio de Hermes",
      langLabel: "Idioma",
      navFeatures: "Funciones",
      navHow: "Cómo funciona",
      navDownload: "Descargar",
      navCommunity: "Comunidad",
      navSupport: "Apoyar",
      navStar: "Estrella",
      starAria: "Dejar una estrella en GitHub",
      badge: "Beta gratuita (v0.x) · Freemium desde v1.0 · Red local",
      h1a: "Ejecuta las apps de tu Mac en cualquier lugar.",
      h1b: "Como si fueran nativas.",
      sub: "Hermes transmite ventanas individuales de macOS con nitidez Retina, controles nativos, portapapeles compartido y apertura rápida con Spotlight. Sin sesiones torpes de escritorio completo.",
      betaStrong: "Fase Beta (v0.x):",
      betaText: "todas las funciones están disponibles gratis durante el desarrollo. Desde la v1.0 habrá una versión gratuita con funciones limitadas y una versión de pago completa.",
      betaTerms: "Leer Términos de Uso",
      heroNote: "Una sola app, rol automático: macOS siempre es el servidor, cualquier otro dispositivo es cliente. Última versión",
      onGithub: "en GitHub",
      stageAria: "Animación de Hermes abriendo Xcode desde un Mac como ventana nativa en otro equipo con archivos y portapapeles bidireccionales",
      stageCaption: "Busca en Spotlight, haz clic y la ventana del Mac llega a tu pantalla con archivos y portapapeles sincronizados.",
      featuresH2: "Ventanas individuales, no un escritorio remoto completo.",
      f1t: "Transmisión nativa por ventana",
      f1p: "Cada app de macOS abre en su propia ventana nativa con captura Retina 2x, escala nítida y minimizar, maximizar y redimensionar en ambos sentidos.",
      f2t: "Hermes Spotlight",
      f2p: "abre apps del Mac, apps locales, URLs, calculadora y comandos de terminal (Mac o cliente) desde un lanzador rápido.",
      f3t: "Portapapeles compartido",
      f3p: "Copia texto, capturas, imágenes y archivos entre el Mac y el cliente, con controles de privacidad por dirección.",
      f4t: "Compartir archivos directamente",
      f4p: "Arrastra y suelta archivos entre dispositivos, con historial persistente y apertura de carpeta en un clic.",
      f5t: "Reconexión automática en LAN",
      f5p: "Hermes encuentra tu Mac en la red local sin configuración compleja y se reconecta al último servidor al abrir.",
      f6t: "Privacidad y red local",
      f6p: "Transmisión directa punto a punto en tu LAN. Sin relés en la nube, sin cuentas obligatorias y sin telemetría en la Beta.",
      f7t: "Audio simultáneo",
      f7p: "Escucha el audio del Mac junto con el audio local en escritorio o móvil, con volumen independiente y sin cortes.",
      f8t: "KVM multimonitor por borde",
      f8p: "Organiza tus pantallas y mueve cursor, scroll y teclado al Mac en Ubuntu (X11 y Wayland InputCapture) y Windows.",
      f9t: "Discos y USB compartidos",
      f9p: "Comparte memorias USB en ambos sentidos vía WebDAV autenticado, opt-in y solo lectura por defecto, bloqueando discos del sistema.",
      howH2: "Tres pasos hasta tu Mac en otro dispositivo.",
      s1t: "1. Instala en el Mac (Servidor)",
      s1p: "Versión universal para Apple Silicon e Intel. En el primer inicio, autoriza Grabación de pantalla y Accesibilidad en Ajustes.",
      s2t: "2. Instala en el otro dispositivo (Cliente)",
      s2p: "Ubuntu/Debian, Windows, Android o iOS/iPadOS mediante sideload. Los clientes encuentran tu Mac automáticamente en la LAN.",
      s3t: "3. Pulsa Alt+Space y trabaja",
      s3p: "Elige cualquier app del Mac y se abrirá como ventana nativa junto a tus programas locales.",
      dlH2: "Descarga Hermes",
      dlSub: "Detectamos tu sistema para mostrarte exactamente qué instalar primero. Todos los instaladores de la Beta v0.x son gratuitos; desde la v1.0 habrá plan gratuito limitado y versión de pago.",
      dlBridgeServer: "Tu Mac (Servidor)",
      dlBridgeClient: "Cliente seleccionado",
      dlPickLabel: "¿Usas otro dispositivo? Elige el sistema:",
      dlDetectedMsg: "Detectamos {os} en este dispositivo. El instalador adecuado está destacado abajo.",
      dlRoleHereServer: "Paso 1 · Este equipo es el Servidor",
      dlRoleHereClient: "Paso 1 · Este equipo es el Cliente",
      dlRoleOtherServer: "Paso 2 · Instala también en tu Mac",
      dlRoleOtherClient: "Paso 2 · Elige dónde recibir las ventanas",
      dlSelectedTag: "Seleccionado",
      dlYourSystem: "Tu sistema",
      dlAvailable: "Beta gratuita",
      dlSideload: "Sideload",
      dlShaLabel: "Verificar integridad:",
      dlAllReleases: "Historial de releases",
      dlNotices: "Avisos de licencia",
      dlSizePending: "Última versión disponible en GitHub Releases",
      dlUnsigned: "IPA sin firmar",
      dlOtherPickTitle: "Instala el cliente en el otro dispositivo",
      dlOtherPickBody: "Después de abrir Hermes en el Mac, elige arriba Ubuntu, Windows, Android o iOS para bajar la app cliente.",
      dlMacNeedTitle: "Y en tu Mac, instala el Servidor",
      dlMacNeedBody: "El Mac siempre envía las ventanas. Sin el servidor allí, el cliente no tendrá apps para abrir.",
      dlMacBtn: "Descargar Servidor macOS (.dmg)",
      dlClientQuickBtn: "Elegir Ubuntu (.deb)",
      platformCopy: {
        macos: {
          title: "Servidor macOS (.dmg)",
          body: "Versión universal para Apple Silicon e Intel. El anfitrión que comparte tus apps del Mac en la LAN.",
          btn: "Descargar para macOS (.dmg)",
          steps: [
            "Abre el .dmg y arrastra Hermes a Aplicaciones.",
            "Concede Grabación de pantalla y Accesibilidad en el primer inicio."
          ]
        },
        linux: {
          title: "Cliente Ubuntu / Debian (.deb)",
          body: "Ventanas nativas, icono en la bandeja y Hermes Spotlight integrado en tu escritorio Linux.",
          btn: "Descargar para Ubuntu (.deb)",
          steps: [
            "Instala el paquete .deb con la tienda o dpkg -i.",
            "Abre Hermes y conéctate a tu Mac en la misma red local."
          ],
          extra: "+ Extensión GNOME Spaces opcional (.zip)"
        },
        windows: {
          title: "Cliente Windows (.exe)",
          body: "Apps del Mac como ventanas nativas de Windows x64, con bandeja y Spotlight en Alt+Space.",
          btn: "Descargar para Windows (.exe)",
          steps: [
            "Ejecuta el instalador .exe y completa el asistente.",
            "Hermes inicia en la bandeja listo para encontrar tu Mac."
          ]
        },
        android: {
          title: "Cliente Android (.apk)",
          body: "Usa tus apps del Mac en teléfono o tablet por tu LAN, con ajuste automático de orientación.",
          btn: "Descargar para Android (.apk)",
          steps: [
            "Abre el .apk y permite la instalación externa cuando se solicite.",
            "Conéctate a la misma red local que tu Mac."
          ]
        },
        ios: {
          title: "Cliente iOS / iPadOS (.ipa)",
          body: "Paquete sin firmar para sideload con AltStore o Sideloadly (aún fuera de la App Store).",
          btn: "Descargar para iOS (.ipa)",
          steps: [
            "Carga el archivo .ipa en AltStore o Sideloadly.",
            "Confía en el perfil en Ajustes y conéctate a tu LAN."
          ]
        }
      },
      roadH2: "Hacia dónde vuela Hermes ahora.",
      r1t: "Pulir el puente",
      r1p: "Latencia, marco de ventanas, portapapeles y reconexión reforzados por el uso real.",
      r2t: "Versiones firmadas",
      r2p: "Notarización en macOS e instaladores firmados para eliminar avisos del sistema.",
      r3t: "Más paquetes Linux",
      r3p: "Paquetes .rpm y otras distribuciones junto al .deb.",
      r4t: "Lanzamiento v1.0 (freemium)",
      r4p: "Se mantiene un plan gratuito limitado junto a un plan de pago con todas las funciones avanzadas.",
      ecoH2: "Hermes es una pieza de un universo mayor.",
      ecoP: "En THEROVERSE cada producto resuelve una parte real del camino. Hermes es el mensajero que lleva las ventanas de tu Mac por tu red local.",
      ecoButton: "Explorar THEROVERSE",
      authorYears: "años",
      authorBuilding: "construyendo software",
      authorH2: "Construido por quien vive entre dos sistemas.",
      authorBioBefore: "Soy ",
      authorBioAfter: ", arquitecto de software sénior y DevOps Engineer. Trabajo con TypeScript, Python, Kubernetes e IA aplicada a productos reales.",
      authorStory: "Hermes nació para eliminar fricción entre macOS y el resto de tus equipos. En vez de cambiar de máquina, la ventana llega hasta ti.",
      authorPortfolio: "Currículum y portafolio",
      communityH2: "Ayuda a Hermes a volar más lejos.",
      starH3: "Deja una estrella en GitHub",
      starP: "Las estrellas ayudan a que más desarrolladores descubran Hermes y sigan cada nueva versión.",
      starButton: "Dejar una estrella en GitHub",
      starSmall: "use-hermes/use-hermes.github.io · releases oficiales",
      newsH3: "Recibe novedades por correo",
      newsP: "Un correo solo cuando salga una función nueva o aviso importante, incluida la v1.0. Sin spam.",
      newsEmailLabel: "Tu correo",
      newsPlaceholder: "tu@ejemplo.com",
      newsButton: "Quiero recibirlo",
      newsSmallBefore: "Registro opcional guardado por el servicio del proyecto. Lee nuestra ",
      newsPrivacyLink: "Política de Privacidad",
      newsSmallAfter: ".",
      newsFooter: "Newsletter",
      newsInvalid: "Revisa tu correo e inténtalo de nuevo.",
      newsSending: "Registrando...",
      newsOk: "¡Listo! Recibirás las novedades de Hermes.",
      newsAlready: "Ese correo ya está registrado. ¡Gracias!",
      newsError: "No pude registrarte ahora. Inténtalo de nuevo en unos instantes.",
      newsSoon: "El registro está casi listo. Mientras tanto, deja una estrella en GitHub.",
      supportH2: "Apoya a Hermes",
      supportP: "Hermes es gratuito durante la Beta v0.x y mantendrá una versión gratuita limitada tras la v1.0 (junto a un plan de pago completo). Si te ayuda hoy, puedes apoyar el desarrollo con un Pix voluntario. Pix es una donación espontánea y no equivale a una compra anticipada de licencia.",
      supportHow: "Escanea el QR con la app de tu banco o copia el código Pix:",
      supportCopy: "Copiar código Pix",
      supportCopied: "¡Código Pix copiado!",
      supportCopyFail: "Selecciona el código de arriba y cópialo",
      supportKey: "Clave Pix aleatoria:",
      supportThanks: "Tú eliges el valor en la app de tu banco. ¡Gracias!",
      supportQrAlt: "Código QR Pix para apoyar a Hermes",
      privacy: "Privacidad",
      terms: "Términos de Uso",
      releases: "Versiones",
      license: "Avisos de licencia",
      footerBefore: "Hecho por ",
      footerAfter: ". Tu Mac, en cada ventana.",
      primaryHero: {
        macos: "Descargar Servidor macOS (.dmg)",
        linux: "Descargar para Ubuntu (.deb)",
        windows: "Descargar para Windows (.exe)",
        android: "Descargar para Android (.apk)",
        ios: "Descargar para iOS (.ipa)"
      },
      secondaryMac: "Descargar Servidor macOS (.dmg)",
      secondaryLinux: "Descargar para Ubuntu (.deb)"
    }
  };

  function detectOS() {
    var ua = navigator.userAgent || "";
    var platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
    var touchMac = /Mac/.test(platform) && navigator.maxTouchPoints > 1;
    if (/Android/i.test(ua)) return "android";
    if (/iPhone|iPad|iPod/i.test(ua) || touchMac) return "ios";
    if (/Win/i.test(platform) || /Windows/i.test(ua)) return "windows";
    if (/Mac/i.test(platform) || /Macintosh|Mac OS X/i.test(ua)) return "macos";
    if (/Linux|X11/i.test(platform) || /Linux/i.test(ua)) return "linux";
    return null;
  }

  var OS_NAME = { macos: "macOS", linux: "Ubuntu/Linux", windows: "Windows", android: "Android", ios: "iOS" };
  var detectedOs = detectOS();
  var selectedOs = detectedOs || "linux";
  var lang = window.HermesI18n.initialLang();
  var assetUrls = {};
  var assetFiles = {};

  function humanSize(bytes) {
    if (!bytes) return "";
    var mb = bytes / (1024 * 1024);
    return mb >= 1 ? mb.toFixed(1) + " MB" : Math.round(bytes / 1024) + " KB";
  }

  function renderDownloadWizard() {
    var t = I18N[lang];
    var meta = PLATFORMS[selectedOs] || PLATFORMS.linux;
    var pCopy = t.platformCopy[selectedOs];
    var isIos = selectedOs === "ios";
    var isDetected = detectedOs === selectedOs;

    document.querySelectorAll(".os-tab").forEach(function (tab) {
      var osKey = tab.getAttribute("data-os-tab");
      tab.setAttribute("aria-selected", osKey === selectedOs ? "true" : "false");
      var dot = tab.querySelector(".tab-dot");
      if (dot) dot.hidden = osKey !== detectedOs;
    });

    var bridgeClientLabel = document.getElementById("bridge-client-label");
    if (bridgeClientLabel) {
      bridgeClientLabel.textContent = selectedOs === "macos" ? t.dlBridgeClient : OS_NAME[selectedOs] || meta.icon;
    }

    var roleEl = document.getElementById("dl-primary-role");
    var pillEl = document.getElementById("dl-primary-pill");
    var titleEl = document.getElementById("dl-primary-title");
    var bodyEl = document.getElementById("dl-primary-body");
    var stepsEl = document.getElementById("dl-primary-steps");
    var btnEl = document.getElementById("dl-primary-btn");
    var fileEl = document.getElementById("dl-primary-file");
    var extraEl = document.getElementById("dl-primary-extra");

    if (roleEl) roleEl.textContent = meta.role === "server" ? t.dlRoleHereServer : t.dlRoleHereClient;
    if (pillEl) {
      pillEl.textContent = isIos ? t.dlSideload : (isDetected ? t.dlYourSystem + " · " + t.dlAvailable : t.dlAvailable);
      pillEl.className = "pill " + (isIos ? "warn" : (isDetected ? "your-system" : "ok"));
    }
    if (titleEl) titleEl.textContent = pCopy.title;
    if (bodyEl) bodyEl.textContent = pCopy.body;
    if (stepsEl) {
      stepsEl.innerHTML = "";
      (pCopy.steps || []).forEach(function (line) {
        var li = document.createElement("li");
        li.textContent = line;
        stepsEl.appendChild(li);
      });
    }
    if (btnEl) {
      btnEl.textContent = pCopy.btn;
      btnEl.href = assetUrls[meta.asset] || LATEST;
    }
    if (fileEl) {
      var f = assetFiles[meta.asset];
      if (f) {
        fileEl.textContent = f.name + " · " + humanSize(f.size) + (isIos ? " · " + t.dlUnsigned : "");
      } else {
        fileEl.textContent = t.dlSizePending;
      }
    }
    if (extraEl) {
      if (pCopy.extra) {
        extraEl.textContent = pCopy.extra;
        extraEl.href = assetUrls.gnome || LATEST;
        extraEl.hidden = false;
      } else {
        extraEl.hidden = true;
      }
    }

    var compRole = document.getElementById("dl-comp-role");
    var compTitle = document.getElementById("dl-comp-title");
    var compBody = document.getElementById("dl-comp-body");
    var compBtn = document.getElementById("dl-comp-btn");
    var compFile = document.getElementById("dl-comp-file");

    if (selectedOs === "macos") {
      if (compRole) compRole.textContent = t.dlRoleOtherClient;
      if (compTitle) compTitle.textContent = t.dlOtherPickTitle;
      if (compBody) compBody.textContent = t.dlOtherPickBody;
      if (compBtn) {
        compBtn.textContent = t.dlClientQuickBtn;
        compBtn.href = "#download";
        compBtn.setAttribute("data-switch-os", "linux");
      }
      if (compFile) compFile.textContent = "";
    } else {
      if (compRole) compRole.textContent = t.dlRoleOtherServer;
      if (compTitle) compTitle.textContent = t.dlMacNeedTitle;
      if (compBody) compBody.textContent = t.dlMacNeedBody;
      if (compBtn) {
        compBtn.textContent = t.dlMacBtn;
        compBtn.href = assetUrls.dmg || LATEST;
        compBtn.removeAttribute("data-switch-os");
      }
      if (compFile) {
        var dm = assetFiles.dmg;
        compFile.textContent = dm ? dm.name + " · " + humanSize(dm.size) : t.dlSizePending;
      }
    }
  }

  function applyHeroButtons() {
    var t = I18N[lang];
    var heroOs = detectedOs || "linux";
    var heroMeta = PLATFORMS[heroOs];
    var primary = document.getElementById("primary-download");
    var secondary = document.getElementById("secondary-download");
    var nav = document.getElementById("nav-download");
    if (primary) {
      primary.href = assetUrls[heroMeta.asset] || LATEST;
      var pl = document.getElementById("primary-label");
      if (pl) pl.textContent = t.primaryHero[heroOs];
    }
    if (nav) nav.href = assetUrls[heroMeta.asset] || LATEST;
    if (secondary) {
      var secKey = heroOs === "macos" ? "deb" : "dmg";
      secondary.href = assetUrls[secKey] || LATEST;
      var sl = document.getElementById("secondary-label");
      if (sl) sl.textContent = heroOs === "macos" ? t.secondaryLinux : t.secondaryMac;
    }
    var note = document.getElementById("detected-note");
    if (note && detectedOs) {
      note.textContent = t.dlDetectedMsg.replace("{os}", OS_NAME[detectedOs]);
      note.hidden = false;
    }
    document.querySelectorAll("[data-asset='sha']").forEach(function (el) {
      el.href = assetUrls.sha || LATEST;
    });
  }

  function renderAll(nextLang) {
    lang = nextLang;
    window.HermesI18n.applyI18n(I18N[lang], lang);
    applyHeroButtons();
    renderDownloadWizard();
  }

  document.querySelectorAll(".os-tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      selectedOs = tab.getAttribute("data-os-tab");
      renderDownloadWizard();
    });
  });

  var compBtnEl = document.getElementById("dl-comp-btn");
  if (compBtnEl) {
    compBtnEl.addEventListener("click", function (ev) {
      var target = compBtnEl.getAttribute("data-switch-os");
      if (target) {
        ev.preventDefault();
        selectedOs = target;
        renderDownloadWizard();
      }
    });
  }

  window.HermesI18n.bindLangSwitcher(renderAll);
  renderAll(lang);

  // Pix copy-and-paste
  var pixCopy = document.getElementById("pix-copy");
  var pixCode = document.getElementById("pix-code");
  if (pixCopy && pixCode) {
    pixCopy.addEventListener("click", function () {
      var t = I18N[lang];
      function done(ok) { pixCopy.textContent = ok ? t.supportCopied : t.supportCopyFail; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(pixCode.textContent.trim()).then(
          function () { done(true); },
          function () { done(false); }
        );
      } else {
        done(false);
      }
    });
  }

  // Always resolve against the latest public release
  var MATCHERS = {
    deb: /\.deb$/i,
    dmg: /\.dmg$/i,
    exe: /\.exe$/i,
    apk: /\.apk$/i,
    ipa: /\.ipa$/i,
    gnome: /gnome.*\.zip$/i,
    sha: /^SHA256SUMS\.txt$/i
  };

  fetch("https://api.github.com/repos/" + REPO + "/releases/latest", {
    headers: { Accept: "application/vnd.github+json" }
  })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (rel) {
      if (rel.tag_name) {
        document.querySelectorAll("[data-version]").forEach(function (el) {
          el.textContent = rel.tag_name;
        });
      }
      if (rel.html_url) {
        document.querySelectorAll("[data-release-link]").forEach(function (el) { el.href = rel.html_url; });
      }
      (rel.assets || []).forEach(function (asset) {
        Object.keys(MATCHERS).forEach(function (key) {
          if (MATCHERS[key].test(asset.name) && !assetUrls[key]) {
            assetUrls[key] = asset.browser_download_url;
            assetFiles[key] = { name: asset.name, size: asset.size };
          }
        });
      });
      applyHeroButtons();
      renderDownloadWizard();
    })
    .catch(function () { /* fallback links remain /releases/latest */ });

  fetch("https://api.github.com/repos/" + REPO, {
    headers: { Accept: "application/vnd.github+json" }
  })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (repo) {
      if (typeof repo.stargazers_count === "number") {
        document.querySelectorAll(".stars-count").forEach(function (el) {
          el.textContent = "★ " + repo.stargazers_count;
          el.hidden = false;
        });
      }
    })
    .catch(function () { /* stars stay hidden */ });

  // Newsletter (serverless endpoint)
  var newsForm = document.getElementById("newsletter-form");
  if (newsForm) {
    newsForm.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var t = I18N[lang];
      var status = document.getElementById("newsletter-status");
      var emailEl = document.getElementById("newsletter-email");
      var submit = document.getElementById("newsletter-submit");
      var email = (emailEl.value || "").trim().toLowerCase();
      if (newsForm.elements.website && newsForm.elements.website.value) return;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        status.textContent = t.newsInvalid;
        emailEl.focus();
        return;
      }
      status.textContent = t.newsSending;
      submit.disabled = true;
      function finish(msg) { status.textContent = msg; submit.disabled = false; }
      fetch("https://newsletter.thero.live/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email, lang: lang })
      }).then(function (r) {
        if (r.ok) { finish(t.newsOk); newsForm.reset(); }
        else if (r.status === 503) { finish(t.newsSoon); }
        else { finish(t.newsError); }
      }).catch(function () { finish(t.newsError); });
    });
  }
})();
