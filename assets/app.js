// Hermes site: i18n pt-BR/en/es, OS detection for the primary download,
// and download buttons always resolved against the latest GitHub release.
(function () {
  "use strict";
  var REPO = "netovieira/hermes";
  var LATEST = "https://github.com/" + REPO + "/releases/latest";

  var I18N = {
    "pt-BR": {
      title: "Hermes — Rode os apps do seu Mac em qualquer lugar. Como se fossem nativos.",
      description: "O Hermes transmite janelas individuais do macOS para Ubuntu, Windows, Android e iOS como janelas nativas locais. Código aberto, GPLv3, só na rede local.",
      brandHome: "Início do Hermes", langLabel: "Idioma",
      navFeatures: "Recursos", navHow: "Como funciona", navDownload: "Download",
      badge: "Código aberto · GPLv3 · Servidor macOS + clientes nativos",
      h1a: "Rode os apps do seu Mac em qualquer lugar.", h1b: "Como se fossem nativos.",
      sub: "O Hermes transmite janelas individuais do macOS com nitidez Retina, controles de janela nativos, área de transferência compartilhada e abertura instantânea pelo Spotlight — sem sessões remotas desajeitadas de área de trabalho inteira.",
      heroNote: "Um app só, papel automático: o macOS é sempre o servidor, qualquer outro aparelho é cliente. Última versão",
      onGithub: "no GitHub", showcaseLabel: "Hermes rodando apps do macOS como janelas nativas do Ubuntu",
      activities: "Atividades", xcodeFoot: "Janela do macOS · controles nativos do Ubuntu · Retina 2x",
      safariP: "Seu Mac, em cada janela.", connected: "● Conectado · LAN · 4 ms",
      spotLabel: "Exemplo de busca do Hermes Spotlight", spotXcode: "App do Mac · abre como janela nativa",
      macApp: "App do Mac", files: "Arquivos", localApp: "App local do Ubuntu", calculator: "Calculadora",
      spotFoot: "Hermes Spotlight — apps do Mac + locais, um lançador só",
      featuresEyebrow: "Recursos principais", featuresH2: "Janelas, não áreas de trabalho.",
      f1t: "Transmissão nativa por janela", f1p: "Cada app do macOS abre na sua própria janela nativa, com captura Retina 2x, escala nítida e minimizar, maximizar e redimensionar nos dois sentidos.",
      f2p: "abre apps do Mac, apps locais, URLs, resultados de calculadora e comandos num lançador nativo rápido.",
      f3t: "Área de transferência compartilhada", f3p: "Copie texto, capturas, imagens e arquivos entre o Mac e o cliente, com controles de privacidade por direção.",
      f4t: "Compartilhamento direto de arquivos", f4p: "Arraste e solte arquivos entre aparelhos, com histórico persistente de transferências e abertura da pasta em um clique.",
      f5t: "Reconexão automática, LAN sem configuração", f5p: "O Hermes descobre seu Mac na rede local e reconecta ao último servidor ao abrir.",
      f6t: "Privacidade e rede local", f6p: "Transmissão direta ponto a ponto na sua LAN. Sem relés na nuvem, sem contas, 100% código aberto sob GPLv3 — audite, compile, distribua.",
      howEyebrow: "Como funciona", howH2: "Três passos até o seu Mac, em todo lugar.",
      s1t: "Instale o Hermes no macOS", s1p: "Versão universal para Apple Silicon e Intel. Na primeira abertura, conceda Gravação de Tela e Acessibilidade em Ajustes do Sistema → Privacidade e Segurança.",
      s2t: "Instale o Hermes no seu aparelho", s2p: "Ubuntu/Debian, Windows, Android ou iOS/iPadOS via sideload. O papel é automático — os clientes encontram seu Mac na LAN.",
      s3t: "Aperte Alt+Space", s3p: "Abra qualquer app do Mac direto no seu fluxo, como janela nativa ao lado dos seus apps locais.",
      dlEyebrow: "Plataformas e downloads", dlH2: "Baixe o Hermes",
      dlSub: "Todas as plataformas abaixo saem na última release do GitHub. Os links sempre apontam para os arquivos da versão mais nova; confira seu download com o",
      available: "Disponível",
      macT: "Servidor macOS", macP: "Universal — Apple Silicon + Intel. O anfitrião ao qual todo cliente se conecta.", dlDmg: "Baixar .dmg",
      linuxT: "Cliente Ubuntu / Debian", linuxP: "Janelas nativas, ícone na bandeja e Hermes Spotlight na sua área de trabalho.", dlDeb: "Baixar .deb",
      gnomeExtra: "+ Extensão GNOME Spaces opcional (.zip)",
      winT: "Cliente Windows", winP: "Apps do Mac como janelas nativas do Windows, x64.", dlExe: "Baixar .exe",
      androidT: "Cliente Android", androidP: "Seus apps do Mac no celular e no tablet, pela sua LAN.", dlApk: "Baixar .apk",
      iosT: "Cliente iOS / iPadOS", iosP: "IPA não assinado para AltStore / Sideloadly. Ainda não está na App Store — instale com os olhos abertos.", dlIpa: "Baixar .ipa",
      sourceT: "Compile do código-fonte", sourceP: "Livre como em liberdade. Clone, leia e compile você mesmo.", sourceSmall: "Notas da versão e checksums no GitHub",
      roadH2: "Para onde o Hermes voa agora.",
      r1t: "Polir a ponte", r1p: "Latência, moldura das janelas e reconexão reforçadas pelo uso real.",
      r2t: "Versões assinadas", r2p: "Notarização no macOS e instaladores assinados, para a primeira abertura ser sem graça.",
      r3t: "Mais pacotes Linux", r3p: ".rpm e companhia ao lado do .deb.",
      r4t: "Modo jogo", r4p: "Transmissão em tela cheia para jogos, depois que a ponte de janelas estiver provada.",
      ecoEyebrow: "Ecossistema THEROVERSE", ecoH2: "Hermes é uma peça de um universo maior.",
      ecoP: "No THEROVERSE, cada produto ocupa o seu lugar e resolve uma parte do caminho. O Hermes é o mensageiro: atravessa a rede local e leva as janelas do seu Mac para onde você estiver. Conheça as outras peças desse ecossistema.",
      ecoButton: "Explorar o THEROVERSE", ecoHere: "Você está aqui", ecoOpen: "Código aberto", ecoLocal: "Local primeiro", ecoCraft: "Feito para durar",
      authorYears: "anos", authorBuilding: "construindo software", authorEyebrow: "Código nascido de experiência real",
      authorH2: "Construído por quem vive entre dois sistemas.", authorBioBefore: "Sou ",
      authorBioAfter: ", arquiteto de software sênior e DevOps Engineer. Trabalho com TypeScript, Python, Kubernetes e IA aplicada a produtos reais — do código à cultura de entrega.",
      authorStory: "O Hermes nasceu da mesma vontade de eliminar fricção que move o THEROVERSE — só que apontada para a fronteira entre o Mac e todo o resto. Em vez de trocar de máquina para usar um app, o mensageiro atravessa a rede local e traz a janela até você.",
      authorPortfolio: "Currículo e portfólio",
      navSupport: "Apoie", supportEyebrow: "Apoie o projeto", supportH2: "Apoie o Hermes ☕",
      supportP: "O Hermes é gratuito, código aberto e feito por uma pessoa só. Se ele te ajudou a usar os apps do seu Mac onde você estiver, você pode apoiar o projeto com um Pix de qualquer valor — só se quiser, sem obrigação nenhuma. Nada do Hermes fica atrás de pagamento.",
      supportHow: "Aponte a câmera do app do banco para o QR ou use o Pix copia e cola:",
      supportCopy: "Copiar Pix (copia e cola)", supportCopied: "Pix copiado!", supportCopyFail: "Selecione o código acima e copie",
      supportKey: "Chave Pix aleatória:", supportThanks: "Você escolhe o valor no app do banco. Obrigado!",
      supportQrAlt: "QR Code Pix para apoiar o Hermes",
      navCommunity: "Comunidade", navStar: "Estrela", starAria: "Deixar uma estrela no GitHub",
      starButton: "Deixar uma estrela no GitHub", starNote: "É grátis, leva 5 segundos e ajuda mais gente a encontrar o Hermes.",
      communityEyebrow: "Comunidade", communityH2: "Ajude o Hermes a voar mais longe.",
      starH3: "Deixe uma estrela no GitHub",
      starP: "Estrelas são o sinal que o GitHub usa para mostrar um projeto para mais desenvolvedores. Se o Hermes te ajudou — ou se você quer ver ele crescer — favorite o repositório. É o apoio mais rápido que existe.",
      starSmall: "netovieira/hermes · código aberto GPLv3",
      newsH3: "Receba as novidades por e-mail",
      newsP: "Um e-mail só quando sair feature nova ou versão importante do Hermes. Sem spam, sem vender seu endereço, cancele quando quiser.",
      newsEmailLabel: "Seu e-mail", newsPlaceholder: "voce@exemplo.com", newsButton: "Quero receber",
      newsSmall: "Cadastro guardado no Firebase do projeto, só para enviar as novidades do Hermes.",
      newsFooter: "Newsletter", newsInvalid: "Confira o e-mail e tente de novo.",
      newsSending: "Cadastrando…", newsOk: "Pronto! Você vai receber as novidades do Hermes. ★",
      newsAlready: "Esse e-mail já está cadastrado. Obrigado!",
      newsError: "Não consegui cadastrar agora. Tente de novo em instantes.",
      newsSoon: "O cadastro está quase pronto. Enquanto isso, deixe a estrela no GitHub para acompanhar as novidades.",
      releases: "Versões", license: "Licença · GPLv3", footerBefore: "Código aberto da ", footerAfter: ". Seu Mac, em cada janela.",
      unsigned: "não assinado", yourSystem: "Seu sistema",
      detected: "Detectamos {os} neste aparelho — o botão principal já baixa a versão certa. As outras plataformas estão logo abaixo.",
      primary: { macos: "Baixar servidor macOS (.dmg)", linux: "Download para Ubuntu (.deb)", windows: "Download para Windows (.exe)", android: "Download para Android (.apk)", ios: "Download para iOS (.ipa)" },
      secondaryMac: "Baixar servidor macOS (.dmg)", secondaryLinux: "Download para Ubuntu (.deb)"
    },
    en: {
      title: "Hermes — Run your Mac apps anywhere. Like they're native.",
      description: "Hermes streams individual macOS windows to Ubuntu, Windows, Android and iOS as native local windows. Open source, GPLv3, local network only.",
      brandHome: "Hermes home", langLabel: "Language",
      navFeatures: "Features", navHow: "How It Works", navDownload: "Download",
      badge: "Open Source · GPLv3 · macOS Host + Native Clients",
      h1a: "Run your Mac apps anywhere.", h1b: "Like they're native.",
      sub: "Hermes streams individual macOS windows with Retina sharpness, native window controls, shared clipboard, and instant Spotlight launch — no clunky full-desktop remote sessions.",
      heroNote: "One app, automatic role: macOS is always the server, every other device is a client. Latest release",
      onGithub: "on GitHub", showcaseLabel: "Hermes running macOS apps as native Ubuntu windows",
      activities: "Activities", xcodeFoot: "macOS window · native Ubuntu controls · Retina 2x",
      safariP: "Your Mac, in every window.", connected: "● Connected · LAN · 4 ms",
      spotLabel: "Hermes Spotlight search example", spotXcode: "Mac app · opens as native window",
      macApp: "Mac app", files: "Files", localApp: "Local Ubuntu app", calculator: "Calculator",
      spotFoot: "Hermes Spotlight — Mac + local apps, one launcher",
      featuresEyebrow: "Core features", featuresH2: "Windows, not desktops.",
      f1t: "Per-Window Native Streaming", f1p: "Each macOS app opens in its own native window with Retina 2x capture, crisp scaling, and bidirectional minimize, maximize and resize.",
      f2p: "launches Mac apps, local apps, URLs, calculator results and commands from one fast native launcher.",
      f3t: "Seamless Shared Clipboard", f3p: "Copy text, screenshots, images and files between Mac and client, with per-direction privacy toggles.",
      f4t: "Direct File Sharing", f4p: "Drag and drop files between devices, with persistent transfer history and one-click folder open.",
      f5t: "Auto-Reconnect, Zero Config LAN", f5p: "Hermes discovers your Mac on the local network and reconnects to your last server on startup.",
      f6t: "Privacy-First & Local Network", f6p: "Direct peer-to-peer streaming on your LAN. No cloud relays, no accounts, 100% open source under GPLv3 — audit it, build it, ship it.",
      howEyebrow: "How it works", howH2: "Three steps to your Mac, everywhere.",
      s1t: "Install Hermes on macOS", s1p: "Universal build for Apple Silicon and Intel. On first launch, grant Screen Recording and Accessibility in System Settings → Privacy & Security.",
      s2t: "Install Hermes on your device", s2p: "Ubuntu/Debian, Windows, Android, or iOS/iPadOS via sideload. The role is automatic — clients find your Mac on the LAN.",
      s3t: "Press Alt+Space", s3p: "Launch any Mac app straight into your workflow, as a native window beside your local apps.",
      dlEyebrow: "Platform support & downloads", dlH2: "Download Hermes",
      dlSub: "Every platform below ships in the latest GitHub release. Links always resolve to the newest release assets; verify your download with",
      available: "Available",
      macT: "macOS Server", macP: "Universal — Apple Silicon + Intel. The host every client connects to.", dlDmg: "Download .dmg",
      linuxT: "Ubuntu / Debian Client", linuxP: "Native windows, tray icon and Hermes Spotlight on your desktop.", dlDeb: "Download .deb",
      gnomeExtra: "+ Optional GNOME Spaces extension (.zip)",
      winT: "Windows Client", winP: "Mac apps as native Windows windows, x64.", dlExe: "Download .exe",
      androidT: "Android Client", androidP: "Your Mac apps on phone and tablet, over your LAN.", dlApk: "Download .apk",
      iosT: "iOS / iPadOS Client", iosP: "Unsigned IPA for AltStore / Sideloadly. Not on the App Store yet — install it honestly, eyes open.", dlIpa: "Download .ipa",
      sourceT: "Build from Source", sourceP: "Free as in freedom. Clone it, read it, compile it yourself.", sourceSmall: "Release notes & checksums on GitHub",
      roadH2: "Where Hermes flies next.",
      r1t: "Polish the bridge", r1p: "Latency, window chrome and reconnect hardening from real-world use.",
      r2t: "Signed builds", r2p: "macOS notarization and signed installers, so first launch is boring.",
      r3t: "More Linux packaging", r3p: ".rpm and friends beside the .deb.",
      r4t: "Game mode", r4p: "Full-screen streaming for games, after the window bridge is proven.",
      ecoEyebrow: "THEROVERSE ecosystem", ecoH2: "Hermes is one piece of a larger universe.",
      ecoP: "In THEROVERSE, every product has its place and solves one part of the journey. Hermes is the messenger: it crosses your local network and carries your Mac windows wherever you are. Meet the other pieces of this ecosystem.",
      ecoButton: "Explore THEROVERSE", ecoHere: "You are here", ecoOpen: "Open source", ecoLocal: "Local first", ecoCraft: "Built to last",
      authorYears: "years", authorBuilding: "building software", authorEyebrow: "Code born from real experience",
      authorH2: "Built by someone who lives between two systems.", authorBioBefore: "I'm ",
      authorBioAfter: ", a senior software architect and DevOps Engineer. I work with TypeScript, Python, Kubernetes and AI applied to real products — from code to delivery culture.",
      authorStory: "Hermes was born from the same drive to remove friction that powers THEROVERSE — aimed at the border between the Mac and everything else. Instead of switching machines to use an app, the messenger crosses your local network and brings the window to you.",
      authorPortfolio: "Résumé & portfolio",
      navSupport: "Support", supportEyebrow: "Support the project", supportH2: "Support Hermes ☕",
      supportP: "Hermes is free, open source and built by one person. If it helped you use your Mac apps wherever you are, you can support the project with a Pix payment of any amount — only if you want to, no obligation at all. Nothing in Hermes sits behind a paywall. (Pix is Brazil's instant payment system.)",
      supportHow: "Point your banking app's camera at the QR code, or use the Pix copy-and-paste code:",
      supportCopy: "Copy Pix code", supportCopied: "Pix code copied!", supportCopyFail: "Select the code above and copy it",
      supportKey: "Random Pix key:", supportThanks: "You choose the amount in your banking app. Thank you!",
      supportQrAlt: "Pix QR code to support Hermes",
      navCommunity: "Community", navStar: "Star", starAria: "Star Hermes on GitHub",
      starButton: "Star on GitHub", starNote: "It's free, takes 5 seconds and helps more people find Hermes.",
      communityEyebrow: "Community", communityH2: "Help Hermes fly further.",
      starH3: "Leave a star on GitHub",
      starP: "Stars are the signal GitHub uses to show a project to more developers. If Hermes helped you — or you want to see it grow — star the repository. It's the fastest support there is.",
      starSmall: "netovieira/hermes · open source GPLv3",
      newsH3: "Get Hermes news by email",
      newsP: "One email only when a new feature or an important Hermes release ships. No spam, we never sell your address, unsubscribe anytime.",
      newsEmailLabel: "Your email", newsPlaceholder: "you@example.com", newsButton: "Sign me up",
      newsSmall: "Sign-ups are stored in the project's Firebase, only to send Hermes news.",
      newsFooter: "Newsletter", newsInvalid: "Check your email and try again.",
      newsSending: "Signing you up…", newsOk: "Done! You'll get Hermes news by email. ★",
      newsAlready: "That email is already signed up. Thank you!",
      newsError: "Couldn't sign you up right now. Please try again in a moment.",
      newsSoon: "Sign-ups are almost ready. Meanwhile, star Hermes on GitHub to follow the news.",
      releases: "Releases", license: "License · GPLv3", footerBefore: "Open source by ", footerAfter: ". Your Mac, in every window.",
      unsigned: "unsigned", yourSystem: "Your system",
      detected: "We detected {os} on this device — the main button already downloads the right build. Other platforms are right below.",
      primary: { macos: "Download macOS Server (.dmg)", linux: "Download for Ubuntu (.deb)", windows: "Download for Windows (.exe)", android: "Download for Android (.apk)", ios: "Download for iOS (.ipa)" },
      secondaryMac: "Download macOS Server (.dmg)", secondaryLinux: "Download for Ubuntu (.deb)"
    },
    es: {
      title: "Hermes — Ejecuta las apps de tu Mac en cualquier lugar. Como si fueran nativas.",
      description: "Hermes transmite ventanas individuales de macOS a Ubuntu, Windows, Android e iOS como ventanas nativas locales. Código abierto, GPLv3, solo en la red local.",
      brandHome: "Inicio de Hermes", langLabel: "Idioma",
      navFeatures: "Funciones", navHow: "Cómo funciona", navDownload: "Descargar",
      badge: "Código abierto · GPLv3 · Servidor macOS + clientes nativos",
      h1a: "Ejecuta las apps de tu Mac en cualquier lugar.", h1b: "Como si fueran nativas.",
      sub: "Hermes transmite ventanas individuales de macOS con nitidez Retina, controles de ventana nativos, portapapeles compartido y apertura instantánea con Spotlight — sin sesiones remotas torpes de escritorio completo.",
      heroNote: "Una sola app, rol automático: macOS siempre es el servidor, cualquier otro dispositivo es cliente. Última versión",
      onGithub: "en GitHub", showcaseLabel: "Hermes ejecutando apps de macOS como ventanas nativas de Ubuntu",
      activities: "Actividades", xcodeFoot: "Ventana de macOS · controles nativos de Ubuntu · Retina 2x",
      safariP: "Tu Mac, en cada ventana.", connected: "● Conectado · LAN · 4 ms",
      spotLabel: "Ejemplo de búsqueda de Hermes Spotlight", spotXcode: "App del Mac · se abre como ventana nativa",
      macApp: "App del Mac", files: "Archivos", localApp: "App local de Ubuntu", calculator: "Calculadora",
      spotFoot: "Hermes Spotlight — apps del Mac + locales, un solo lanzador",
      featuresEyebrow: "Funciones principales", featuresH2: "Ventanas, no escritorios.",
      f1t: "Transmisión nativa por ventana", f1p: "Cada app de macOS se abre en su propia ventana nativa, con captura Retina 2x, escala nítida y minimizar, maximizar y redimensionar en ambos sentidos.",
      f2p: "abre apps del Mac, apps locales, URLs, resultados de calculadora y comandos desde un lanzador nativo rápido.",
      f3t: "Portapapeles compartido", f3p: "Copia texto, capturas, imágenes y archivos entre el Mac y el cliente, con controles de privacidad por dirección.",
      f4t: "Compartir archivos directamente", f4p: "Arrastra y suelta archivos entre dispositivos, con historial persistente de transferencias y apertura de la carpeta en un clic.",
      f5t: "Reconexión automática, LAN sin configuración", f5p: "Hermes descubre tu Mac en la red local y se reconecta a tu último servidor al abrir.",
      f6t: "Privacidad y red local", f6p: "Transmisión directa punto a punto en tu LAN. Sin relés en la nube, sin cuentas, 100% código abierto bajo GPLv3 — audítalo, compílalo, distribúyelo.",
      howEyebrow: "Cómo funciona", howH2: "Tres pasos hasta tu Mac, en todas partes.",
      s1t: "Instala Hermes en macOS", s1p: "Versión universal para Apple Silicon e Intel. En la primera apertura, concede Grabación de pantalla y Accesibilidad en Ajustes del Sistema → Privacidad y seguridad.",
      s2t: "Instala Hermes en tu dispositivo", s2p: "Ubuntu/Debian, Windows, Android o iOS/iPadOS mediante sideload. El rol es automático — los clientes encuentran tu Mac en la LAN.",
      s3t: "Pulsa Alt+Space", s3p: "Abre cualquier app del Mac directo en tu flujo, como ventana nativa junto a tus apps locales.",
      dlEyebrow: "Plataformas y descargas", dlH2: "Descarga Hermes",
      dlSub: "Todas las plataformas siguientes salen en la última release de GitHub. Los enlaces siempre apuntan a los archivos de la versión más nueva; verifica tu descarga con",
      available: "Disponible",
      macT: "Servidor macOS", macP: "Universal — Apple Silicon + Intel. El anfitrión al que se conecta cada cliente.", dlDmg: "Descargar .dmg",
      linuxT: "Cliente Ubuntu / Debian", linuxP: "Ventanas nativas, icono en la bandeja y Hermes Spotlight en tu escritorio.", dlDeb: "Descargar .deb",
      gnomeExtra: "+ Extensión GNOME Spaces opcional (.zip)",
      winT: "Cliente Windows", winP: "Apps del Mac como ventanas nativas de Windows, x64.", dlExe: "Descargar .exe",
      androidT: "Cliente Android", androidP: "Tus apps del Mac en el teléfono y la tablet, por tu LAN.", dlApk: "Descargar .apk",
      iosT: "Cliente iOS / iPadOS", iosP: "IPA sin firmar para AltStore / Sideloadly. Aún no está en la App Store — instálalo con los ojos abiertos.", dlIpa: "Descargar .ipa",
      sourceT: "Compila desde el código fuente", sourceP: "Libre como en libertad. Clónalo, léelo y compílalo tú mismo.", sourceSmall: "Notas de la versión y checksums en GitHub",
      roadH2: "Hacia dónde vuela Hermes ahora.",
      r1t: "Pulir el puente", r1p: "Latencia, marco de las ventanas y reconexión reforzados por el uso real.",
      r2t: "Versiones firmadas", r2p: "Notarización en macOS e instaladores firmados, para que la primera apertura sea aburrida.",
      r3t: "Más paquetes Linux", r3p: ".rpm y compañía junto al .deb.",
      r4t: "Modo juego", r4p: "Transmisión en pantalla completa para juegos, después de probar el puente de ventanas.",
      ecoEyebrow: "Ecosistema THEROVERSE", ecoH2: "Hermes es una pieza de un universo mayor.",
      ecoP: "En THEROVERSE, cada producto ocupa su lugar y resuelve una parte del camino. Hermes es el mensajero: cruza tu red local y lleva las ventanas de tu Mac a donde estés. Conoce las demás piezas de este ecosistema.",
      ecoButton: "Explorar THEROVERSE", ecoHere: "Estás aquí", ecoOpen: "Código abierto", ecoLocal: "Local primero", ecoCraft: "Hecho para durar",
      authorYears: "años", authorBuilding: "construyendo software", authorEyebrow: "Código nacido de experiencia real",
      authorH2: "Construido por quien vive entre dos sistemas.", authorBioBefore: "Soy ",
      authorBioAfter: ", arquitecto de software sénior y DevOps Engineer. Trabajo con TypeScript, Python, Kubernetes e IA aplicada a productos reales — del código a la cultura de entrega.",
      authorStory: "Hermes nació del mismo impulso de eliminar fricción que mueve a THEROVERSE — apuntado a la frontera entre el Mac y todo lo demás. En vez de cambiar de máquina para usar una app, el mensajero cruza tu red local y trae la ventana hasta ti.",
      authorPortfolio: "Currículum y portafolio",
      navSupport: "Apoyar", supportEyebrow: "Apoya el proyecto", supportH2: "Apoya a Hermes ☕",
      supportP: "Hermes es gratuito, de código abierto y está hecho por una sola persona. Si te ayudó a usar las apps de tu Mac estés donde estés, puedes apoyar el proyecto con un Pix de cualquier valor — solo si quieres, sin ninguna obligación. Nada de Hermes queda detrás de un pago. (Pix es el sistema de pagos instantáneos de Brasil.)",
      supportHow: "Apunta la cámara de la app de tu banco al código QR o usa el código Pix para copiar y pegar:",
      supportCopy: "Copiar código Pix", supportCopied: "¡Código Pix copiado!", supportCopyFail: "Selecciona el código de arriba y cópialo",
      supportKey: "Clave Pix aleatoria:", supportThanks: "Tú eliges el valor en la app de tu banco. ¡Gracias!",
      supportQrAlt: "Código QR Pix para apoyar a Hermes",
      navCommunity: "Comunidad", navStar: "Estrella", starAria: "Dejar una estrella en GitHub",
      starButton: "Dejar una estrella en GitHub", starNote: "Es gratis, toma 5 segundos y ayuda a que más gente encuentre Hermes.",
      communityEyebrow: "Comunidad", communityH2: "Ayuda a Hermes a volar más lejos.",
      starH3: "Deja una estrella en GitHub",
      starP: "Las estrellas son la señal que GitHub usa para mostrar un proyecto a más desarrolladores. Si Hermes te ayudó — o quieres verlo crecer — marca el repositorio como favorito. Es el apoyo más rápido que existe.",
      starSmall: "netovieira/hermes · código abierto GPLv3",
      newsH3: "Recibe las novedades por correo",
      newsP: "Un correo solo cuando salga una función nueva o una versión importante de Hermes. Sin spam, sin vender tu dirección, cancela cuando quieras.",
      newsEmailLabel: "Tu correo", newsPlaceholder: "tu@ejemplo.com", newsButton: "Quiero recibirlo",
      newsSmall: "El registro se guarda en el Firebase del proyecto, solo para enviar las novedades de Hermes.",
      newsFooter: "Newsletter", newsInvalid: "Revisa tu correo e inténtalo de nuevo.",
      newsSending: "Registrando…", newsOk: "¡Listo! Recibirás las novedades de Hermes. ★",
      newsAlready: "Ese correo ya está registrado. ¡Gracias!",
      newsError: "No pude registrarte ahora. Inténtalo de nuevo en unos instantes.",
      newsSoon: "El registro está casi listo. Mientras tanto, deja la estrella en GitHub para seguir las novedades.",
      releases: "Versiones", license: "Licencia · GPLv3", footerBefore: "Código abierto de ", footerAfter: ". Tu Mac, en cada ventana.",
      unsigned: "sin firmar", yourSystem: "Tu sistema",
      detected: "Detectamos {os} en este dispositivo — el botón principal ya descarga la versión correcta. Las demás plataformas están justo abajo.",
      primary: { macos: "Descargar servidor macOS (.dmg)", linux: "Descargar para Ubuntu (.deb)", windows: "Descargar para Windows (.exe)", android: "Descargar para Android (.apk)", ios: "Descargar para iOS (.ipa)" },
      secondaryMac: "Descargar servidor macOS (.dmg)", secondaryLinux: "Descargar para Ubuntu (.deb)"
    }
  };

  // ---- visitor OS detection (primary download) ----
  function detectOS() {
    var ua = navigator.userAgent || "";
    var platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
    var touchMac = /Mac/.test(platform) && navigator.maxTouchPoints > 1; // iPadOS reports as Mac
    if (/Android/i.test(ua)) return "android";
    if (/iPhone|iPad|iPod/i.test(ua) || touchMac) return "ios";
    if (/Win/i.test(platform) || /Windows/i.test(ua)) return "windows";
    if (/Mac/i.test(platform) || /Macintosh|Mac OS X/i.test(ua)) return "macos";
    if (/Linux|X11/i.test(platform) || /Linux/i.test(ua)) return "linux";
    return null;
  }
  var OS = detectOS();
  var OS_NAME = { macos: "macOS", linux: "Ubuntu/Linux", windows: "Windows", android: "Android", ios: "iOS" };
  var OS_ASSET = { macos: "dmg", linux: "deb", windows: "exe", android: "apk", ios: "ipa" };

  var assetUrls = {};   // key -> latest release download URL
  var assetFiles = {};  // key -> {name, size}
  var lang = "pt-BR";

  function humanSize(bytes) {
    if (!bytes) return "";
    var mb = bytes / (1024 * 1024);
    return mb >= 1 ? mb.toFixed(1) + " MB" : Math.round(bytes / 1024) + " KB";
  }

  function applyDownloads() {
    document.querySelectorAll("[data-asset]").forEach(function (el) {
      var url = assetUrls[el.getAttribute("data-asset")];
      el.href = url || LATEST; // never a pinned old version
    });
    document.querySelectorAll("[data-file]").forEach(function (el) {
      var f = assetFiles[el.getAttribute("data-file")];
      if (!f) { el.textContent = ""; return; }
      var suffix = el.getAttribute("data-file") === "ipa" ? " · " + I18N[lang].unsigned : "";
      el.textContent = f.name + " · " + humanSize(f.size) + suffix;
    });
    var primary = document.getElementById("primary-download");
    var secondary = document.getElementById("secondary-download");
    var nav = document.getElementById("nav-download");
    if (OS) {
      primary.setAttribute("data-asset", OS_ASSET[OS]);
      primary.href = assetUrls[OS_ASSET[OS]] || LATEST;
      nav.setAttribute("data-asset", OS_ASSET[OS]);
      nav.href = assetUrls[OS_ASSET[OS]] || LATEST;
      var secondaryKey = OS === "macos" ? "deb" : "dmg";
      secondary.setAttribute("data-asset", secondaryKey);
      secondary.href = assetUrls[secondaryKey] || LATEST;
      document.getElementById("primary-label").textContent = I18N[lang].primary[OS];
      document.getElementById("secondary-label").textContent =
        OS === "macos" ? I18N[lang].secondaryLinux : I18N[lang].secondaryMac;
      var note = document.getElementById("detected-note");
      note.textContent = I18N[lang].detected.replace("{os}", OS_NAME[OS]);
      note.hidden = false;
      document.querySelectorAll("[data-platform]").forEach(function (card) {
        var mine = card.getAttribute("data-platform") === OS;
        card.classList.toggle("detected", mine);
        var badge = card.querySelector(".your-system");
        if (mine && !badge) {
          badge = document.createElement("span");
          badge.className = "pill your-system";
          card.querySelector("header").appendChild(badge);
        }
        if (badge) { badge.textContent = I18N[lang].yourSystem; badge.hidden = !mine; }
      });
    }
  }

  function setLang(next) {
    if (!I18N[next]) next = "pt-BR";
    lang = next;
    var t = I18N[lang];
    document.documentElement.lang = lang;
    document.title = t.title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t.description);
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = t[el.getAttribute("data-i18n")];
      if (typeof v === "string") el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var v = t[el.getAttribute("data-i18n-aria")];
      if (typeof v === "string") el.setAttribute("aria-label", v);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var v = t[el.getAttribute("data-i18n-alt")];
      if (typeof v === "string") el.setAttribute("alt", v);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var v = t[el.getAttribute("data-i18n-placeholder")];
      if (typeof v === "string") el.setAttribute("placeholder", v);
    });
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });
    try { localStorage.setItem("hermes-lang", lang); } catch (e) { /* private mode */ }
    applyDownloads();
  }

  function initialLang() {
    try {
      var saved = localStorage.getItem("hermes-lang");
      if (saved && I18N[saved]) return saved;
    } catch (e) { /* ignore */ }
    var nav = (navigator.language || "pt-BR").toLowerCase();
    if (nav.indexOf("pt") === 0) return "pt-BR";
    if (nav.indexOf("es") === 0) return "es";
    return "en";
  }

  document.querySelectorAll("[data-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () { setLang(btn.getAttribute("data-lang")); });
  });
  setLang(initialLang());

  // ---- Pix support: copy-and-paste code (same key as Vegvísir) ----
  var pixCopy = document.getElementById("pix-copy");
  var pixCode = document.getElementById("pix-code");
  if (pixCopy && pixCode) {
    pixCopy.addEventListener("click", function () {
      var t = I18N[lang];
      function done(ok) { pixCopy.textContent = ok ? t.supportCopied : t.supportCopyFail; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(pixCode.textContent.trim()).then(
          function () { done(true); }, function () { done(false); });
      } else { done(false); }
    });
  }

  // ---- always the latest release ----
  var MATCHERS = {
    deb: /\.deb$/i, dmg: /\.dmg$/i, exe: /\.exe$/i, apk: /\.apk$/i,
    ipa: /\.ipa$/i, gnome: /gnome.*\.zip$/i, sha: /^SHA256SUMS\.txt$/i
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
      applyDownloads();
    })
    .catch(function () { /* buttons keep pointing at /releases/latest */ });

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

  // ---- newsletter (Firebase/Firestore) ----
  // Paste the Firebase web config of the Hermes project here to activate
  // sign-ups (apiKey + projectId are public web identifiers, not secrets).
  // Firestore rules must allow create-only on newsletter_subscribers.
  // Sending the email itself is done server-side (Firebase Trigger Email
  // extension / Cloud Function) when a new feature ships.
  var FIREBASE = { apiKey: "", projectId: "" };
  var newsForm = document.getElementById("newsletter-form");
  if (newsForm) {
    newsForm.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var t = I18N[lang];
      var status = document.getElementById("newsletter-status");
      var emailEl = document.getElementById("newsletter-email");
      var submit = document.getElementById("newsletter-submit");
      var email = (emailEl.value || "").trim().toLowerCase();
      if (newsForm.elements.website && newsForm.elements.website.value) return; // honeypot
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { status.textContent = t.newsInvalid; emailEl.focus(); return; }
      if (!FIREBASE.apiKey || !FIREBASE.projectId) { status.textContent = t.newsSoon; return; }
      status.textContent = t.newsSending;
      submit.disabled = true;
      function finish(msg) { status.textContent = msg; submit.disabled = false; }
      function docId() {
        if (window.crypto && crypto.subtle && window.TextEncoder) {
          return crypto.subtle.digest("SHA-256", new TextEncoder().encode(email)).then(function (buf) {
            return Array.prototype.map.call(new Uint8Array(buf), function (b) {
              return ("0" + b.toString(16)).slice(-2);
            }).join("");
          });
        }
        return Promise.resolve(null);
      }
      docId().then(function (id) {
        var url = "https://firestore.googleapis.com/v1/projects/" + FIREBASE.projectId +
          "/databases/(default)/documents/newsletter_subscribers?key=" + encodeURIComponent(FIREBASE.apiKey) +
          (id ? "&documentId=" + id : "");
        return fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ fields: {
            email: { stringValue: email },
            lang: { stringValue: lang },
            source: { stringValue: "use-hermes.github.io" },
            status: { stringValue: "subscribed" },
            createdAt: { timestampValue: new Date().toISOString() }
          } })
        });
      }).then(function (r) {
        if (r.ok) { finish(t.newsOk); newsForm.reset(); }
        else if (r.status === 409) { finish(t.newsAlready); }
        else { finish(t.newsError); }
      }).catch(function () { finish(t.newsError); });
    });
  }
})();
