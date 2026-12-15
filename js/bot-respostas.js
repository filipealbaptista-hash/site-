/* RouteTrack — "cérebro" do assistente de apoio
   - ui: textos da janela de conversa em cada língua
   - intencoes: cada tipo de pergunta tem
       palavras: palavras/expressões que a identificam (em todas as línguas,
                 em minúsculas e sem acentos). Uma palavra começada por "="
                 só conta se aparecer inteira (ex.: "=oi").
       prioridade: desempata quando várias combinam (maior ganha)
       resposta: a resposta em cada língua (pode ter links)
       sugestoes: botões a mostrar a seguir
   Para acrescentar perguntas, basta copiar um bloco e mudar o texto. */
window.BOT_DADOS = {

  ui: {
    pt: {
      titulo: "Assistente RouteTrack", estado: "Responde na hora", abrir: "Abrir o assistente de apoio",
      fechar: "Fechar o assistente", placeholder: "Escreve a tua pergunta…", enviar: "Enviar", novaConversa: "Nova conversa",
      boasVindas: "Olá! 👋 Sou o assistente da RouteTrack. Posso ajudar com planos, preços, funcionalidades, privacidade e muito mais. Escolhe uma opção ou escreve a tua pergunta.",
      naoPercebi: "Não tenho a certeza de ter percebido. 🤔 Experimenta perguntar de outra forma, escolhe uma das opções abaixo ou <a href=\"contacto.html\">fala com a nossa equipa</a>.",
      perguntarNumero: "Quantos entregadores tem a tua equipa? Diz-me o número (por exemplo, <em>8</em>) e eu digo-te qual é o plano certo. 🙂",
      recGratis: "Com {n} entregador(es), o plano <strong>Grátis</strong> chega: 1 gestor, até 2 entregadores e 50 entregas por mês. Se precisares de mais entregas, o <strong>Pro</strong> custa 119 €/mês.",
      recPro: "Para {n} entregadores recomendo o plano <strong>Pro</strong>: até 10 entregadores, entregas ilimitadas, localização em tempo real e relatórios, por 119 €/mês ou 1.190 €/ano. Tem 14 dias de teste grátis.",
      recEmpresa: "Com {n} entregadores, o ideal é o plano <strong>Empresa</strong>: entregadores ilimitados, vários gestores e suporte prioritário, por 239 €/mês ou 2.930 €/ano.",
      recGrande: "Para uma equipa de {n} entregadores fazemos uma <strong>proposta à medida</strong>, com base no plano Empresa (entregadores ilimitados). <a href=\"contacto.html\">Fala connosco</a> e preparamos condições para a tua empresa.",
      recEntregasPoucas: "Com cerca de {n} entregas por mês, o plano <strong>Grátis</strong> chega (até 50 entregas por mês).",
      recEntregasMuitas: "Com {n} entregas por mês passas o limite do plano Grátis (50). O plano <strong>Pro</strong> tem entregas ilimitadas, por 119 €/mês.",
      chips: { precos: "Quanto custa?", recomendar: "Que plano escolher?", personalizado: "Planos personalizados", teste: "Período de teste", como: "Como funciona?", app: "App para telemóvel", gps: "Localização GPS", dados: "Os meus dados", contacto: "Falar com uma pessoa", demo: "Pedir demonstração", cancelar: "Posso cancelar?", anual: "Mensal ou anual?", pagamento: "Pagamento", rotas: "Otimização de rotas", relatorios: "Relatórios",
        mudar_plano: "Mudar de plano", iva: "IVA", offline: "Sem internet?", painel: "Painel web", clientes: "Clientes e encomendas", gestores: "Vários gestores", tempo_real: "Tempo real", tecnologia: "Tecnologia", horario: "Horário", empresa: "Quem somos", morada: "Onde ficam?", apagar: "Apagar dados", maps: "Google Maps", limites: "Limites dos planos", empresa_plano: "Plano Empresa", paises: "Outros países", idiomas: "Línguas", integracoes: "Integrações" }
    },
    en: {
      titulo: "RouteTrack Assistant", estado: "Replies instantly", abrir: "Open the support assistant",
      fechar: "Close the assistant", placeholder: "Type your question…", enviar: "Send", novaConversa: "New chat",
      boasVindas: "Hi! 👋 I'm the RouteTrack assistant. I can help with plans, pricing, features, privacy and much more. Pick an option or type your question.",
      naoPercebi: "I'm not sure I understood. 🤔 Try asking another way, pick one of the options below or <a href=\"contacto.html\">talk to our team</a>.",
      perguntarNumero: "How many drivers does your team have? Tell me the number (for example, <em>8</em>) and I'll tell you the right plan. 🙂",
      recGratis: "With {n} driver(s), the <strong>Free</strong> plan is enough: 1 manager, up to 2 drivers and 50 deliveries per month. If you need more deliveries, <strong>Pro</strong> costs €119/month.",
      recPro: "For {n} drivers I recommend the <strong>Pro</strong> plan: up to 10 drivers, unlimited deliveries, real-time location and reports, for €119/month or €1,190/year. It comes with a 14-day free trial.",
      recEmpresa: "With {n} drivers, the best fit is the <strong>Business</strong> plan: unlimited drivers, several managers and priority support, for €239/month or €2,930/year.",
      recGrande: "For a team of {n} drivers we put together a <strong>tailored offer</strong>, based on the Business plan (unlimited drivers). <a href=\"contacto.html\">Get in touch</a> and we'll prepare terms for your company.",
      recEntregasPoucas: "With around {n} deliveries per month, the <strong>Free</strong> plan is enough (up to 50 deliveries per month).",
      recEntregasMuitas: "With {n} deliveries per month you go over the Free plan limit (50). The <strong>Pro</strong> plan has unlimited deliveries, for €119/month.",
      chips: { precos: "How much is it?", recomendar: "Which plan?", personalizado: "Custom plans", teste: "Free trial", como: "How does it work?", app: "Mobile app", gps: "GPS location", dados: "My data", contacto: "Talk to a person", demo: "Request a demo", cancelar: "Can I cancel?", anual: "Monthly or yearly?", pagamento: "Payment", rotas: "Route optimisation", relatorios: "Reports",
        mudar_plano: "Change plan", iva: "VAT", offline: "No internet?", painel: "Web dashboard", clientes: "Customers & orders", gestores: "Several managers", tempo_real: "Real time", tecnologia: "Technology", horario: "Opening hours", empresa: "About us", morada: "Where are you?", apagar: "Delete my data", maps: "Google Maps", limites: "Plan limits", empresa_plano: "Business plan", paises: "Other countries", idiomas: "Languages", integracoes: "Integrations" }
    },
    es: {
      titulo: "Asistente RouteTrack", estado: "Responde al instante", abrir: "Abrir el asistente de ayuda",
      fechar: "Cerrar el asistente", placeholder: "Escribe tu pregunta…", enviar: "Enviar", novaConversa: "Nueva conversación",
      boasVindas: "¡Hola! 👋 Soy el asistente de RouteTrack. Puedo ayudarte con planes, precios, funciones, privacidad y mucho más. Elige una opción o escribe tu pregunta.",
      naoPercebi: "No estoy seguro de haberte entendido. 🤔 Prueba a preguntarlo de otra forma, elige una de las opciones o <a href=\"contacto.html\">habla con nuestro equipo</a>.",
      perguntarNumero: "¿Cuántos repartidores tiene tu equipo? Dime el número (por ejemplo, <em>8</em>) y te digo el plan adecuado. 🙂",
      recGratis: "Con {n} repartidor(es), el plan <strong>Gratis</strong> es suficiente: 1 gestor, hasta 2 repartidores y 50 entregas al mes. Si necesitas más entregas, el <strong>Pro</strong> cuesta 119 €/mes.",
      recPro: "Para {n} repartidores te recomiendo el plan <strong>Pro</strong>: hasta 10 repartidores, entregas ilimitadas, ubicación en tiempo real e informes, por 119 €/mes o 1.190 €/año. Incluye 14 días de prueba gratis.",
      recEmpresa: "Con {n} repartidores, lo ideal es el plan <strong>Empresa</strong>: repartidores ilimitados, varios gestores y soporte prioritario, por 239 €/mes o 2.930 €/año.",
      recGrande: "Para un equipo de {n} repartidores preparamos una <strong>propuesta a medida</strong>, basada en el plan Empresa (repartidores ilimitados). <a href=\"contacto.html\">Habla con nosotros</a> y preparamos condiciones para tu empresa.",
      recEntregasPoucas: "Con unas {n} entregas al mes, el plan <strong>Gratis</strong> es suficiente (hasta 50 entregas al mes).",
      recEntregasMuitas: "Con {n} entregas al mes superas el límite del plan Gratis (50). El plan <strong>Pro</strong> tiene entregas ilimitadas, por 119 €/mes.",
      chips: { precos: "¿Cuánto cuesta?", recomendar: "¿Qué plan elijo?", personalizado: "Planes a medida", teste: "Periodo de prueba", como: "¿Cómo funciona?", app: "App móvil", gps: "Ubicación GPS", dados: "Mis datos", contacto: "Hablar con una persona", demo: "Pedir demostración", cancelar: "¿Puedo cancelar?", anual: "¿Mensual o anual?", pagamento: "Pago", rotas: "Optimización de rutas", relatorios: "Informes",
        mudar_plano: "Cambiar de plan", iva: "IVA", offline: "¿Sin internet?", painel: "Panel web", clientes: "Clientes y pedidos", gestores: "Varios gestores", tempo_real: "Tiempo real", tecnologia: "Tecnología", horario: "Horario", empresa: "Quiénes somos", morada: "¿Dónde estáis?", apagar: "Borrar mis datos", maps: "Google Maps", limites: "Límites de los planes", empresa_plano: "Plan Empresa", paises: "Otros países", idiomas: "Idiomas", integracoes: "Integraciones" }
    },
    fr: {
      titulo: "Assistant RouteTrack", estado: "Répond tout de suite", abrir: "Ouvrir l'assistant",
      fechar: "Fermer l'assistant", placeholder: "Écrivez votre question…", enviar: "Envoyer", novaConversa: "Nouvelle conversation",
      boasVindas: "Bonjour ! 👋 Je suis l'assistant RouteTrack. Je peux vous aider sur les formules, les prix, les fonctions, la confidentialité et bien plus. Choisissez une option ou écrivez votre question.",
      naoPercebi: "Je ne suis pas sûr d'avoir compris. 🤔 Essayez de reformuler, choisissez une des options ou <a href=\"contacto.html\">parlez à notre équipe</a>.",
      perguntarNumero: "Combien de livreurs compte votre équipe ? Donnez-moi le nombre (par exemple, <em>8</em>) et je vous indique la bonne formule. 🙂",
      recGratis: "Avec {n} livreur(s), la formule <strong>Gratuit</strong> suffit : 1 responsable, jusqu'à 2 livreurs et 50 livraisons par mois. S'il vous faut plus de livraisons, la formule <strong>Pro</strong> coûte 119 €/mois.",
      recPro: "Pour {n} livreurs, je recommande la formule <strong>Pro</strong> : jusqu'à 10 livreurs, livraisons illimitées, localisation en temps réel et rapports, pour 119 €/mois ou 1 190 €/an. Avec 14 jours d'essai gratuit.",
      recEmpresa: "Avec {n} livreurs, l'idéal est la formule <strong>Entreprise</strong> : livreurs illimités, plusieurs responsables et assistance prioritaire, pour 239 €/mois ou 2 930 €/an.",
      recGrande: "Pour une équipe de {n} livreurs, nous préparons une <strong>offre sur mesure</strong>, basée sur la formule Entreprise (livreurs illimités). <a href=\"contacto.html\">Contactez-nous</a> et nous préparerons des conditions pour votre entreprise.",
      recEntregasPoucas: "Avec environ {n} livraisons par mois, la formule <strong>Gratuit</strong> suffit (jusqu'à 50 livraisons par mois).",
      recEntregasMuitas: "Avec {n} livraisons par mois, vous dépassez la limite de la formule Gratuit (50). La formule <strong>Pro</strong> offre des livraisons illimitées, pour 119 €/mois.",
      chips: { precos: "Combien ça coûte ?", recomendar: "Quelle formule ?", personalizado: "Offres sur mesure", teste: "Essai gratuit", como: "Comment ça marche ?", app: "Application mobile", gps: "Localisation GPS", dados: "Mes données", contacto: "Parler à quelqu'un", demo: "Demander une démo", cancelar: "Puis-je résilier ?", anual: "Mensuel ou annuel ?", pagamento: "Paiement", rotas: "Optimisation des tournées", relatorios: "Rapports",
        mudar_plano: "Changer de formule", iva: "TVA", offline: "Sans Internet ?", painel: "Tableau de bord", clientes: "Clients et commandes", gestores: "Plusieurs responsables", tempo_real: "Temps réel", tecnologia: "Technologie", horario: "Horaires", empresa: "Qui sommes-nous", morada: "Où êtes-vous ?", apagar: "Supprimer mes données", maps: "Google Maps", limites: "Limites des formules", empresa_plano: "Formule Entreprise", paises: "Autres pays", idiomas: "Langues", integracoes: "Intégrations" }
    },
    ru: {
      titulo: "Ассистент RouteTrack", estado: "Отвечает сразу", abrir: "Открыть ассистента поддержки",
      fechar: "Закрыть ассистента", placeholder: "Напишите вопрос…", enviar: "Отправить", novaConversa: "Новый чат",
      boasVindas: "Здравствуйте! 👋 Я ассистент RouteTrack. Помогу с тарифами, ценами, функциями, конфиденциальностью и многим другим. Выберите вариант или напишите вопрос.",
      naoPercebi: "Кажется, я не совсем понял. 🤔 Попробуйте спросить по-другому, выберите один из вариантов или <a href=\"contacto.html\">напишите нашей команде</a>.",
      perguntarNumero: "Сколько курьеров в вашей команде? Напишите число (например, <em>8</em>), и я подскажу подходящий тариф. 🙂",
      recGratis: "Для {n} курьера(ов) хватит тарифа <strong>Бесплатный</strong>: 1 менеджер, до 2 курьеров и 50 доставок в месяц. Если нужно больше доставок, тариф <strong>Pro</strong> стоит 119 € в месяц.",
      recPro: "Для {n} курьеров рекомендую тариф <strong>Pro</strong>: до 10 курьеров, безлимитные доставки, местоположение в реальном времени и отчёты — 119 € в месяц или 1 190 € в год. Есть 14 дней бесплатно.",
      recEmpresa: "Для {n} курьеров лучше всего подойдёт тариф <strong>Бизнес</strong>: безлимитное число курьеров, несколько менеджеров и приоритетная поддержка — 239 € в месяц или 2 930 € в год.",
      recGrande: "Для команды из {n} курьеров мы подготовим <strong>индивидуальное предложение</strong> на основе тарифа Бизнес (безлимитное число курьеров). <a href=\"contacto.html\">Свяжитесь с нами</a>, и мы подберём условия для вашей компании.",
      recEntregasPoucas: "При примерно {n} доставках в месяц хватит тарифа <strong>Бесплатный</strong> (до 50 доставок в месяц).",
      recEntregasMuitas: "При {n} доставках в месяц вы превышаете лимит бесплатного тарифа (50). В тарифе <strong>Pro</strong> доставки безлимитные — 119 € в месяц.",
      chips: { precos: "Сколько стоит?", recomendar: "Какой тариф выбрать?", personalizado: "Индивидуальные тарифы", teste: "Пробный период", como: "Как это работает?", app: "Мобильное приложение", gps: "GPS-местоположение", dados: "Мои данные", contacto: "Связаться с человеком", demo: "Запросить демо", cancelar: "Можно отменить?", anual: "Помесячно или за год?", pagamento: "Оплата", rotas: "Оптимизация маршрутов", relatorios: "Отчёты",
        mudar_plano: "Сменить тариф", iva: "НДС", offline: "Без интернета?", painel: "Веб-панель", clientes: "Клиенты и заказы", gestores: "Несколько менеджеров", tempo_real: "Реальное время", tecnologia: "Технологии", horario: "Часы работы", empresa: "О нас", morada: "Где вы находитесь?", apagar: "Удалить данные", maps: "Google Maps", limites: "Лимиты тарифов", empresa_plano: "Тариф Бизнес", paises: "Другие страны", idiomas: "Языки", integracoes: "Интеграции" }
    }
  },

  // Palavras que indicam que um número se refere a entregadores ou a entregas
  palavrasEntregadores: ["entregador", "estafeta", "motorista", "condutor", "carrinha", "funcionario", "driver", "courier", "rider", "repartidor", "conductor", "livreur", "chauffeur", "coursier", "курьер", "водител"],
  palavrasEntregas: ["entregas", "encomendas", "pedidos", "deliveries", "orders", "parcels", "envios", "livraisons", "colis", "commandes", "доставок", "доставки", "заказов"],

  intencoes: [
    {
      id: "saudacao", prioridade: 0,
      palavras: ["ola", "=oi", "bom dia", "boa tarde", "boa noite", "hello", "=hi", "=hey", "hola", "buenos dias", "buenas", "bonjour", "salut", "bonsoir", "привет", "здравствуйте", "добрый"],
      resposta: {
        pt: "Olá! 😊 Em que posso ajudar? Posso falar-te de planos, preços, funcionalidades ou privacidade.",
        en: "Hi! 😊 How can I help? I can tell you about plans, pricing, features or privacy.",
        es: "¡Hola! 😊 ¿En qué puedo ayudarte? Puedo hablarte de planes, precios, funciones o privacidad.",
        fr: "Bonjour ! 😊 Comment puis-je vous aider ? Je peux vous parler des formules, des prix, des fonctions ou de la confidentialité.",
        ru: "Здравствуйте! 😊 Чем могу помочь? Могу рассказать о тарифах, ценах, функциях или конфиденциальности."
      },
      sugestoes: ["precos", "como", "recomendar", "contacto"]
    },
    {
      id: "obrigado", prioridade: 0,
      palavras: ["obrigad", "agradec", "thank", "=thx", "gracias", "merci", "спасибо", "благодар"],
      resposta: {
        pt: "De nada! 😊 Se tiveres mais alguma dúvida, estou aqui.",
        en: "You're welcome! 😊 If you have any other questions, I'm here.",
        es: "¡De nada! 😊 Si tienes alguna otra duda, aquí estoy.",
        fr: "Avec plaisir ! 😊 Si vous avez d'autres questions, je suis là.",
        ru: "Пожалуйста! 😊 Если появятся ещё вопросы — я здесь."
      },
      sugestoes: ["precos", "demo"]
    },
    {
      id: "adeus", prioridade: 0,
      palavras: ["adeus", "tchau", "ate logo", "ate a proxima", "=bye", "goodbye", "adios", "hasta luego", "au revoir", "пока", "до свидания"],
      resposta: {
        pt: "Até breve! 👋 Boas entregas!",
        en: "See you soon! 👋 Happy delivering!",
        es: "¡Hasta pronto! 👋 ¡Buenas entregas!",
        fr: "À bientôt ! 👋 Bonnes livraisons !",
        ru: "До встречи! 👋 Удачных доставок!"
      },
      sugestoes: []
    },
    {
      id: "bot", prioridade: 1,
      palavras: ["es um robo", "es um bot", "es humano", "es uma pessoa", "quem es tu", "=bot", "robot", "are you human", "are you a bot", "eres un bot", "eres humano", "es-tu un robot", "tu es un robot", "ты бот", "ты робот", "ты человек"],
      resposta: {
        pt: "Sou um assistente automático 🤖, com respostas preparadas pela equipa da RouteTrack. Para falar com uma pessoa, usa o <a href=\"contacto.html\">formulário de contacto</a>.",
        en: "I'm an automated assistant 🤖, with answers prepared by the RouteTrack team. To talk to a person, use the <a href=\"contacto.html\">contact form</a>.",
        es: "Soy un asistente automático 🤖, con respuestas preparadas por el equipo de RouteTrack. Para hablar con una persona, usa el <a href=\"contacto.html\">formulario de contacto</a>.",
        fr: "Je suis un assistant automatique 🤖, avec des réponses préparées par l'équipe RouteTrack. Pour parler à quelqu'un, utilisez le <a href=\"contacto.html\">formulaire de contact</a>.",
        ru: "Я автоматический ассистент 🤖 с ответами, подготовленными командой RouteTrack. Чтобы поговорить с человеком, воспользуйтесь <a href=\"contacto.html\">формой обратной связи</a>."
      },
      sugestoes: ["contacto"]
    },
    {
      id: "ajuda", prioridade: 0,
      palavras: ["ajuda", "opcoes", "o que sabes", "o que podes", "=menu", "=help", "options", "what can you do", "ayuda", "opciones", "que sabes hacer", "=aide", "que sais-tu", "que pouvez-vous", "помощь", "что ты умеешь", "что умеешь"],
      resposta: {
        pt: "Posso responder sobre: 💶 planos e preços, 🧭 qual o plano para a tua equipa, 🧪 período de teste, 📱 app e painel web, 📍 GPS e privacidade, 💳 pagamento e cancelamento, e 📞 como falar com a equipa. Pergunta à vontade!",
        en: "I can answer about: 💶 plans and pricing, 🧭 the right plan for your team, 🧪 free trial, 📱 app and web dashboard, 📍 GPS and privacy, 💳 payment and cancellation, and 📞 how to reach the team. Ask away!",
        es: "Puedo responder sobre: 💶 planes y precios, 🧭 el plan para tu equipo, 🧪 periodo de prueba, 📱 app y panel web, 📍 GPS y privacidad, 💳 pago y cancelación, y 📞 cómo hablar con el equipo. ¡Pregunta lo que quieras!",
        fr: "Je peux répondre sur : 💶 formules et prix, 🧭 la formule adaptée à votre équipe, 🧪 essai gratuit, 📱 application et tableau de bord, 📍 GPS et confidentialité, 💳 paiement et résiliation, et 📞 comment joindre l'équipe. N'hésitez pas !",
        ru: "Я могу ответить про: 💶 тарифы и цены, 🧭 подходящий тариф для вашей команды, 🧪 пробный период, 📱 приложение и веб-панель, 📍 GPS и конфиденциальность, 💳 оплату и отмену, 📞 как связаться с командой. Спрашивайте!"
      },
      sugestoes: ["precos", "recomendar", "teste", "app", "gps", "contacto"]
    },
    {
      id: "o_que_e", prioridade: 2,
      palavras: ["o que e", "para que serve", "o que faz", "o que fazem", "what is", "what does", "que es", "para que sirve", "que hace", "qu'est-ce que", "qu est ce que", "a quoi sert", "что такое", "для чего", "что это"],
      resposta: {
        pt: "A RouteTrack é uma plataforma para gerir entregas: o <strong>gestor</strong> organiza clientes, encomendas e rotas num painel web, e o <strong>entregador</strong> segue a rota otimizada numa app no telemóvel, com GPS e atualização do estado de cada entrega em tempo real.",
        en: "RouteTrack is a delivery management platform: the <strong>manager</strong> organises customers, orders and routes on a web dashboard, and the <strong>driver</strong> follows the optimised route in a phone app, with GPS and real-time status updates for every delivery.",
        es: "RouteTrack es una plataforma para gestionar entregas: el <strong>gestor</strong> organiza clientes, pedidos y rutas en un panel web, y el <strong>repartidor</strong> sigue la ruta optimizada en una app del móvil, con GPS y estado de cada entrega en tiempo real.",
        fr: "RouteTrack est une plateforme de gestion des livraisons : le <strong>responsable</strong> organise clients, commandes et tournées sur un tableau de bord web, et le <strong>livreur</strong> suit l'itinéraire optimisé dans une application mobile, avec GPS et état de chaque livraison en temps réel.",
        ru: "RouteTrack — платформа для управления доставками: <strong>менеджер</strong> работает с клиентами, заказами и маршрутами в веб-панели, а <strong>курьер</strong> едет по оптимальному маршруту в мобильном приложении с GPS и обновлением статуса каждой доставки в реальном времени."
      },
      sugestoes: ["como", "precos", "demo"]
    },
    {
      id: "como", prioridade: 2,
      palavras: ["como funciona", "funciona", "passos", "como usar", "how does it work", "how it works", "how do i use", "como se usa", "comment ca marche", "comment ça marche", "fonctionne", "comment utiliser", "как работает", "как это работает", "как пользоваться"],
      resposta: {
        pt: "Funciona em 4 passos: 1️⃣ o gestor regista clientes e encomendas; 2️⃣ cria a rota e atribui-a a um entregador; 3️⃣ o entregador navega até cada morada com o Google Maps; 4️⃣ marca cada entrega como feita ou falhada e no fim recebe o resumo do dia. Vê mais em <a href=\"index.html#como-funciona\">Como funciona</a>.",
        en: "It works in 4 steps: 1️⃣ the manager adds customers and orders; 2️⃣ creates the route and assigns it to a driver; 3️⃣ the driver navigates to each address with Google Maps; 4️⃣ marks each delivery as done or failed and gets the day's summary at the end. See more in <a href=\"index.html#como-funciona\">How it works</a>.",
        es: "Funciona en 4 pasos: 1️⃣ el gestor registra clientes y pedidos; 2️⃣ crea la ruta y la asigna a un repartidor; 3️⃣ el repartidor navega a cada dirección con Google Maps; 4️⃣ marca cada entrega como realizada o fallida y al final recibe el resumen del día. Más en <a href=\"index.html#como-funciona\">Cómo funciona</a>.",
        fr: "Cela fonctionne en 4 étapes : 1️⃣ le responsable enregistre clients et commandes ; 2️⃣ il crée la tournée et l'attribue à un livreur ; 3️⃣ le livreur se rend à chaque adresse avec Google Maps ; 4️⃣ il marque chaque livraison comme effectuée ou échouée et reçoit le résumé du jour. Plus d'infos dans <a href=\"index.html#como-funciona\">Fonctionnement</a>.",
        ru: "Всё работает в 4 шага: 1️⃣ менеджер добавляет клиентов и заказы; 2️⃣ создаёт маршрут и назначает курьера; 3️⃣ курьер едет по каждому адресу с Google Maps; 4️⃣ отмечает доставку как выполненную или сорванную и в конце получает сводку за день. Подробнее — в разделе <a href=\"index.html#como-funciona\">Как это работает</a>."
      },
      sugestoes: ["app", "rotas", "precos"]
    },
    {
      id: "precos", prioridade: 1,
      palavras: ["preco", "quanto custa", "quanto e", "custa", "custo", "valor", "planos", "plano", "price", "pricing", "cost", "how much", "plans", "precio", "cuanto cuesta", "cuesta", "planes", "=prix", "tarif", "combien", "coute", "formule", "цена", "стоимост", "сколько стоит", "тариф"],
      resposta: {
        pt: "Temos 3 planos: 🆓 <strong>Grátis</strong> — 0 € (1 gestor, até 2 entregadores, 50 entregas/mês); ⭐ <strong>Pro</strong> — 119 €/mês ou 1.190 €/ano (até 10 entregadores, entregas ilimitadas); 🏢 <strong>Empresa</strong> — 239 €/mês ou 2.930 €/ano (entregadores ilimitados). Preços sem IVA. Vê tudo em <a href=\"index.html#planos\">Planos</a>.",
        en: "We have 3 plans: 🆓 <strong>Free</strong> — €0 (1 manager, up to 2 drivers, 50 deliveries/month); ⭐ <strong>Pro</strong> — €119/month or €1,190/year (up to 10 drivers, unlimited deliveries); 🏢 <strong>Business</strong> — €239/month or €2,930/year (unlimited drivers). Prices exclude VAT. See everything in <a href=\"index.html#planos\">Pricing</a>.",
        es: "Tenemos 3 planes: 🆓 <strong>Gratis</strong> — 0 € (1 gestor, hasta 2 repartidores, 50 entregas/mes); ⭐ <strong>Pro</strong> — 119 €/mes o 1.190 €/año (hasta 10 repartidores, entregas ilimitadas); 🏢 <strong>Empresa</strong> — 239 €/mes o 2.930 €/año (repartidores ilimitados). Precios sin IVA. Todo en <a href=\"index.html#planos\">Precios</a>.",
        fr: "Nous avons 3 formules : 🆓 <strong>Gratuit</strong> — 0 € (1 responsable, jusqu'à 2 livreurs, 50 livraisons/mois) ; ⭐ <strong>Pro</strong> — 119 €/mois ou 1 190 €/an (jusqu'à 10 livreurs, livraisons illimitées) ; 🏢 <strong>Entreprise</strong> — 239 €/mois ou 2 930 €/an (livreurs illimités). Prix hors TVA. Tout est dans <a href=\"index.html#planos\">Tarifs</a>.",
        ru: "У нас 3 тарифа: 🆓 <strong>Бесплатный</strong> — 0 € (1 менеджер, до 2 курьеров, 50 доставок в месяц); ⭐ <strong>Pro</strong> — 119 € в месяц или 1 190 € в год (до 10 курьеров, безлимитные доставки); 🏢 <strong>Бизнес</strong> — 239 € в месяц или 2 930 € в год (безлимитное число курьеров). Цены без НДС. Подробнее — в разделе <a href=\"index.html#planos\">Тарифы</a>."
      },
      sugestoes: ["recomendar", "personalizado", "teste", "anual"]
    },
    {
      id: "gratis", prioridade: 6,
      palavras: ["plano gratis", "plano gratuito", "gratuito", "de graca", "free plan", "=free", "plan gratis", "gratuit", "formule gratuite", "бесплатн"],
      resposta: {
        pt: "O plano <strong>Grátis</strong> custa 0 € para sempre e inclui 1 gestor, até 2 entregadores, até 50 entregas por mês, gestão de clientes e encomendas e rotas otimizadas com o Google Maps. É ideal para experimentar numa operação pequena.",
        en: "The <strong>Free</strong> plan costs €0 forever and includes 1 manager, up to 2 drivers, up to 50 deliveries per month, customer and order management and optimised routes with Google Maps. Ideal for trying it out in a small operation.",
        es: "El plan <strong>Gratis</strong> cuesta 0 € para siempre e incluye 1 gestor, hasta 2 repartidores, hasta 50 entregas al mes, gestión de clientes y pedidos y rutas optimizadas con Google Maps. Ideal para probarlo en una operación pequeña.",
        fr: "La formule <strong>Gratuit</strong> coûte 0 € pour toujours et comprend 1 responsable, jusqu'à 2 livreurs, jusqu'à 50 livraisons par mois, la gestion des clients et commandes et des itinéraires optimisés avec Google Maps. Idéale pour essayer sur une petite activité.",
        ru: "Тариф <strong>Бесплатный</strong> стоит 0 € навсегда: 1 менеджер, до 2 курьеров, до 50 доставок в месяц, управление клиентами и заказами и оптимальные маршруты с Google Maps. Отлично подходит, чтобы попробовать в небольшой службе."
      },
      sugestoes: ["recomendar", "precos"]
    },
    {
      id: "pro", prioridade: 6,
      palavras: ["=pro", "plano pro", "plan pro", "formule pro", "тариф pro"],
      resposta: {
        pt: "O plano <strong>Pro</strong> custa 119 €/mês ou 1.190 €/ano e inclui tudo o que está no Grátis, mais: até 10 entregadores, entregas ilimitadas, localização em tempo real e relatórios e avaliação dos entregadores. Tem 14 dias de teste grátis.",
        en: "The <strong>Pro</strong> plan costs €119/month or €1,190/year and includes everything in Free, plus: up to 10 drivers, unlimited deliveries, real-time location and driver reports and ratings. It comes with a 14-day free trial.",
        es: "El plan <strong>Pro</strong> cuesta 119 €/mes o 1.190 €/año e incluye todo lo de Gratis, más: hasta 10 repartidores, entregas ilimitadas, ubicación en tiempo real e informes y valoración de repartidores. Incluye 14 días de prueba gratis.",
        fr: "La formule <strong>Pro</strong> coûte 119 €/mois ou 1 190 €/an et comprend tout ce qu'offre Gratuit, plus : jusqu'à 10 livreurs, livraisons illimitées, localisation en temps réel, rapports et évaluation des livreurs. Avec 14 jours d'essai gratuit.",
        ru: "Тариф <strong>Pro</strong> стоит 119 € в месяц или 1 190 € в год и включает всё из бесплатного тарифа, а также: до 10 курьеров, безлимитные доставки, местоположение в реальном времени, отчёты и оценку курьеров. Есть 14 дней бесплатно."
      },
      sugestoes: ["teste", "anual", "recomendar"]
    },
    {
      id: "empresa_plano", prioridade: 6,
      palavras: ["plano empresa", "plano empresarial", "business plan", "=business", "plan empresa", "formule entreprise", "тариф бизнес", "=бизнес"],
      resposta: {
        pt: "O plano <strong>Empresa</strong> custa 239 €/mês ou 2.930 €/ano e inclui tudo o que está no Pro, mais: entregadores ilimitados, vários gestores na mesma conta, suporte prioritário e ajuda na configuração inicial. Também tem 14 dias de teste grátis.",
        en: "The <strong>Business</strong> plan costs €239/month or €2,930/year and includes everything in Pro, plus: unlimited drivers, several managers on the same account, priority support and help with the initial setup. It also comes with a 14-day free trial.",
        es: "El plan <strong>Empresa</strong> cuesta 239 €/mes o 2.930 €/año e incluye todo lo de Pro, más: repartidores ilimitados, varios gestores en la misma cuenta, soporte prioritario y ayuda con la configuración inicial. También tiene 14 días de prueba gratis.",
        fr: "La formule <strong>Entreprise</strong> coûte 239 €/mois ou 2 930 €/an et comprend tout ce qu'offre Pro, plus : livreurs illimités, plusieurs responsables sur le même compte, assistance prioritaire et aide à la configuration initiale. Avec 14 jours d'essai gratuit.",
        ru: "Тариф <strong>Бизнес</strong> стоит 239 € в месяц или 2 930 € в год и включает всё из Pro, а также: безлимитное число курьеров, несколько менеджеров в одном аккаунте, приоритетную поддержку и помощь с начальной настройкой. Тоже есть 14 дней бесплатно."
      },
      sugestoes: ["personalizado", "demo", "contacto"]
    },
    {
      id: "recomendar", prioridade: 3,
      palavras: ["que plano", "qual plano", "melhor plano", "plano para mim", "plano ideal", "recomend", "aconselh", "which plan", "what plan", "best plan", "right plan", "recommend", "que plan", "cual plan", "mejor plan", "quel plan", "quelle formule", "conseill", "какой тариф", "какой план", "посовет", "подобрать тариф"],
      resposta: null, // resposta especial: o motor pergunta quantos entregadores
      sugestoes: []
    },
    {
      id: "personalizado", prioridade: 4,
      palavras: ["personaliz", "a medida", "sob medida", "feito a medida", "custom", "tailored", "bespoke", "enterprise", "sur mesure", "personnalis", "индивидуальн", "под заказ", "особые условия", "negoci", "proposta", "volume", "grande empresa", "muitos entregadores", "quote", "presupuesto", "devis", "коммерческое предложение"],
      resposta: {
        pt: "Sim! 🙌 Para equipas grandes (por exemplo, mais de 50 entregadores) ou com necessidades especiais, fazemos uma <strong>proposta à medida</strong> com base no plano Empresa: número de entregadores, vários gestores, ajuda na configuração e condições de pagamento. Diz-me quantos entregadores tens, ou <a href=\"contacto.html\">fala com a nossa equipa</a>.",
        en: "Yes! 🙌 For large teams (for example, more than 50 drivers) or special needs, we put together a <strong>tailored offer</strong> based on the Business plan: number of drivers, several managers, setup help and payment terms. Tell me how many drivers you have, or <a href=\"contacto.html\">talk to our team</a>.",
        es: "¡Sí! 🙌 Para equipos grandes (por ejemplo, más de 50 repartidores) o con necesidades especiales, hacemos una <strong>propuesta a medida</strong> basada en el plan Empresa: número de repartidores, varios gestores, ayuda con la configuración y condiciones de pago. Dime cuántos repartidores tienes o <a href=\"contacto.html\">habla con nuestro equipo</a>.",
        fr: "Oui ! 🙌 Pour les grandes équipes (par exemple plus de 50 livreurs) ou des besoins particuliers, nous préparons une <strong>offre sur mesure</strong> basée sur la formule Entreprise : nombre de livreurs, plusieurs responsables, aide à la configuration et conditions de paiement. Dites-moi combien de livreurs vous avez, ou <a href=\"contacto.html\">parlez à notre équipe</a>.",
        ru: "Да! 🙌 Для больших команд (например, больше 50 курьеров) или особых задач мы готовим <strong>индивидуальное предложение</strong> на основе тарифа Бизнес: число курьеров, несколько менеджеров, помощь с настройкой и условия оплаты. Напишите, сколько у вас курьеров, или <a href=\"contacto.html\">свяжитесь с нашей командой</a>."
      },
      sugestoes: ["recomendar", "contacto", "demo"]
    },
    {
      id: "anual", prioridade: 3,
      palavras: ["desconto anual", "descuento anual", "annual discount", "yearly discount", "reduction annuelle", "годовая скидка", "anual", "anualmente", "por ano", "mensal", "mensalmente", "por mes", "pagar ao ano", "yearly", "annual", "monthly", "per year", "a year", "mensual", "al ano", "annuel", "mensuel", "par an", "годов", "в год", "ежемесяч", "ежегодн", "помесячно", "за год"],
      resposta: {
        pt: "Podes pagar ao mês ou ao ano. ⭐ <strong>Pro</strong>: 119 €/mês ou 1.190 €/ano (pagando ao ano poupas 238 € face a 12 meses). 🏢 <strong>Empresa</strong>: 239 €/mês ou 2.930 €/ano. No site, o botão <em>Mensal / Anual</em> nos <a href=\"index.html#planos\">Planos</a> mostra os dois preços.",
        en: "You can pay monthly or yearly. ⭐ <strong>Pro</strong>: €119/month or €1,190/year (paying yearly saves €238 compared with 12 months). 🏢 <strong>Business</strong>: €239/month or €2,930/year. The <em>Monthly / Yearly</em> switch in <a href=\"index.html#planos\">Pricing</a> shows both prices.",
        es: "Puedes pagar al mes o al año. ⭐ <strong>Pro</strong>: 119 €/mes o 1.190 €/año (pagando al año ahorras 238 € frente a 12 meses). 🏢 <strong>Empresa</strong>: 239 €/mes o 2.930 €/año. El botón <em>Mensual / Anual</em> en <a href=\"index.html#planos\">Precios</a> muestra los dos precios.",
        fr: "Vous pouvez payer au mois ou à l'année. ⭐ <strong>Pro</strong> : 119 €/mois ou 1 190 €/an (à l'année, vous économisez 238 € par rapport à 12 mois). 🏢 <strong>Entreprise</strong> : 239 €/mois ou 2 930 €/an. Le bouton <em>Mensuel / Annuel</em> dans <a href=\"index.html#planos\">Tarifs</a> affiche les deux prix.",
        ru: "Можно платить помесячно или за год. ⭐ <strong>Pro</strong>: 119 € в месяц или 1 190 € в год (при оплате за год экономия 238 € по сравнению с 12 месяцами). 🏢 <strong>Бизнес</strong>: 239 € в месяц или 2 930 € в год. Переключатель <em>Помесячно / Ежегодно</em> в разделе <a href=\"index.html#planos\">Тарифы</a> показывает обе цены."
      },
      sugestoes: ["pagamento", "teste", "cancelar"]
    },
    {
      id: "teste", prioridade: 3,
      palavras: ["teste", "trial", "experimentar", "14 dias", "periodo de teste", "testar", "try", "free trial", "prueba", "probar", "=essai", "essayer", "пробн", "попробовать", "тестов"],
      resposta: {
        pt: "Os planos <strong>Pro</strong> e <strong>Empresa</strong> têm <strong>14 dias de teste grátis</strong>. Durante o teste tens acesso a tudo e podes cancelar sem pagar nada. E o plano Grátis pode ser usado para sempre, sem limite de tempo. 🙂",
        en: "The <strong>Pro</strong> and <strong>Business</strong> plans include a <strong>14-day free trial</strong>. During the trial you get full access and can cancel without paying anything. And the Free plan can be used forever, with no time limit. 🙂",
        es: "Los planes <strong>Pro</strong> y <strong>Empresa</strong> tienen <strong>14 días de prueba gratis</strong>. Durante la prueba tienes acceso a todo y puedes cancelar sin pagar nada. Y el plan Gratis puede usarse para siempre, sin límite de tiempo. 🙂",
        fr: "Les formules <strong>Pro</strong> et <strong>Entreprise</strong> incluent <strong>14 jours d'essai gratuit</strong>. Pendant l'essai, vous avez accès à tout et pouvez résilier sans rien payer. Et la formule Gratuit est utilisable pour toujours, sans limite de durée. 🙂",
        ru: "В тарифах <strong>Pro</strong> и <strong>Бизнес</strong> есть <strong>14 дней бесплатно</strong>. В пробный период доступно всё, и можно отказаться, ничего не заплатив. А бесплатным тарифом можно пользоваться бессрочно. 🙂"
      },
      sugestoes: ["recomendar", "cancelar", "demo"]
    },
    {
      id: "cancelar", prioridade: 3,
      palavras: ["cancel", "fidelizacao", "contrato", "compromisso", "desistir", "rescindir", "lock-in", "contract", "commitment", "permanencia", "resilier", "annuler", "engagement", "отмен", "отказаться", "договор", "расторг"],
      resposta: {
        pt: "Não há fidelização. 👍 Podes cancelar a qualquer momento nas definições da conta. Se cancelares durante os 14 dias de teste, não pagas nada. Os detalhes estão nos <a href=\"termos.html\">Termos de Uso</a>.",
        en: "There's no lock-in. 👍 You can cancel at any time in your account settings. If you cancel during the 14-day trial, you pay nothing. The details are in the <a href=\"termos.html\">Terms of Use</a>.",
        es: "No hay permanencia. 👍 Puedes cancelar en cualquier momento en los ajustes de la cuenta. Si cancelas durante los 14 días de prueba, no pagas nada. Los detalles están en los <a href=\"termos.html\">Términos de uso</a>.",
        fr: "Il n'y a aucun engagement. 👍 Vous pouvez résilier à tout moment dans les paramètres du compte. Si vous résiliez pendant les 14 jours d'essai, vous ne payez rien. Les détails figurent dans les <a href=\"termos.html\">Conditions d'utilisation</a>.",
        ru: "Никаких обязательств. 👍 Отменить подписку можно в любой момент в настройках аккаунта. Если отменить в течение 14 пробных дней, вы ничего не платите. Подробности — в <a href=\"termos.html\">Условиях использования</a>."
      },
      sugestoes: ["mudar_plano", "teste"]
    },
    {
      id: "mudar_plano", prioridade: 3,
      palavras: ["mudar de plano", "trocar de plano", "mudar o plano", "upgrade", "downgrade", "subir de plano", "change plan", "switch plan", "change my plan", "cambiar de plan", "cambiar el plan", "changer de formule", "сменить тариф", "перейти на", "поменять тариф"],
      resposta: {
        pt: "Podes mudar de plano quando quiseres, para cima ou para baixo. ⬆️⬇️ Ao subir, as novas funcionalidades ficam ativas logo; ao descer, a mudança aplica-se no período seguinte.",
        en: "You can change plans whenever you like, up or down. ⬆️⬇️ When you upgrade, the new features are active right away; when you downgrade, the change applies from the next period.",
        es: "Puedes cambiar de plan cuando quieras, hacia arriba o hacia abajo. ⬆️⬇️ Al subir, las nuevas funciones se activan enseguida; al bajar, el cambio se aplica en el siguiente periodo.",
        fr: "Vous pouvez changer de formule quand vous voulez, vers le haut ou vers le bas. ⬆️⬇️ En passant à une formule supérieure, les nouvelles fonctions sont actives tout de suite ; en descendant, le changement s'applique à la période suivante.",
        ru: "Тариф можно сменить в любой момент — как на более дорогой, так и на более дешёвый. ⬆️⬇️ При повышении новые функции включаются сразу, при понижении изменение действует со следующего периода."
      },
      sugestoes: ["precos", "cancelar"]
    },
    {
      id: "pagamento", prioridade: 3,
      palavras: ["=pagar", "pagamento", "cartao", "mb way", "mbway", "multibanco", "transferencia", "fatura", "faturacao", "recibo", "payment", "=pay", "credit card", "card", "invoice", "receipt", "=pago", "tarjeta", "factura", "paiement", "payer", "carte", "facture", "оплат", "карт", "счет", "квитанц"],
      resposta: {
        pt: "Podes pagar com <strong>cartão de crédito ou débito</strong> ou por <strong>transferência bancária</strong>. Recebes a fatura por email todos os meses (ou uma vez por ano, se pagares ao ano). Os preços apresentados não incluem IVA.",
        en: "You can pay by <strong>credit or debit card</strong> or <strong>bank transfer</strong>. You receive the invoice by email every month (or once a year, if you pay yearly). The prices shown exclude VAT.",
        es: "Puedes pagar con <strong>tarjeta de crédito o débito</strong> o por <strong>transferencia bancaria</strong>. Recibes la factura por email cada mes (o una vez al año, si pagas al año). Los precios no incluyen IVA.",
        fr: "Vous pouvez payer par <strong>carte de crédit ou de débit</strong> ou par <strong>virement bancaire</strong>. Vous recevez la facture par e-mail chaque mois (ou une fois par an, si vous payez à l'année). Les prix affichés sont hors TVA.",
        ru: "Оплатить можно <strong>банковской картой</strong> или <strong>банковским переводом</strong>. Счёт приходит на email каждый месяц (или раз в год при годовой оплате). Указанные цены не включают НДС."
      },
      sugestoes: ["iva", "anual"]
    },
    {
      id: "iva", prioridade: 4,
      palavras: ["=iva", "imposto", "=vat", "=tax", "taxes", "impuesto", "=tva", "taxe", "ндс", "налог"],
      resposta: {
        pt: "Os preços dos planos são apresentados <strong>sem IVA</strong>. O IVA é acrescentado na fatura, de acordo com a lei portuguesa.",
        en: "Plan prices are shown <strong>excluding VAT</strong>. VAT is added on the invoice, in line with Portuguese law.",
        es: "Los precios de los planes se muestran <strong>sin IVA</strong>. El IVA se añade en la factura, según la ley portuguesa.",
        fr: "Les prix des formules sont affichés <strong>hors TVA</strong>. La TVA est ajoutée sur la facture, conformément à la loi portugaise.",
        ru: "Цены тарифов указаны <strong>без НДС</strong>. НДС добавляется в счёт в соответствии с законодательством Португалии."
      },
      sugestoes: ["pagamento", "precos"]
    },
    {
      id: "app", prioridade: 2,
      palavras: ["android", "iphone", "=ios", "telemovel", "celular", "instalar", "descarregar", "download", "app store", "play store", "smartphone", "aplicacao", "mobile", "phone", "movil", "telephone", "application", "приложени", "телефон", "андроид", "айфон", "смартфон"],
      resposta: {
        pt: "A app do entregador funciona em <strong>Android e iPhone (iOS)</strong> — foi feita com Flutter, por isso é a mesma app nos dois. O gestor usa o painel web no computador, em qualquer browser. 📱💻",
        en: "The driver app runs on <strong>Android and iPhone (iOS)</strong> — it's built with Flutter, so it's the same app on both. The manager uses the web dashboard on a computer, in any browser. 📱💻",
        es: "La app del repartidor funciona en <strong>Android e iPhone (iOS)</strong> — está hecha con Flutter, así que es la misma app en los dos. El gestor usa el panel web en el ordenador, en cualquier navegador. 📱💻",
        fr: "L'application du livreur fonctionne sur <strong>Android et iPhone (iOS)</strong> — elle est développée avec Flutter, c'est donc la même sur les deux. Le responsable utilise le tableau de bord web sur ordinateur, dans n'importe quel navigateur. 📱💻",
        ru: "Приложение курьера работает на <strong>Android и iPhone (iOS)</strong> — оно сделано на Flutter, поэтому на обеих платформах одинаковое. Менеджер работает в веб-панели на компьютере, в любом браузере. 📱💻"
      },
      sugestoes: ["offline", "gps", "painel"]
    },
    {
      id: "painel", prioridade: 2,
      palavras: ["painel", "computador", "browser", "navegador", "dashboard", "computer", "=web", "=panel", "ordenador", "tableau de bord", "ordinateur", "панел", "компьютер", "браузер"],
      resposta: {
        pt: "O <strong>painel web</strong> é para o gestor e abre em qualquer browser (Chrome, Edge, Firefox, Safari), sem instalar nada. Lá registas clientes e encomendas, crias rotas, vês os entregadores no mapa e consultas os relatórios.",
        en: "The <strong>web dashboard</strong> is for the manager and opens in any browser (Chrome, Edge, Firefox, Safari), with nothing to install. There you add customers and orders, create routes, see drivers on the map and view reports.",
        es: "El <strong>panel web</strong> es para el gestor y se abre en cualquier navegador (Chrome, Edge, Firefox, Safari), sin instalar nada. Allí registras clientes y pedidos, creas rutas, ves a los repartidores en el mapa y consultas los informes.",
        fr: "Le <strong>tableau de bord web</strong> est destiné au responsable et s'ouvre dans n'importe quel navigateur (Chrome, Edge, Firefox, Safari), sans rien installer. Vous y enregistrez clients et commandes, créez des tournées, voyez les livreurs sur la carte et consultez les rapports.",
        ru: "<strong>Веб-панель</strong> предназначена для менеджера и открывается в любом браузере (Chrome, Edge, Firefox, Safari) без установки. В ней вы добавляете клиентов и заказы, создаёте маршруты, видите курьеров на карте и смотрите отчёты."
      },
      sugestoes: ["relatorios", "clientes", "gestores"]
    },
    {
      id: "gps", prioridade: 3,
      palavras: ["gps", "localizacao", "rastre", "onde esta o entregador", "seguir o entregador", "location", "track", "tracking", "ubicacion", "localizacion", "rastrear", "localisation", "suivre", "геолокац", "местоположен", "отслеж"],
      resposta: {
        pt: "📍 A app usa o GPS do telemóvel para o gestor ver no mapa onde está cada entregador, em tempo real. A localização <strong>só é partilhada enquanto há uma rota ativa</strong> e com autorização do entregador, e os dados de localização são apagados ao fim de 90 dias. Mais em <a href=\"privacidade.html#localizacao\">Privacidade</a>.",
        en: "📍 The app uses the phone's GPS so the manager can see where each driver is on the map, in real time. Location is <strong>only shared while a route is active</strong> and with the driver's permission, and location data is deleted after 90 days. More in <a href=\"privacidade.html#localizacao\">Privacy</a>.",
        es: "📍 La app usa el GPS del móvil para que el gestor vea en el mapa dónde está cada repartidor, en tiempo real. La ubicación <strong>solo se comparte mientras hay una ruta activa</strong> y con permiso del repartidor, y los datos de ubicación se borran a los 90 días. Más en <a href=\"privacidade.html#localizacao\">Privacidad</a>.",
        fr: "📍 L'application utilise le GPS du téléphone pour que le responsable voie sur la carte où se trouve chaque livreur, en temps réel. La position <strong>n'est partagée que pendant une tournée active</strong> et avec l'accord du livreur, et les données de localisation sont supprimées au bout de 90 jours. Plus d'infos dans <a href=\"privacidade.html#localizacao\">Confidentialité</a>.",
        ru: "📍 Приложение использует GPS телефона, чтобы менеджер видел на карте, где находится каждый курьер, в реальном времени. Местоположение <strong>передаётся только во время активного маршрута</strong> и с разрешения курьера, а данные о местоположении удаляются через 90 дней. Подробнее — в разделе <a href=\"privacidade.html#localizacao\">Конфиденциальность</a>."
      },
      sugestoes: ["dados", "tempo_real"]
    },
    {
      id: "offline", prioridade: 4,
      palavras: ["sem internet", "offline", "sem rede", "sem dados", "fica sem net", "no internet", "without internet", "no signal", "sin internet", "sin conexion", "sans internet", "hors ligne", "pas de reseau", "без интернета", "офлайн", "нет сети"],
      resposta: {
        pt: "Se a rede falhar durante a rota, a app continua a funcionar: guarda as alterações (por exemplo, entregas marcadas como feitas) e <strong>sincroniza sozinha</strong> quando a internet voltar. A navegação do Google Maps depende da rede do telemóvel.",
        en: "If the connection drops during a route, the app keeps working: it saves the changes (for example, deliveries marked as done) and <strong>syncs automatically</strong> when the internet is back. Google Maps navigation depends on the phone's network.",
        es: "Si la red falla durante la ruta, la app sigue funcionando: guarda los cambios (por ejemplo, entregas marcadas como realizadas) y <strong>se sincroniza sola</strong> cuando vuelve internet. La navegación de Google Maps depende de la red del móvil.",
        fr: "Si le réseau coupe pendant la tournée, l'application continue de fonctionner : elle enregistre les changements (par exemple les livraisons marquées comme effectuées) et <strong>se synchronise toute seule</strong> au retour d'Internet. La navigation Google Maps dépend du réseau du téléphone.",
        ru: "Если связь пропадёт во время маршрута, приложение продолжит работать: сохранит изменения (например, отметки о доставке) и <strong>синхронизируется само</strong>, когда интернет появится. Навигация Google Maps зависит от сети телефона."
      },
      sugestoes: ["app", "tempo_real"]
    },
    {
      id: "maps", prioridade: 3,
      palavras: ["google maps", "waze", "navegacao", "navigation", "navegacion", "navigateur gps", "навигац", "навигатор", "apple maps"],
      resposta: {
        pt: "🗺️ A navegação é feita com o <strong>Google Maps</strong>: com um toque, a app abre o Google Maps com todas as moradas da rota pela ordem certa. De momento não há ligação ao Waze nem ao Apple Maps.",
        en: "🗺️ Navigation uses <strong>Google Maps</strong>: with one tap, the app opens Google Maps with all the route's addresses in the right order. There's no Waze or Apple Maps integration at the moment.",
        es: "🗺️ La navegación se hace con <strong>Google Maps</strong>: con un toque, la app abre Google Maps con todas las direcciones de la ruta en el orden correcto. De momento no hay conexión con Waze ni Apple Maps.",
        fr: "🗺️ La navigation se fait avec <strong>Google Maps</strong> : d'un geste, l'application ouvre Google Maps avec toutes les adresses de la tournée dans le bon ordre. Il n'y a pas encore d'intégration avec Waze ni Apple Maps.",
        ru: "🗺️ Навигация работает через <strong>Google Maps</strong>: одним касанием приложение открывает Google Maps со всеми адресами маршрута в правильном порядке. Пока интеграции с Waze и Apple Maps нет."
      },
      sugestoes: ["rotas", "app"]
    },
    {
      id: "rotas", prioridade: 2,
      palavras: ["otimiz", "=rota", "=rotas", "paragens", "paragem", "ordem das", "caminho mais curto", "=route", "=routes", "stops", "optimi", "=ruta", "=rutas", "paradas", "itinerair", "tournee", "arrets", "маршрут", "остановк", "оптимиз"],
      resposta: {
        pt: "🧭 A RouteTrack ordena as paragens pelo <strong>caminho mais curto</strong>, para evitar voltar atrás na mesma rua e poupar tempo e quilómetros. O gestor pode ajustar a ordem antes de atribuir a rota, e o entregador abre tudo no Google Maps com um toque.",
        en: "🧭 RouteTrack orders the stops by the <strong>shortest path</strong>, to avoid doubling back on the same street and save time and kilometres. The manager can adjust the order before assigning the route, and the driver opens everything in Google Maps with one tap.",
        es: "🧭 RouteTrack ordena las paradas por el <strong>camino más corto</strong>, para evitar volver atrás en la misma calle y ahorrar tiempo y kilómetros. El gestor puede ajustar el orden antes de asignar la ruta, y el repartidor lo abre todo en Google Maps con un toque.",
        fr: "🧭 RouteTrack classe les arrêts selon le <strong>chemin le plus court</strong>, pour éviter de revenir sur ses pas et économiser temps et kilomètres. Le responsable peut ajuster l'ordre avant d'attribuer la tournée, et le livreur ouvre tout dans Google Maps d'un geste.",
        ru: "🧭 RouteTrack упорядочивает остановки по <strong>кратчайшему пути</strong>, чтобы не возвращаться по той же улице и экономить время и километры. Менеджер может поменять порядок перед назначением маршрута, а курьер открывает всё в Google Maps одним касанием."
      },
      sugestoes: ["maps", "limites", "como"]
    },
    {
      id: "relatorios", prioridade: 2,
      palavras: ["relatorio", "estatistic", "desempenho", "avaliac", "pontuac", "metricas", "report", "statistic", "performance", "rating", "=score", "informe", "estadistic", "rendimiento", "valoracion", "rapport", "statistique", "evaluation", "отчет", "статистик", "оценк", "рейтинг"],
      resposta: {
        pt: "📊 Todos os dias é criado um resumo automático com as entregas feitas e falhadas e a taxa de sucesso de cada entregador. Há também uma <strong>pontuação</strong> para comparar o desempenho da equipa. Os relatórios estão nos planos <strong>Pro</strong> e <strong>Empresa</strong>.",
        en: "📊 Every day an automatic summary is created with completed and failed deliveries and each driver's success rate. There's also a <strong>score</strong> to compare the team's performance. Reports are included in the <strong>Pro</strong> and <strong>Business</strong> plans.",
        es: "📊 Cada día se crea un resumen automático con las entregas realizadas y fallidas y la tasa de éxito de cada repartidor. También hay una <strong>puntuación</strong> para comparar el rendimiento del equipo. Los informes están en los planes <strong>Pro</strong> y <strong>Empresa</strong>.",
        fr: "📊 Chaque jour, un résumé automatique est créé avec les livraisons effectuées et échouées et le taux de réussite de chaque livreur. Il y a aussi une <strong>note</strong> pour comparer les performances de l'équipe. Les rapports sont inclus dans les formules <strong>Pro</strong> et <strong>Entreprise</strong>.",
        ru: "📊 Каждый день автоматически создаётся сводка с выполненными и сорванными доставками и долей успешных доставок каждого курьера. Есть и <strong>оценка</strong> для сравнения работы команды. Отчёты входят в тарифы <strong>Pro</strong> и <strong>Бизнес</strong>."
      },
      sugestoes: ["precos", "painel"]
    },
    {
      id: "clientes", prioridade: 1,
      palavras: ["clientes", "=cliente", "encomenda", "moradas", "historico", "customers", "=customer", "=orders", "historial", "=clients", "commandes", "клиент", "заказ", "история"],
      resposta: {
        pt: "No painel web registas os <strong>clientes</strong> (contactos, moradas e notas, como o código do portão) e as <strong>encomendas</strong> de cada um. Cada encomenda tem um estado — pendente, em rota, entregue ou falhada — e podes pesquisar e filtrar por data ou estado.",
        en: "On the web dashboard you add <strong>customers</strong> (contacts, addresses and notes, like the gate code) and each one's <strong>orders</strong>. Every order has a status — pending, on route, delivered or failed — and you can search and filter by date or status.",
        es: "En el panel web registras los <strong>clientes</strong> (contactos, direcciones y notas, como el código del portal) y los <strong>pedidos</strong> de cada uno. Cada pedido tiene un estado — pendiente, en ruta, entregado o fallido — y puedes buscar y filtrar por fecha o estado.",
        fr: "Sur le tableau de bord web, vous enregistrez les <strong>clients</strong> (contacts, adresses et notes, comme le code du portail) et leurs <strong>commandes</strong>. Chaque commande a un état — en attente, en route, livrée ou échouée — et vous pouvez rechercher et filtrer par date ou état.",
        ru: "В веб-панели вы добавляете <strong>клиентов</strong> (контакты, адреса и заметки, например код ворот) и их <strong>заказы</strong>. У каждого заказа есть статус — ожидает, в пути, доставлен или не доставлен — и можно искать и фильтровать по дате или статусу."
      },
      sugestoes: ["integracoes", "limites"]
    },
    {
      id: "tempo_real", prioridade: 3,
      palavras: ["tempo real", "sincroniz", "real time", "real-time", "=live", "tiempo real", "temps reel", "synchronis", "реальном времени", "синхрон"],
      resposta: {
        pt: "⚡ Tudo é sincronizado em <strong>tempo real</strong> com o Firebase: quando o entregador marca uma entrega como feita, o gestor vê a mudança no painel no mesmo instante.",
        en: "⚡ Everything syncs in <strong>real time</strong> with Firebase: when the driver marks a delivery as done, the manager sees the change on the dashboard instantly.",
        es: "⚡ Todo se sincroniza en <strong>tiempo real</strong> con Firebase: cuando el repartidor marca una entrega como realizada, el gestor ve el cambio en el panel al instante.",
        fr: "⚡ Tout est synchronisé en <strong>temps réel</strong> avec Firebase : quand le livreur marque une livraison comme effectuée, le responsable voit le changement sur le tableau de bord instantanément.",
        ru: "⚡ Всё синхронизируется в <strong>реальном времени</strong> через Firebase: когда курьер отмечает доставку как выполненную, менеджер сразу видит изменение в панели."
      },
      sugestoes: ["tecnologia", "offline"]
    },
    {
      id: "dados", prioridade: 2,
      palavras: ["=dados", "com os meus dados", "com os dados", "os meus dados", "with my data", "my data", "con mis datos", "mis datos", "de mes donnees", "mes donnees", "с моими данными", "мои данные", "rgpd", "gdpr", "privacidade", "seguranca", "protecao", "=data", "privacy", "security", "datos", "privacidad", "seguridad", "donnees", "confidentialite", "securite", "данные", "данных", "конфиденциальн", "безопасн"],
      resposta: {
        pt: "🔒 Seguimos o <strong>RGPD</strong>: usamos ligações e palavras-passe encriptadas, cada empresa só vê os seus próprios dados e <strong>não vendemos dados</strong> nem os usamos para publicidade. Tens direito a aceder, corrigir e apagar os teus dados. Tudo em <a href=\"privacidade.html\">Política de Privacidade</a>.",
        en: "🔒 We follow the <strong>GDPR</strong>: we use encrypted connections and passwords, each company only sees its own data and <strong>we don't sell data</strong> or use it for advertising. You have the right to access, correct and delete your data. Everything is in the <a href=\"privacidade.html\">Privacy Policy</a>.",
        es: "🔒 Cumplimos el <strong>RGPD</strong>: usamos conexiones y contraseñas cifradas, cada empresa solo ve sus propios datos y <strong>no vendemos datos</strong> ni los usamos para publicidad. Tienes derecho a acceder, corregir y borrar tus datos. Todo en la <a href=\"privacidade.html\">Política de privacidad</a>.",
        fr: "🔒 Nous respectons le <strong>RGPD</strong> : connexions et mots de passe chiffrés, chaque entreprise ne voit que ses propres données et <strong>nous ne vendons pas les données</strong> ni ne les utilisons pour la publicité. Vous pouvez accéder à vos données, les corriger et les supprimer. Tout est dans la <a href=\"privacidade.html\">Politique de confidentialité</a>.",
        ru: "🔒 Мы соблюдаем <strong>GDPR</strong>: используем зашифрованные соединения и пароли, каждая компания видит только свои данные, и <strong>мы не продаём данные</strong> и не используем их для рекламы. Вы можете получить, исправить и удалить свои данные. Подробнее — в <a href=\"privacidade.html\">Политике конфиденциальности</a>."
      },
      sugestoes: ["gps", "apagar"]
    },
    {
      id: "apagar", prioridade: 4,
      palavras: ["apagar conta", "eliminar conta", "apagar a conta", "apagar a minha conta", "apago a minha conta", "eliminar a conta", "eliminar a minha conta", "=apagar", "=apago", "=eliminar", "apagar os meus dados", "apagar dados", "eliminar dados", "delete account", "delete my data", "delete my account", "borrar cuenta", "eliminar cuenta", "borrar mis datos", "supprimer compte", "supprimer mon compte", "supprimer mes donnees", "удалить аккаунт", "удалить данные"],
      resposta: {
        pt: "Para apagar a conta ou os teus dados, envia um email para <strong>pathfindertechnologieslda@gmail.com</strong>. Respondemos no máximo em 30 dias, e os dados são apagados ou tornados anónimos.",
        en: "To delete your account or your data, send an email to <strong>pathfindertechnologieslda@gmail.com</strong>. We reply within 30 days at most, and the data is deleted or anonymised.",
        es: "Para borrar la cuenta o tus datos, envía un email a <strong>pathfindertechnologieslda@gmail.com</strong>. Respondemos en un máximo de 30 días, y los datos se borran o se anonimizan.",
        fr: "Pour supprimer votre compte ou vos données, envoyez un e-mail à <strong>pathfindertechnologieslda@gmail.com</strong>. Nous répondons sous 30 jours maximum, et les données sont supprimées ou anonymisées.",
        ru: "Чтобы удалить аккаунт или свои данные, напишите на <strong>pathfindertechnologieslda@gmail.com</strong>. Мы отвечаем не позднее чем через 30 дней, данные удаляются или обезличиваются."
      },
      sugestoes: ["dados", "cancelar"]
    },
    {
      id: "idiomas", prioridade: 3,
      palavras: ["idioma", "lingua", "ingles", "espanhol", "frances", "russo", "language", "english", "spanish", "french", "russian", "idiomas", "espanol", "langue", "anglais", "espagnol", "russe", "язык", "английск", "русск"],
      resposta: {
        pt: "🌍 O site está disponível em <strong>português, inglês, espanhol, francês e russo</strong>. Podes mudar no botão da língua, no topo da página.",
        en: "🌍 The website is available in <strong>Portuguese, English, Spanish, French and Russian</strong>. You can switch with the language button at the top of the page.",
        es: "🌍 El sitio web está disponible en <strong>portugués, inglés, español, francés y ruso</strong>. Puedes cambiarlo con el botón de idioma, arriba en la página.",
        fr: "🌍 Le site est disponible en <strong>portugais, anglais, espagnol, français et russe</strong>. Vous pouvez changer avec le bouton de langue, en haut de la page.",
        ru: "🌍 Сайт доступен на <strong>португальском, английском, испанском, французском и русском</strong>. Язык можно сменить кнопкой вверху страницы."
      },
      sugestoes: ["paises"]
    },
    {
      id: "contacto", prioridade: 2,
      palavras: ["falar com", "pessoa", "humano", "contacto", "contactar", "contato", "=email", "e-mail", "telefone", "ligar", "apoio", "suporte", "talk to", "human", "person", "contact", "support", "=phone", "=call", "hablar con", "persona", "soporte", "telefono", "parler a", "humain", "quelqu'un", "assistance", "связаться", "человек", "оператор", "поддержк", "почт"],
      resposta: {
        pt: "📞 Podes falar com a nossa equipa pelo <a href=\"contacto.html\">formulário de contacto</a>, pelo email <strong>pathfindertechnologieslda@gmail.com</strong> ou pelo telefone <strong>243 926 719</strong>. Respondemos de segunda a sexta, das 9h às 18h.",
        en: "📞 You can reach our team through the <a href=\"contacto.html\">contact form</a>, by email at <strong>pathfindertechnologieslda@gmail.com</strong> or by phone on <strong>+351 243 926 719</strong>. We reply Monday to Friday, 9am to 6pm.",
        es: "📞 Puedes hablar con nuestro equipo con el <a href=\"contacto.html\">formulario de contacto</a>, por email en <strong>pathfindertechnologieslda@gmail.com</strong> o por teléfono al <strong>+351 243 926 719</strong>. Respondemos de lunes a viernes, de 9:00 a 18:00.",
        fr: "📞 Vous pouvez joindre notre équipe via le <a href=\"contacto.html\">formulaire de contact</a>, par e-mail à <strong>pathfindertechnologieslda@gmail.com</strong> ou par téléphone au <strong>+351 243 926 719</strong>. Nous répondons du lundi au vendredi, de 9h à 18h.",
        ru: "📞 Связаться с командой можно через <a href=\"contacto.html\">форму обратной связи</a>, по email <strong>pathfindertechnologieslda@gmail.com</strong> или по телефону <strong>+351 243 926 719</strong>. Мы отвечаем с понедельника по пятницу, с 9:00 до 18:00."
      },
      sugestoes: ["demo", "horario"]
    },
    {
      id: "horario", prioridade: 3,
      palavras: ["horario", "que horas", "aberto", "atendimento", "=hours", "opening", "open on", "=heures", "horaires", "ouvert", "часы работы", "график", "во сколько"],
      resposta: {
        pt: "🕘 O nosso apoio funciona de <strong>segunda a sexta, das 9h às 18h</strong> (hora de Lisboa). Clientes do plano Empresa têm suporte prioritário.",
        en: "🕘 Our support is available <strong>Monday to Friday, 9am to 6pm</strong> (Lisbon time). Business plan customers get priority support.",
        es: "🕘 Nuestro soporte funciona de <strong>lunes a viernes, de 9:00 a 18:00</strong> (hora de Lisboa). Los clientes del plan Empresa tienen soporte prioritario.",
        fr: "🕘 Notre assistance est disponible <strong>du lundi au vendredi, de 9h à 18h</strong> (heure de Lisbonne). Les clients de la formule Entreprise bénéficient d'une assistance prioritaire.",
        ru: "🕘 Поддержка работает <strong>с понедельника по пятницу, с 9:00 до 18:00</strong> (по лиссабонскому времени). Клиенты тарифа Бизнес получают приоритетную поддержку."
      },
      sugestoes: ["contacto"]
    },
    {
      id: "morada", prioridade: 3,
      palavras: ["onde ficam", "onde estao", "morada da empresa", "localizados", "=sede", "escritorio", "where are you", "located", "office", "donde estan", "oficina", "ou etes-vous", "ou etes vous", "bureau", "siege", "где вы", "где находит", "офис"],
      resposta: {
        pt: "🏢 A Pathfinder Technologies fica na <strong>Rua Vale de Salmeirim, n.º 23, Jardim de Cima</strong>. Telefone: <strong>243 926 719</strong>. Vê mais sobre nós na página <a href=\"empresa.html\">Empresa</a>.",
        en: "🏢 Pathfinder Technologies is based at <strong>Rua Vale de Salmeirim, n.º 23, Jardim de Cima, Portugal</strong>. Phone: <strong>+351 243 926 719</strong>. Find out more on the <a href=\"empresa.html\">Company</a> page.",
        es: "🏢 Pathfinder Technologies está en <strong>Rua Vale de Salmeirim, n.º 23, Jardim de Cima, Portugal</strong>. Teléfono: <strong>+351 243 926 719</strong>. Más sobre nosotros en la página <a href=\"empresa.html\">Empresa</a>.",
        fr: "🏢 Pathfinder Technologies est située <strong>Rua Vale de Salmeirim, n.º 23, Jardim de Cima, au Portugal</strong>. Téléphone : <strong>+351 243 926 719</strong>. Découvrez-en plus sur la page <a href=\"empresa.html\">Entreprise</a>.",
        ru: "🏢 Pathfinder Technologies находится по адресу: <strong>Rua Vale de Salmeirim, n.º 23, Jardim de Cima, Португалия</strong>. Телефон: <strong>+351 243 926 719</strong>. Подробнее — на странице <a href=\"empresa.html\">Компания</a>."
      },
      sugestoes: ["empresa", "contacto"]
    },
    {
      id: "empresa", prioridade: 2,
      palavras: ["quem sao", "quem somos", "sobre a empresa", "sobre voces", "a vossa empresa", "who are you", "about the company", "about you", "quienes sois", "quienes son", "sobre la empresa", "qui etes-vous", "qui etes vous", "a propos", "кто вы", "о компании"],
      resposta: {
        pt: "Somos a <strong>Pathfinder Technologies</strong>, uma empresa portuguesa que desenvolve tecnologia para a logística. A RouteTrack é o nosso primeiro produto, criado para tirar as entregas do papel, do Excel e das chamadas telefónicas. Conhece-nos em <a href=\"empresa.html\">Empresa</a>.",
        en: "We're <strong>Pathfinder Technologies</strong>, a Portuguese company that builds technology for logistics. RouteTrack is our first product, created to take deliveries off paper, Excel and phone calls. Get to know us on the <a href=\"empresa.html\">Company</a> page.",
        es: "Somos <strong>Pathfinder Technologies</strong>, una empresa portuguesa que desarrolla tecnología para la logística. RouteTrack es nuestro primer producto, creado para sacar las entregas del papel, el Excel y las llamadas. Conócenos en <a href=\"empresa.html\">Empresa</a>.",
        fr: "Nous sommes <strong>Pathfinder Technologies</strong>, une entreprise portugaise qui développe des technologies pour la logistique. RouteTrack est notre premier produit, créé pour sortir les livraisons du papier, d'Excel et des appels téléphoniques. Découvrez-nous sur la page <a href=\"empresa.html\">Entreprise</a>.",
        ru: "Мы — <strong>Pathfinder Technologies</strong>, португальская компания, которая разрабатывает технологии для логистики. RouteTrack — наш первый продукт, созданный, чтобы избавить доставку от бумаги, Excel и телефонных звонков. Подробнее о нас — на странице <a href=\"empresa.html\">Компания</a>."
      },
      sugestoes: ["tecnologia", "morada"]
    },
    {
      id: "demo", prioridade: 3,
      palavras: ["demonstrac", "=demo", "apresentac", "ver a app", "mostrar a app", "demonstration", "presentation", "demostracion", "демонстрац", "=демо", "показать"],
      resposta: {
        pt: "Claro! 🎬 Pede uma demonstração no <a href=\"contacto.html\">formulário de contacto</a> e mostramos-te a RouteTrack a funcionar, com o painel do gestor e a app do entregador.",
        en: "Of course! 🎬 Request a demo through the <a href=\"contacto.html\">contact form</a> and we'll show you RouteTrack in action, with the manager dashboard and the driver app.",
        es: "¡Claro! 🎬 Pide una demostración en el <a href=\"contacto.html\">formulario de contacto</a> y te enseñamos RouteTrack funcionando, con el panel del gestor y la app del repartidor.",
        fr: "Bien sûr ! 🎬 Demandez une démo via le <a href=\"contacto.html\">formulaire de contact</a> et nous vous montrerons RouteTrack en action, avec le tableau de bord du responsable et l'application du livreur.",
        ru: "Конечно! 🎬 Запросите демонстрацию через <a href=\"contacto.html\">форму обратной связи</a>, и мы покажем RouteTrack в работе — с панелью менеджера и приложением курьера."
      },
      sugestoes: ["teste", "precos"]
    },
    {
      id: "tecnologia", prioridade: 3,
      palavras: ["tecnologia", "react", "flutter", "firebase", "linguagem", "feito com", "feita com", "programad", "technology", "tech stack", "built with", "technologie", "технолог", "стек", "на чем написан"],
      resposta: {
        pt: "💻 A app do entregador é feita em <strong>Flutter</strong> (Android e iOS com o mesmo código), o painel do gestor em <strong>React</strong>, e os dados ficam no <strong>Firebase</strong>, que sincroniza tudo em tempo real.",
        en: "💻 The driver app is built with <strong>Flutter</strong> (Android and iOS from the same code), the manager dashboard with <strong>React</strong>, and the data lives in <strong>Firebase</strong>, which syncs everything in real time.",
        es: "💻 La app del repartidor está hecha con <strong>Flutter</strong> (Android e iOS con el mismo código), el panel del gestor con <strong>React</strong>, y los datos están en <strong>Firebase</strong>, que lo sincroniza todo en tiempo real.",
        fr: "💻 L'application du livreur est développée avec <strong>Flutter</strong> (Android et iOS avec le même code), le tableau de bord avec <strong>React</strong>, et les données sont dans <strong>Firebase</strong>, qui synchronise tout en temps réel.",
        ru: "💻 Приложение курьера написано на <strong>Flutter</strong> (Android и iOS из одного кода), панель менеджера — на <strong>React</strong>, а данные хранятся в <strong>Firebase</strong>, который синхронизирует всё в реальном времени."
      },
      sugestoes: ["tempo_real", "app"]
    },
    {
      id: "gestores", prioridade: 3,
      palavras: ["varios gestores", "mais de um gestor", "dois gestores", "administradores", "varios utilizadores", "multiple managers", "several managers", "more than one manager", "admins", "varios gestores", "varios usuarios", "plusieurs responsables", "plusieurs utilisateurs", "несколько менеджеров", "несколько пользователей"],
      resposta: {
        pt: "👥 No <strong>Grátis</strong> e no <strong>Pro</strong> há 1 gestor por conta. Para ter <strong>vários gestores</strong> na mesma conta, o plano certo é o <strong>Empresa</strong> (239 €/mês ou 2.930 €/ano).",
        en: "👥 <strong>Free</strong> and <strong>Pro</strong> include 1 manager per account. To have <strong>several managers</strong> on the same account, the right plan is <strong>Business</strong> (€239/month or €2,930/year).",
        es: "👥 En <strong>Gratis</strong> y <strong>Pro</strong> hay 1 gestor por cuenta. Para tener <strong>varios gestores</strong> en la misma cuenta, el plan adecuado es <strong>Empresa</strong> (239 €/mes o 2.930 €/año).",
        fr: "👥 Les formules <strong>Gratuit</strong> et <strong>Pro</strong> comprennent 1 responsable par compte. Pour avoir <strong>plusieurs responsables</strong> sur le même compte, la bonne formule est <strong>Entreprise</strong> (239 €/mois ou 2 930 €/an).",
        ru: "👥 В тарифах <strong>Бесплатный</strong> и <strong>Pro</strong> — 1 менеджер на аккаунт. Чтобы в одном аккаунте было <strong>несколько менеджеров</strong>, подойдёт тариф <strong>Бизнес</strong> (239 € в месяц или 2 930 € в год)."
      },
      sugestoes: ["empresa_plano", "personalizado"]
    },
    {
      id: "limites", prioridade: 3,
      palavras: ["limite", "quantas entregas", "maximo de", "quantos entregadores posso", "quantas paragens", "=limit", "limits", "how many deliveries", "maximum", "cuantas entregas", "combien de livraisons", "лимит", "сколько доставок", "ограничен"],
      resposta: {
        pt: "📦 Limites por plano: <strong>Grátis</strong> — até 2 entregadores e 50 entregas por mês; <strong>Pro</strong> — até 10 entregadores e entregas ilimitadas; <strong>Empresa</strong> — entregadores e entregas ilimitados. Diz-me quantos entregadores tens e eu sugiro o plano.",
        en: "📦 Limits per plan: <strong>Free</strong> — up to 2 drivers and 50 deliveries per month; <strong>Pro</strong> — up to 10 drivers and unlimited deliveries; <strong>Business</strong> — unlimited drivers and deliveries. Tell me how many drivers you have and I'll suggest a plan.",
        es: "📦 Límites por plan: <strong>Gratis</strong> — hasta 2 repartidores y 50 entregas al mes; <strong>Pro</strong> — hasta 10 repartidores y entregas ilimitadas; <strong>Empresa</strong> — repartidores y entregas ilimitados. Dime cuántos repartidores tienes y te sugiero un plan.",
        fr: "📦 Limites par formule : <strong>Gratuit</strong> — jusqu'à 2 livreurs et 50 livraisons par mois ; <strong>Pro</strong> — jusqu'à 10 livreurs et livraisons illimitées ; <strong>Entreprise</strong> — livreurs et livraisons illimités. Dites-moi combien de livreurs vous avez et je vous suggère une formule.",
        ru: "📦 Лимиты тарифов: <strong>Бесплатный</strong> — до 2 курьеров и 50 доставок в месяц; <strong>Pro</strong> — до 10 курьеров и безлимитные доставки; <strong>Бизнес</strong> — без ограничений по курьерам и доставкам. Напишите, сколько у вас курьеров, и я подскажу тариф."
      },
      sugestoes: ["recomendar", "personalizado"]
    },
    {
      id: "setores", prioridade: 4,
      palavras: ["restaurante", "farmacia", "=loja", "supermercado", "florista", "padaria", "que tipo de empresa", "setor", "sector", "industry", "restaurant", "pharmacy", "=shop", "=store", "bakery", "tienda", "panaderia", "magasin", "pharmacie", "boulangerie", "ресторан", "аптек", "магазин", "отрасл", "пекарн"],
      resposta: {
        pt: "🍕💊🛒 A RouteTrack serve para <strong>qualquer empresa que faça entregas</strong>: restaurantes, farmácias, lojas, supermercados, floristas, distribuidores… Se tens entregadores e moradas para visitar, funciona para ti.",
        en: "🍕💊🛒 RouteTrack works for <strong>any business that makes deliveries</strong>: restaurants, pharmacies, shops, supermarkets, florists, distributors… If you have drivers and addresses to visit, it works for you.",
        es: "🍕💊🛒 RouteTrack sirve para <strong>cualquier empresa que haga entregas</strong>: restaurantes, farmacias, tiendas, supermercados, floristerías, distribuidores… Si tienes repartidores y direcciones que visitar, te sirve.",
        fr: "🍕💊🛒 RouteTrack convient à <strong>toute entreprise qui livre</strong> : restaurants, pharmacies, magasins, supermarchés, fleuristes, distributeurs… Si vous avez des livreurs et des adresses à visiter, c'est pour vous.",
        ru: "🍕💊🛒 RouteTrack подходит <strong>любой компании, которая доставляет</strong>: ресторанам, аптекам, магазинам, супермаркетам, цветочным салонам, дистрибьюторам… Если у вас есть курьеры и адреса для доставки — это для вас."
      },
      sugestoes: ["recomendar", "demo"]
    },
    {
      id: "facil", prioridade: 3,
      palavras: ["facil", "dificil", "complicado", "formacao", "aprender", "treino", "=easy", "difficult", "complicated", "training", "learn", "formacion", "aprender", "facile", "difficile", "formation", "apprendre", "легко", "сложно", "обучен"],
      resposta: {
        pt: "🙂 É fácil de usar: a RouteTrack foi pensada para qualquer pessoa conseguir usar <strong>sem formação</strong>. No plano Empresa ainda ajudamos na configuração inicial.",
        en: "🙂 It's easy to use: RouteTrack was designed so anyone can use it <strong>without training</strong>. On the Business plan we also help with the initial setup.",
        es: "🙂 Es fácil de usar: RouteTrack se pensó para que cualquier persona pueda usarlo <strong>sin formación</strong>. En el plan Empresa además ayudamos con la configuración inicial.",
        fr: "🙂 C'est facile à utiliser : RouteTrack a été pensé pour que tout le monde puisse s'en servir <strong>sans formation</strong>. Avec la formule Entreprise, nous aidons aussi à la configuration initiale.",
        ru: "🙂 Пользоваться просто: RouteTrack сделан так, чтобы им мог пользоваться любой человек <strong>без обучения</strong>. В тарифе Бизнес мы ещё и помогаем с начальной настройкой."
      },
      sugestoes: ["demo", "como"]
    },
    {
      id: "integracoes", prioridade: 3,
      palavras: ["=api", "integra", "shopify", "woocommerce", "loja online", "=erp", "excel", "importar", "exportar", "integration", "import", "export", "integracion", "importer", "exporter", "интеграц", "импорт", "экспорт"],
      resposta: {
        pt: "🔌 De momento a RouteTrack não tem ligações diretas a lojas online nem a ERP — os clientes e encomendas registam-se no painel web. Se precisas de uma integração específica, <a href=\"contacto.html\">fala connosco</a>: no plano Empresa podemos estudar a tua situação.",
        en: "🔌 At the moment RouteTrack has no direct connections to online shops or ERPs — customers and orders are added on the web dashboard. If you need a specific integration, <a href=\"contacto.html\">talk to us</a>: on the Business plan we can look into your case.",
        es: "🔌 De momento RouteTrack no tiene conexiones directas con tiendas online ni ERP: los clientes y pedidos se registran en el panel web. Si necesitas una integración concreta, <a href=\"contacto.html\">habla con nosotros</a>: en el plan Empresa podemos estudiar tu caso.",
        fr: "🔌 Pour l'instant, RouteTrack n'a pas de connexion directe avec les boutiques en ligne ni les ERP : les clients et commandes s'enregistrent sur le tableau de bord web. S'il vous faut une intégration précise, <a href=\"contacto.html\">contactez-nous</a> : avec la formule Entreprise, nous pouvons étudier votre cas.",
        ru: "🔌 Пока у RouteTrack нет прямой интеграции с интернет-магазинами и ERP — клиенты и заказы добавляются в веб-панели. Если вам нужна конкретная интеграция, <a href=\"contacto.html\">напишите нам</a>: на тарифе Бизнес мы можем рассмотреть ваш случай."
      },
      sugestoes: ["personalizado", "contacto"]
    },
    {
      id: "paises", prioridade: 3,
      palavras: ["outros paises", "fora de portugal", "espanha", "estrangeiro", "internacional", "other countries", "outside portugal", "abroad", "international", "otros paises", "fuera de portugal", "autres pays", "hors du portugal", "a l'etranger", "другие страны", "за границ", "международ"],
      resposta: {
        pt: "🌍 A RouteTrack nasceu para empresas em <strong>Portugal</strong>, mas a app e o Google Maps funcionam noutros países. Se a tua empresa está fora de Portugal, <a href=\"contacto.html\">fala connosco</a> para vermos o teu caso.",
        en: "🌍 RouteTrack was created for businesses in <strong>Portugal</strong>, but the app and Google Maps work in other countries too. If your company is outside Portugal, <a href=\"contacto.html\">get in touch</a> so we can look at your case.",
        es: "🌍 RouteTrack nació para empresas en <strong>Portugal</strong>, pero la app y Google Maps funcionan en otros países. Si tu empresa está fuera de Portugal, <a href=\"contacto.html\">habla con nosotros</a> para estudiar tu caso.",
        fr: "🌍 RouteTrack a été créé pour les entreprises au <strong>Portugal</strong>, mais l'application et Google Maps fonctionnent aussi dans d'autres pays. Si votre entreprise est hors du Portugal, <a href=\"contacto.html\">contactez-nous</a> pour étudier votre cas.",
        ru: "🌍 RouteTrack создавался для компаний в <strong>Португалии</strong>, но приложение и Google Maps работают и в других странах. Если ваша компания находится за пределами Португалии, <a href=\"contacto.html\">напишите нам</a>, и мы рассмотрим ваш случай."
      },
      sugestoes: ["contacto", "idiomas"]
    },

    /* ---------- Mais perguntas (acrescentadas depois) ---------- */
    {
      id: "criar_conta", prioridade: 4,
      palavras: ["criar conta", "criar uma conta", "crio uma conta", "crio conta", "conta nova", "uma conta", "=crio", "nova conta", "fazer uma conta", "fazer conta", "registar-me", "create account", "make an account", "creo una cuenta", "nueva cuenta", "nouveau compte", "abrir conta", "abrir uma conta", "registar", "inscrever", "inscricao", "como comeco", "como comecar", "comecar a usar", "sign up", "signup", "create an account", "=register", "get started", "crear cuenta", "crear una cuenta", "registrarse", "creer un compte", "s'inscrire", "=inscription", "создать аккаунт", "зарегистр", "регистрац"],
      resposta: {
        pt: "Para começar, carrega em <strong>Testar grátis</strong> no topo da página ou vai a <a href=\"contacto.html\">Entrar em contacto</a>: deixas os teus dados e a nossa equipa ajuda-te a criar a conta da tua empresa. Depois, o gestor entra no painel web e adiciona os entregadores. 🚀",
        en: "To get started, click <strong>Try for free</strong> at the top of the page or go to <a href=\"contacto.html\">Contact us</a>: leave your details and our team will help you create your company account. Then the manager logs in to the web dashboard and adds the drivers. 🚀",
        es: "Para empezar, pulsa <strong>Prueba gratis</strong> arriba en la página o ve a <a href=\"contacto.html\">Contáctanos</a>: dejas tus datos y nuestro equipo te ayuda a crear la cuenta de tu empresa. Después, el gestor entra en el panel web y añade a los repartidores. 🚀",
        fr: "Pour commencer, cliquez sur <strong>Essai gratuit</strong> en haut de la page ou allez dans <a href=\"contacto.html\">Nous contacter</a> : laissez vos coordonnées et notre équipe vous aide à créer le compte de votre entreprise. Ensuite, le responsable se connecte au tableau de bord web et ajoute les livreurs. 🚀",
        ru: "Чтобы начать, нажмите <strong>Попробовать</strong> вверху страницы или перейдите в раздел <a href=\"contacto.html\">Связаться</a>: оставьте свои данные, и наша команда поможет создать аккаунт вашей компании. Затем менеджер входит в веб-панель и добавляет курьеров. 🚀"
      },
      sugestoes: ["teste", "adicionar_entregador", "configurar"]
    },
    {
      id: "password", prioridade: 5,
      palavras: ["palavra-passe", "palavra passe", "password", "=senha", "esqueci", "nao consigo entrar", "como entro", "entrar na conta", "entrar na app", "log in", "how do i log in", "como entro en", "me connecter", "как войти", "recuperar a conta", "recuperar conta", "=login", "iniciar sessao", "forgot", "can't log in", "cant log in", "contrasena", "olvide", "no puedo entrar", "mot de passe", "oublie", "me connecter", "пароль", "забыл", "не могу войти"],
      resposta: {
        pt: "🔑 No ecrã de entrada do painel web ou da app, carrega em <strong>Esqueci-me da palavra-passe</strong> e recebes um email para criar uma nova. As palavras-passe são guardadas encriptadas e <strong>nunca as pedimos</strong> por email nem neste chat. Se o email não chegar, <a href=\"contacto.html\">fala connosco</a>.",
        en: "🔑 On the login screen of the web dashboard or the app, tap <strong>Forgot password</strong> and you'll get an email to create a new one. Passwords are stored encrypted and <strong>we never ask for them</strong> by email or in this chat. If the email doesn't arrive, <a href=\"contacto.html\">contact us</a>.",
        es: "🔑 En la pantalla de acceso del panel web o de la app, pulsa <strong>He olvidado la contraseña</strong> y recibirás un email para crear una nueva. Las contraseñas se guardan cifradas y <strong>nunca las pedimos</strong> por email ni en este chat. Si no llega el email, <a href=\"contacto.html\">habla con nosotros</a>.",
        fr: "🔑 Sur l'écran de connexion du tableau de bord ou de l'application, appuyez sur <strong>Mot de passe oublié</strong> et vous recevrez un e-mail pour en créer un nouveau. Les mots de passe sont stockés chiffrés et <strong>nous ne les demandons jamais</strong> par e-mail ni dans ce chat. Si l'e-mail n'arrive pas, <a href=\"contacto.html\">contactez-nous</a>.",
        ru: "🔑 На экране входа в веб-панель или приложение нажмите <strong>Забыли пароль?</strong> — придёт письмо для создания нового. Пароли хранятся в зашифрованном виде, и <strong>мы никогда не просим их</strong> по email или в этом чате. Если письмо не пришло, <a href=\"contacto.html\">напишите нам</a>."
      },
      sugestoes: ["contacto", "dados"]
    },
    {
      id: "adicionar_entregador", prioridade: 5,
      palavras: ["adicionar entregador", "adicionar entregadores", "=adiciono", "=adicionar", "=acrescento", "entregador novo", "mais entregadores", "=add", "=anado", "=ajoute", "=добавить", "adicionar um entregador", "novo entregador", "convidar", "acrescentar entregador", "conta do entregador", "contas dos entregadores", "add driver", "add a driver", "add drivers", "=invite", "new driver", "anadir repartidor", "anadir un repartidor", "invitar", "nuevo repartidor", "ajouter un livreur", "ajouter des livreurs", "inviter", "nouveau livreur", "добавить курьера", "пригласить", "новый курьер"],
      resposta: {
        pt: "👤 O gestor adiciona cada entregador no painel web (nome e email ou telemóvel). O entregador recebe um convite, instala a app e entra com a sua própria conta, onde só vê as rotas que lhe foram atribuídas. O número de entregadores depende do plano: até 2 no Grátis, até 10 no Pro e ilimitados no Empresa.",
        en: "👤 The manager adds each driver on the web dashboard (name and email or phone). The driver gets an invitation, installs the app and logs in with their own account, where they only see the routes assigned to them. The number of drivers depends on the plan: up to 2 on Free, up to 10 on Pro and unlimited on Business.",
        es: "👤 El gestor añade a cada repartidor en el panel web (nombre y email o móvil). El repartidor recibe una invitación, instala la app y entra con su propia cuenta, donde solo ve las rutas que se le asignan. El número de repartidores depende del plan: hasta 2 en Gratis, hasta 10 en Pro e ilimitados en Empresa.",
        fr: "👤 Le responsable ajoute chaque livreur sur le tableau de bord web (nom et e-mail ou téléphone). Le livreur reçoit une invitation, installe l'application et se connecte avec son propre compte, où il ne voit que les tournées qui lui sont attribuées. Le nombre de livreurs dépend de la formule : jusqu'à 2 en Gratuit, jusqu'à 10 en Pro et illimité en Entreprise.",
        ru: "👤 Менеджер добавляет каждого курьера в веб-панели (имя и email или телефон). Курьер получает приглашение, устанавливает приложение и входит в свой аккаунт, где видит только назначенные ему маршруты. Число курьеров зависит от тарифа: до 2 в Бесплатном, до 10 в Pro и без ограничений в Бизнес."
      },
      sugestoes: ["limites", "app", "recomendar"]
    },
    {
      id: "falhada", prioridade: 4,
      palavras: ["falhada", "falhou", "nao estava", "ninguem em casa", "cliente ausente", "morada errada", "nao consegui entregar", "reagendar", "failed delivery", "not home", "nobody home", "nobody was home", "wrong address", "reschedule", "fallida", "no estaba", "nadie en casa", "direccion incorrecta", "reprogramar", "echouee", "=absent", "personne a la maison", "mauvaise adresse", "reprogrammer", "не дома", "неверный адрес", "не удалось доставить", "перенести доставку"],
      resposta: {
        pt: "📭 Se não for possível entregar (cliente ausente, morada errada…), o entregador marca a entrega como <strong>falhada</strong> e pode escrever o motivo. O gestor vê logo no painel e pode pôr a encomenda noutra rota, por exemplo no dia seguinte. As entregas falhadas contam para a taxa de sucesso nos relatórios.",
        en: "📭 If a delivery isn't possible (customer not home, wrong address…), the driver marks it as <strong>failed</strong> and can write the reason. The manager sees it right away on the dashboard and can put the order on another route, for example the next day. Failed deliveries count towards the success rate in the reports.",
        es: "📭 Si no se puede entregar (cliente ausente, dirección incorrecta…), el repartidor marca la entrega como <strong>fallida</strong> y puede escribir el motivo. El gestor lo ve enseguida en el panel y puede poner el pedido en otra ruta, por ejemplo al día siguiente. Las entregas fallidas cuentan para la tasa de éxito en los informes.",
        fr: "📭 Si la livraison est impossible (client absent, mauvaise adresse…), le livreur la marque comme <strong>échouée</strong> et peut indiquer le motif. Le responsable le voit tout de suite sur le tableau de bord et peut mettre la commande dans une autre tournée, par exemple le lendemain. Les livraisons échouées comptent dans le taux de réussite des rapports.",
        ru: "📭 Если доставить не получилось (клиента нет дома, неверный адрес…), курьер отмечает доставку как <strong>сорванную</strong> и может указать причину. Менеджер сразу видит это в панели и может добавить заказ в другой маршрут, например на следующий день. Сорванные доставки учитываются в доле успешных доставок в отчётах."
      },
      sugestoes: ["alterar_rota", "relatorios"]
    },
    {
      id: "comprovativo", prioridade: 4,
      palavras: ["comprovativo", "comprova", "prova de entrega", "=foto", "fotografia", "assinatura", "proof of delivery", "=proof", "=photo", "signature", "comprobante", "prueba de entrega", "=firma", "preuve de livraison", "=preuve", "подтверждение доставки", "=фото", "подпись"],
      resposta: {
        pt: "✅ Cada entrega fica registada com o <strong>estado</strong> (entregue ou falhada), a <strong>data e hora</strong> e o entregador que a fez, e esse histórico fica guardado no painel, por isso serve de comprovativo. De momento não há foto nem assinatura do cliente na app; se isso for importante para ti, <a href=\"contacto.html\">diz-nos</a>.",
        en: "✅ Every delivery is recorded with its <strong>status</strong> (delivered or failed), the <strong>date and time</strong> and the driver who made it, and this history is kept on the dashboard, so it works as proof. At the moment the app has no customer photo or signature; if that matters to you, <a href=\"contacto.html\">let us know</a>.",
        es: "✅ Cada entrega queda registrada con el <strong>estado</strong> (entregada o fallida), la <strong>fecha y hora</strong> y el repartidor que la hizo, y ese historial queda en el panel, así que sirve de comprobante. De momento la app no tiene foto ni firma del cliente; si es importante para ti, <a href=\"contacto.html\">dínoslo</a>.",
        fr: "✅ Chaque livraison est enregistrée avec son <strong>état</strong> (livrée ou échouée), la <strong>date et l'heure</strong> et le livreur qui l'a faite, et cet historique reste sur le tableau de bord : il sert donc de preuve. Pour l'instant, l'application ne propose ni photo ni signature du client ; si c'est important pour vous, <a href=\"contacto.html\">dites-le-nous</a>.",
        ru: "✅ Каждая доставка сохраняется со <strong>статусом</strong> (доставлено или сорвано), <strong>датой и временем</strong> и именем курьера, а история хранится в панели — она и служит подтверждением. Пока в приложении нет фото и подписи клиента; если это для вас важно, <a href=\"contacto.html\">сообщите нам</a>."
      },
      sugestoes: ["clientes", "relatorios"]
    },
    {
      id: "avisar_cliente", prioridade: 4,
      palavras: ["avisar o cliente", "avisar os clientes", "notificar o cliente", "=sms", "mensagem ao cliente", "cliente final", "o cliente consegue ver", "link de seguimento", "notify the customer", "notify customers", "customer notification", "text message", "avisar al cliente", "notificar al cliente", "prevenir le client", "notifier le client", "уведомить клиента", "=смс"],
      resposta: {
        pt: "📲 De momento a RouteTrack <strong>não envia SMS nem emails automáticos</strong> ao cliente final: quem acompanha as entregas em tempo real é o gestor, no painel. Como os contactos dos clientes ficam guardados, é fácil ligar-lhes se for preciso. Se precisas de avisos automáticos, <a href=\"contacto.html\">fala connosco</a>.",
        en: "📲 At the moment RouteTrack <strong>doesn't send automatic texts or emails</strong> to end customers: the manager follows deliveries in real time on the dashboard. Since customer contacts are saved, it's easy to call them if needed. If you need automatic notifications, <a href=\"contacto.html\">talk to us</a>.",
        es: "📲 De momento RouteTrack <strong>no envía SMS ni emails automáticos</strong> al cliente final: quien sigue las entregas en tiempo real es el gestor, en el panel. Como los contactos de los clientes quedan guardados, es fácil llamarles si hace falta. Si necesitas avisos automáticos, <a href=\"contacto.html\">habla con nosotros</a>.",
        fr: "📲 Pour l'instant, RouteTrack <strong>n'envoie pas de SMS ni d'e-mails automatiques</strong> aux clients finaux : c'est le responsable qui suit les livraisons en temps réel sur le tableau de bord. Comme les contacts des clients sont enregistrés, il est facile de les appeler si besoin. S'il vous faut des notifications automatiques, <a href=\"contacto.html\">contactez-nous</a>.",
        ru: "📲 Пока RouteTrack <strong>не отправляет автоматические SMS и письма</strong> конечным клиентам: за доставками в реальном времени следит менеджер в панели. Контакты клиентов сохранены, поэтому им легко позвонить при необходимости. Если нужны автоматические уведомления, <a href=\"contacto.html\">напишите нам</a>."
      },
      sugestoes: ["tempo_real", "integracoes"]
    },
    {
      id: "alterar_rota", prioridade: 5,
      palavras: ["alterar rota", "alterar a rota", "uma paragem", "mais uma paragem", "add another stop", "una parada", "un arret", "mudar a rota", "mudar rota", "editar rota", "editar a rota", "acrescentar paragem", "adicionar paragem", "acrescentar uma paragem", "tirar paragem", "entrega urgente", "a meio do dia", "change the route", "edit route", "edit the route", "add a stop", "urgent delivery", "cambiar la ruta", "anadir parada", "anadir una parada", "modifier la tournee", "ajouter un arret", "livraison urgente", "изменить маршрут", "добавить остановку", "срочная доставка"],
      resposta: {
        pt: "✏️ Sim! O gestor pode <strong>editar uma rota a qualquer momento</strong> no painel, mesmo a meio do dia: acrescentar uma entrega urgente, tirar uma paragem ou mudar a ordem. O entregador vê a mudança logo na app, em tempo real.",
        en: "✏️ Yes! The manager can <strong>edit a route at any time</strong> on the dashboard, even in the middle of the day: add an urgent delivery, remove a stop or change the order. The driver sees the change in the app right away, in real time.",
        es: "✏️ ¡Sí! El gestor puede <strong>editar una ruta en cualquier momento</strong> en el panel, incluso a mitad del día: añadir una entrega urgente, quitar una parada o cambiar el orden. El repartidor ve el cambio en la app al momento, en tiempo real.",
        fr: "✏️ Oui ! Le responsable peut <strong>modifier une tournée à tout moment</strong> sur le tableau de bord, même en pleine journée : ajouter une livraison urgente, retirer un arrêt ou changer l'ordre. Le livreur voit le changement tout de suite dans l'application, en temps réel.",
        ru: "✏️ Да! Менеджер может <strong>изменить маршрут в любой момент</strong> в панели, даже в середине дня: добавить срочную доставку, убрать остановку или поменять порядок. Курьер сразу видит изменения в приложении в реальном времени."
      },
      sugestoes: ["rotas", "tempo_real"]
    },
    {
      id: "veiculos", prioridade: 3,
      palavras: ["=mota", "=moto", "=motas", "bicicleta", "=a pe", "camiao", "veiculo", "viatura", "=carro", "scooter", "=bike", "bicycle", "=truck", "vehicle", "=van", "on foot", "motocicleta", "=coche", "=camion", "vehiculo", "=velo", "voiture", "camionnette", "a pied", "машин", "велосипед", "грузовик", "мотоцикл", "пешком"],
      resposta: {
        pt: "🚗🛵🚲 A RouteTrack funciona com <strong>qualquer veículo</strong>: carro, carrinha, mota, bicicleta ou até a pé. A ordem das paragens é calculada pelo caminho mais curto e a navegação é feita no Google Maps, onde o entregador escolhe o meio de transporte.",
        en: "🚗🛵🚲 RouteTrack works with <strong>any vehicle</strong>: car, van, motorbike, bicycle or even on foot. The order of the stops is worked out by the shortest path and navigation happens in Google Maps, where the driver picks the means of transport.",
        es: "🚗🛵🚲 RouteTrack funciona con <strong>cualquier vehículo</strong>: coche, furgoneta, moto, bicicleta o incluso a pie. El orden de las paradas se calcula por el camino más corto y la navegación se hace en Google Maps, donde el repartidor elige el medio de transporte.",
        fr: "🚗🛵🚲 RouteTrack fonctionne avec <strong>n'importe quel véhicule</strong> : voiture, camionnette, moto, vélo ou même à pied. L'ordre des arrêts est calculé selon le chemin le plus court et la navigation se fait dans Google Maps, où le livreur choisit son moyen de transport.",
        ru: "🚗🛵🚲 RouteTrack работает с <strong>любым транспортом</strong>: автомобиль, фургон, мотоцикл, велосипед или даже пешком. Порядок остановок рассчитывается по кратчайшему пути, а навигация идёт в Google Maps, где курьер выбирает способ передвижения."
      },
      sugestoes: ["rotas", "maps"]
    },
    {
      id: "bateria", prioridade: 4,
      palavras: ["bateria", "gasta dados", "consome dados", "dados moveis", "gasta muita", "battery", "mobile data", "data usage", "datos moviles", "batterie", "donnees mobiles", "батаре", "заряд", "трафик"],
      resposta: {
        pt: "🔋 A app só usa o GPS <strong>enquanto há uma rota ativa</strong>, por isso fora do trabalho não gasta bateria com a localização. Também usa poucos dados móveis (só envia textos e posições, nada de vídeo). Para dias longos, recomendamos um carregador no veículo.",
        en: "🔋 The app only uses GPS <strong>while a route is active</strong>, so outside work it doesn't drain the battery with location. It also uses little mobile data (it only sends text and positions, no video). For long days, we recommend a charger in the vehicle.",
        es: "🔋 La app solo usa el GPS <strong>mientras hay una ruta activa</strong>, así que fuera del trabajo no gasta batería con la ubicación. También usa pocos datos móviles (solo envía textos y posiciones, nada de vídeo). Para días largos, recomendamos un cargador en el vehículo.",
        fr: "🔋 L'application n'utilise le GPS <strong>que pendant une tournée active</strong> : en dehors du travail, la localisation ne vide donc pas la batterie. Elle consomme aussi peu de données mobiles (seulement du texte et des positions, pas de vidéo). Pour les longues journées, nous conseillons un chargeur dans le véhicule.",
        ru: "🔋 Приложение использует GPS <strong>только во время активного маршрута</strong>, поэтому вне работы геолокация не расходует батарею. Мобильного трафика тоже уходит мало (только текст и координаты, без видео). Для долгих смен советуем зарядку в машине."
      },
      sugestoes: ["gps", "offline"]
    },
    {
      id: "conduzir", prioridade: 4,
      palavras: ["a conduzir", "enquanto conduz", "conducao", "seguranca rodoviaria", "while driving", "when driving", "conduciendo", "al volante", "en conduisant", "au volant", "за рулем", "вождени"],
      resposta: {
        pt: "🚦 A segurança vem primeiro: a app foi pensada para precisar de <strong>poucos toques</strong>. Recomendamos usar um suporte para o telemóvel e só marcar as entregas com o veículo parado. Isto também está nos <a href=\"termos.html\">Termos de Uso</a>.",
        en: "🚦 Safety comes first: the app is designed to need <strong>very few taps</strong>. We recommend using a phone holder and only marking deliveries when the vehicle is stopped. This is also in the <a href=\"termos.html\">Terms of Use</a>.",
        es: "🚦 La seguridad es lo primero: la app está pensada para necesitar <strong>pocos toques</strong>. Recomendamos usar un soporte para el móvil y marcar las entregas solo con el vehículo parado. Esto también está en los <a href=\"termos.html\">Términos de uso</a>.",
        fr: "🚦 La sécurité d'abord : l'application est pensée pour nécessiter <strong>très peu de gestes</strong>. Nous conseillons d'utiliser un support de téléphone et de ne marquer les livraisons qu'à l'arrêt. C'est aussi indiqué dans les <a href=\"termos.html\">Conditions d'utilisation</a>.",
        ru: "🚦 Безопасность прежде всего: приложение рассчитано на <strong>минимум касаний</strong>. Советуем использовать держатель для телефона и отмечать доставки только после остановки. Это также указано в <a href=\"termos.html\">Условиях использования</a>."
      },
      sugestoes: ["app", "maps"]
    },
    {
      id: "fatura", prioridade: 5,
      palavras: ["fatura com nif", "=nif", "numero de contribuinte", "dados de faturacao", "segunda via", "vat number", "tax id", "billing details", "=cif", "datos de facturacion", "numero de tva", "=siret", "=инн", "реквизиты"],
      resposta: {
        pt: "🧾 As faturas são emitidas em nome da tua empresa, com o <strong>NIF</strong>, e enviadas por email todos os meses (ou uma vez por ano, se pagares ao ano). Para mudar os dados de faturação ou pedir uma segunda via, usa as definições da conta ou escreve para <strong>pathfindertechnologieslda@gmail.com</strong>.",
        en: "🧾 Invoices are issued in your company's name, with its <strong>VAT number</strong>, and sent by email every month (or once a year, if you pay yearly). To change your billing details or request a copy, use the account settings or write to <strong>pathfindertechnologieslda@gmail.com</strong>.",
        es: "🧾 Las facturas se emiten a nombre de tu empresa, con su <strong>número fiscal</strong>, y se envían por email cada mes (o una vez al año, si pagas al año). Para cambiar los datos de facturación o pedir una copia, usa los ajustes de la cuenta o escribe a <strong>pathfindertechnologieslda@gmail.com</strong>.",
        fr: "🧾 Les factures sont émises au nom de votre entreprise, avec son <strong>numéro de TVA</strong>, et envoyées par e-mail chaque mois (ou une fois par an, si vous payez à l'année). Pour modifier vos données de facturation ou demander un duplicata, utilisez les paramètres du compte ou écrivez à <strong>pathfindertechnologieslda@gmail.com</strong>.",
        ru: "🧾 Счета выставляются на вашу компанию с её <strong>налоговым номером</strong> и приходят на email каждый месяц (или раз в год при годовой оплате). Чтобы изменить реквизиты или запросить копию, используйте настройки аккаунта или напишите на <strong>pathfindertechnologieslda@gmail.com</strong>."
      },
      sugestoes: ["pagamento", "iva"]
    },
    {
      id: "reembolso", prioridade: 5,
      palavras: ["reembolso", "devolver o dinheiro", "devolvem o dinheiro", "devolucao do dinheiro", "=refund", "money back", "devolucion", "rembourse", "возврат денег", "вернуть деньги"],
      resposta: {
        pt: "💶 Durante os <strong>14 dias de teste</strong> não pagas nada, por isso não há nada a devolver. Depois disso, se cancelares, o plano continua ativo até ao fim do período já pago e não há mais cobranças. Se achas que foste cobrado por engano, <a href=\"contacto.html\">fala connosco</a> e vemos o teu caso.",
        en: "💶 During the <strong>14-day trial</strong> you pay nothing, so there's nothing to refund. After that, if you cancel, the plan stays active until the end of the period already paid and there are no further charges. If you think you were charged by mistake, <a href=\"contacto.html\">talk to us</a> and we'll look into it.",
        es: "💶 Durante los <strong>14 días de prueba</strong> no pagas nada, así que no hay nada que devolver. Después, si cancelas, el plan sigue activo hasta el final del periodo ya pagado y no hay más cobros. Si crees que te hemos cobrado por error, <a href=\"contacto.html\">habla con nosotros</a> y lo revisamos.",
        fr: "💶 Pendant les <strong>14 jours d'essai</strong>, vous ne payez rien : il n'y a donc rien à rembourser. Ensuite, si vous résiliez, la formule reste active jusqu'à la fin de la période déjà payée et il n'y a plus de prélèvement. Si vous pensez avoir été facturé par erreur, <a href=\"contacto.html\">contactez-nous</a> et nous examinerons votre cas.",
        ru: "💶 В течение <strong>14 пробных дней</strong> вы ничего не платите, поэтому возвращать нечего. Если потом отменить подписку, тариф действует до конца уже оплаченного периода, и новых списаний не будет. Если считаете, что деньги списали по ошибке, <a href=\"contacto.html\">напишите нам</a>, и мы разберёмся."
      },
      sugestoes: ["cancelar", "contacto"]
    },
    {
      id: "filiais", prioridade: 4,
      palavras: ["varias lojas", "filiais", "=filial", "armazens", "varios armazens", "franchising", "franquia", "several stores", "multiple stores", "=branches", "warehouses", "multiple locations", "varias tiendas", "sucursales", "almacenes", "plusieurs magasins", "succursales", "entrepots", "несколько магазинов", "филиал", "склад"],
      resposta: {
        pt: "🏬 Se tens várias lojas ou armazéns, o plano certo é o <strong>Empresa</strong>: permite <strong>vários gestores</strong> na mesma conta, por isso cada loja pode organizar as suas rotas e entregadores. Para redes maiores fazemos uma <a href=\"contacto.html\">proposta à medida</a>.",
        en: "🏬 If you have several stores or warehouses, the right plan is <strong>Business</strong>: it allows <strong>several managers</strong> on the same account, so each store can organise its own routes and drivers. For larger networks we put together a <a href=\"contacto.html\">tailored offer</a>.",
        es: "🏬 Si tienes varias tiendas o almacenes, el plan adecuado es <strong>Empresa</strong>: permite <strong>varios gestores</strong> en la misma cuenta, así que cada tienda puede organizar sus rutas y repartidores. Para redes más grandes hacemos una <a href=\"contacto.html\">propuesta a medida</a>.",
        fr: "🏬 Si vous avez plusieurs magasins ou entrepôts, la bonne formule est <strong>Entreprise</strong> : elle permet <strong>plusieurs responsables</strong> sur le même compte, donc chaque magasin peut organiser ses tournées et ses livreurs. Pour les réseaux plus grands, nous préparons une <a href=\"contacto.html\">offre sur mesure</a>.",
        ru: "🏬 Если у вас несколько магазинов или складов, подойдёт тариф <strong>Бизнес</strong>: в одном аккаунте может быть <strong>несколько менеджеров</strong>, и каждый магазин организует свои маршруты и курьеров. Для крупных сетей мы готовим <a href=\"contacto.html\">индивидуальное предложение</a>."
      },
      sugestoes: ["empresa_plano", "personalizado", "gestores"]
    },
    {
      id: "horas_entrega", prioridade: 4,
      palavras: ["hora marcada", "janela horaria", "entregar depois", "entregar antes", "entrega prioritaria", "prioridade", "time window", "delivery window", "=priority", "franja horaria", "hora concreta", "=creneau", "prioritaire", "временное окно", "приоритет", "ко времени"],
      resposta: {
        pt: "⏰ Podes escrever uma <strong>nota</strong> em cada encomenda (por exemplo, \"só depois das 14h\" ou o código do portão) e o entregador vê-a na app. Antes de atribuir a rota, o gestor pode pôr as entregas prioritárias primeiro, mudando a ordem das paragens.",
        en: "⏰ You can add a <strong>note</strong> to each order (for example, \"only after 2pm\" or the gate code) and the driver sees it in the app. Before assigning the route, the manager can put priority deliveries first by changing the order of the stops.",
        es: "⏰ Puedes escribir una <strong>nota</strong> en cada pedido (por ejemplo, \"solo después de las 14:00\" o el código del portal) y el repartidor la ve en la app. Antes de asignar la ruta, el gestor puede poner primero las entregas prioritarias cambiando el orden de las paradas.",
        fr: "⏰ Vous pouvez ajouter une <strong>note</strong> à chaque commande (par exemple « seulement après 14h » ou le code du portail) et le livreur la voit dans l'application. Avant d'attribuer la tournée, le responsable peut placer les livraisons prioritaires en premier en changeant l'ordre des arrêts.",
        ru: "⏰ К каждому заказу можно добавить <strong>заметку</strong> (например, «только после 14:00» или код ворот), и курьер увидит её в приложении. Перед назначением маршрута менеджер может поставить срочные доставки первыми, изменив порядок остановок."
      },
      sugestoes: ["alterar_rota", "clientes"]
    },
    {
      id: "minha_encomenda", prioridade: 5,
      palavras: ["a minha encomenda", "minha encomenda", "nao recebi", "ainda nao chegou", "nao chegou", "seguir a minha encomenda", "=my order", "my parcel", "my package", "where is my", "haven't received", "havent received", "mi pedido", "mi paquete", "no he recibido", "no ha llegado", "ma commande", "mon colis", "pas recu", "мой заказ", "моя посылка", "не получил", "не пришел"],
      resposta: {
        pt: "📦 Sou o assistente da RouteTrack, a plataforma que as <strong>empresas</strong> usam para organizar as suas entregas, por isso não tenho informação sobre encomendas concretas. Para saber onde está a tua, contacta a <strong>loja ou empresa que ta enviou</strong>: se usarem a RouteTrack, conseguem ver onde está o entregador.",
        en: "📦 I'm the assistant for RouteTrack, the platform <strong>businesses</strong> use to organise their deliveries, so I don't have information about specific orders. To find out where yours is, contact the <strong>shop or company that sent it</strong>: if they use RouteTrack, they can see where the driver is.",
        es: "📦 Soy el asistente de RouteTrack, la plataforma que usan las <strong>empresas</strong> para organizar sus entregas, así que no tengo información sobre pedidos concretos. Para saber dónde está el tuyo, contacta con la <strong>tienda o empresa que te lo envió</strong>: si usan RouteTrack, pueden ver dónde está el repartidor.",
        fr: "📦 Je suis l'assistant de RouteTrack, la plateforme que les <strong>entreprises</strong> utilisent pour organiser leurs livraisons : je n'ai donc pas d'informations sur des commandes précises. Pour savoir où est la vôtre, contactez le <strong>magasin ou l'entreprise qui vous l'a envoyée</strong> : s'ils utilisent RouteTrack, ils peuvent voir où se trouve le livreur.",
        ru: "📦 Я ассистент RouteTrack — платформы, с помощью которой <strong>компании</strong> организуют свои доставки, поэтому у меня нет данных о конкретных заказах. Чтобы узнать, где ваш заказ, свяжитесь с <strong>магазином или компанией, которая его отправила</strong>: если они пользуются RouteTrack, то видят, где находится курьер."
      },
      sugestoes: ["o_que_e"]
    },
    {
      id: "emprego", prioridade: 5,
      palavras: ["emprego", "trabalhar convosco", "trabalhar para voces", "=vagas", "=vaga", "estagio", "candidatura", "curriculo", "recrutamento", "=job", "=jobs", "careers", "internship", "work for you", "work with you", "=empleo", "trabajar con vosotros", "practicas", "curriculum", "=emploi", "travailler chez", "travailler avec vous", "candidature", "работа у вас", "ваканси", "стажировк", "резюме"],
      resposta: {
        pt: "💼 Obrigado pelo interesse em trabalhar connosco! Envia o teu currículo e uma pequena apresentação para <strong>pathfindertechnologieslda@gmail.com</strong>, com o assunto <em>Candidatura</em>. Respondemos a todas as candidaturas.",
        en: "💼 Thanks for your interest in working with us! Send your CV and a short introduction to <strong>pathfindertechnologieslda@gmail.com</strong>, with the subject <em>Application</em>. We reply to every application.",
        es: "💼 ¡Gracias por tu interés en trabajar con nosotros! Envía tu currículum y una breve presentación a <strong>pathfindertechnologieslda@gmail.com</strong>, con el asunto <em>Candidatura</em>. Respondemos a todas las candidaturas.",
        fr: "💼 Merci de votre intérêt pour travailler avec nous ! Envoyez votre CV et une courte présentation à <strong>pathfindertechnologieslda@gmail.com</strong>, avec l'objet <em>Candidature</em>. Nous répondons à toutes les candidatures.",
        ru: "💼 Спасибо за интерес к работе у нас! Отправьте резюме и короткое сопроводительное письмо на <strong>pathfindertechnologieslda@gmail.com</strong> с темой <em>Отклик</em>. Мы отвечаем на все отклики."
      },
      sugestoes: ["empresa", "morada"]
    },
    {
      id: "parceria", prioridade: 4,
      palavras: ["parceria", "parceiro", "revender", "revenda", "afiliado", "partnership", "=partner", "reseller", "affiliate", "asociacion comercial", "revendedor", "partenariat", "partenaire", "revendeur", "партнер", "реселлер"],
      resposta: {
        pt: "🤝 Estamos abertos a parcerias, por exemplo com empresas de software, distribuidores ou associações do setor. Conta-nos a tua ideia no <a href=\"contacto.html\">formulário de contacto</a>, com o assunto <em>Parceria</em>.",
        en: "🤝 We're open to partnerships, for example with software companies, distributors or industry associations. Tell us your idea through the <a href=\"contacto.html\">contact form</a>, with the subject <em>Partnership</em>.",
        es: "🤝 Estamos abiertos a colaboraciones, por ejemplo con empresas de software, distribuidores o asociaciones del sector. Cuéntanos tu idea en el <a href=\"contacto.html\">formulario de contacto</a>, con el asunto <em>Colaboración</em>.",
        fr: "🤝 Nous sommes ouverts aux partenariats, par exemple avec des éditeurs de logiciels, des distributeurs ou des associations du secteur. Présentez-nous votre idée via le <a href=\"contacto.html\">formulaire de contact</a>, avec l'objet <em>Partenariat</em>.",
        ru: "🤝 Мы открыты к партнёрству — например, с разработчиками ПО, дистрибьюторами или отраслевыми ассоциациями. Расскажите о своей идее через <a href=\"contacto.html\">форму обратной связи</a> с темой <em>Партнёрство</em>."
      },
      sugestoes: ["contacto", "empresa"]
    },
    {
      id: "backups", prioridade: 4,
      palavras: ["perder os dados", "perder dados", "copia de seguranca", "backup", "telemovel avariar", "perder o telemovel", "roubarem o telemovel", "lose my data", "lost data", "phone breaks", "lose my phone", "copia de seguridad", "perder datos", "pierdo el movil", "sauvegarde", "perdre mes donnees", "perdre mon telephone", "резервн", "потерять данные", "потерял телефон"],
      resposta: {
        pt: "☁️ Os dados ficam guardados na <strong>cloud</strong> (Firebase, nos servidores da Google), não só no telemóvel. Se o telemóvel avariar ou se perder, o entregador entra com a sua conta noutro telemóvel e está tudo lá.",
        en: "☁️ Data is stored in the <strong>cloud</strong> (Firebase, on Google's servers), not just on the phone. If the phone breaks or gets lost, the driver logs in with their account on another phone and everything is there.",
        es: "☁️ Los datos se guardan en la <strong>nube</strong> (Firebase, en los servidores de Google), no solo en el móvil. Si el móvil se estropea o se pierde, el repartidor entra con su cuenta en otro móvil y está todo ahí.",
        fr: "☁️ Les données sont stockées dans le <strong>cloud</strong> (Firebase, sur les serveurs de Google), pas seulement sur le téléphone. Si le téléphone tombe en panne ou est perdu, le livreur se connecte avec son compte sur un autre téléphone et tout est là.",
        ru: "☁️ Данные хранятся в <strong>облаке</strong> (Firebase, на серверах Google), а не только в телефоне. Если телефон сломается или потеряется, курьер входит в свой аккаунт на другом телефоне — и всё на месте."
      },
      sugestoes: ["dados", "offline"]
    },
    {
      id: "configurar", prioridade: 4,
      palavras: ["quanto tempo demora", "demora a configurar", "configurar", "configuracao", "por a funcionar", "instalacao", "=setup", "set up", "how long does it take", "puesta en marcha", "cuanto tarda", "=configuration", "mise en place", "combien de temps", "настройк", "сколько времени"],
      resposta: {
        pt: "⏱️ Fica a funcionar em <strong>poucos minutos</strong>: crias a conta, adicionas os entregadores e registas os primeiros clientes e encomendas. Os entregadores só têm de instalar a app e entrar. No plano Empresa ajudamos-te na configuração inicial.",
        en: "⏱️ You're up and running in <strong>a few minutes</strong>: create the account, add the drivers and enter your first customers and orders. Drivers just need to install the app and log in. On the Business plan we help you with the initial setup.",
        es: "⏱️ Queda funcionando en <strong>pocos minutos</strong>: creas la cuenta, añades a los repartidores y registras los primeros clientes y pedidos. Los repartidores solo tienen que instalar la app y entrar. En el plan Empresa te ayudamos con la configuración inicial.",
        fr: "⏱️ C'est opérationnel en <strong>quelques minutes</strong> : vous créez le compte, ajoutez les livreurs et enregistrez vos premiers clients et commandes. Les livreurs n'ont qu'à installer l'application et se connecter. Avec la formule Entreprise, nous vous aidons à la configuration initiale.",
        ru: "⏱️ Всё начинает работать за <strong>несколько минут</strong>: создаёте аккаунт, добавляете курьеров и вносите первых клиентов и заказы. Курьерам нужно только установить приложение и войти. На тарифе Бизнес мы помогаем с начальной настройкой."
      },
      sugestoes: ["criar_conta", "facil", "adicionar_entregador"]
    },
    {
      id: "tablet", prioridade: 4,
      palavras: ["tablet", "=ipad", "tablette", "планшет"],
      resposta: {
        pt: "📱 Sim, a app do entregador também funciona em <strong>tablets</strong> Android e iPad. O painel do gestor abre no browser do tablet, mas é mais confortável num computador.",
        en: "📱 Yes, the driver app also works on Android <strong>tablets</strong> and iPad. The manager dashboard opens in the tablet's browser, but it's more comfortable on a computer.",
        es: "📱 Sí, la app del repartidor también funciona en <strong>tablets</strong> Android y iPad. El panel del gestor se abre en el navegador de la tablet, aunque es más cómodo en un ordenador.",
        fr: "📱 Oui, l'application du livreur fonctionne aussi sur les <strong>tablettes</strong> Android et l'iPad. Le tableau de bord s'ouvre dans le navigateur de la tablette, mais c'est plus confortable sur ordinateur.",
        ru: "📱 Да, приложение курьера работает и на <strong>планшетах</strong> Android и iPad. Панель менеджера открывается в браузере планшета, но на компьютере удобнее."
      },
      sugestoes: ["app", "painel"]
    },
    {
      id: "app_gratis", prioridade: 6,
      palavras: ["a app e paga", "pagar pela app", "a app custa", "os entregadores pagam", "entregador paga", "app is free", "pay for the app", "drivers pay", "la app es gratis", "pagar por la app", "l'application est gratuite", "payer l'application", "приложение бесплатн", "платить за приложение"],
      resposta: {
        pt: "🆓 Instalar a app é <strong>grátis</strong> e os entregadores não pagam nada. Quem paga é a empresa, conforme o plano escolhido (e o plano Grátis custa 0 €).",
        en: "🆓 Installing the app is <strong>free</strong> and drivers pay nothing. The company pays, depending on the plan chosen (and the Free plan costs €0).",
        es: "🆓 Instalar la app es <strong>gratis</strong> y los repartidores no pagan nada. Quien paga es la empresa, según el plan elegido (y el plan Gratis cuesta 0 €).",
        fr: "🆓 Installer l'application est <strong>gratuit</strong> et les livreurs ne paient rien. C'est l'entreprise qui paie, selon la formule choisie (et la formule Gratuit coûte 0 €).",
        ru: "🆓 Установка приложения <strong>бесплатна</strong>, курьеры ничего не платят. Платит компания — в зависимости от выбранного тарифа (а Бесплатный тариф стоит 0 €)."
      },
      sugestoes: ["precos", "gratis"]
    },
    {
      id: "pagamentos_clientes", prioridade: 4,
      palavras: ["cobranca", "pagamento na entrega", "receber o dinheiro", "receber dinheiro", "cash on delivery", "collect payment", "contra reembolso", "pago contra entrega", "paiement a la livraison", "contre remboursement", "наложенный платеж", "оплата при получении", "salario", "salarios", "pagar aos entregadores", "salary", "pay the drivers"],
      resposta: {
        pt: "💳 A RouteTrack <strong>não processa pagamentos</strong>: nem os dos teus clientes (por exemplo, à cobrança) nem os salários dos entregadores. O entregador pode escrever uma nota na entrega, como \"pago em dinheiro\", para o gestor ver no painel.",
        en: "💳 RouteTrack <strong>doesn't process payments</strong>: neither your customers' (for example, cash on delivery) nor the drivers' wages. The driver can add a note to the delivery, like \"paid in cash\", for the manager to see on the dashboard.",
        es: "💳 RouteTrack <strong>no procesa pagos</strong>: ni los de tus clientes (por ejemplo, contra reembolso) ni los salarios de los repartidores. El repartidor puede escribir una nota en la entrega, como \"pagado en efectivo\", para que el gestor la vea en el panel.",
        fr: "💳 RouteTrack <strong>ne traite pas les paiements</strong> : ni ceux de vos clients (par exemple, paiement à la livraison) ni les salaires des livreurs. Le livreur peut ajouter une note à la livraison, comme « payé en espèces », que le responsable verra sur le tableau de bord.",
        ru: "💳 RouteTrack <strong>не обрабатывает платежи</strong>: ни оплату от ваших клиентов (например, наложенным платежом), ни зарплаты курьеров. Курьер может добавить к доставке заметку, например «оплачено наличными», и менеджер увидит её в панели."
      },
      sugestoes: ["clientes", "integracoes"]
    },
    {
      id: "vantagens", prioridade: 3,
      palavras: ["poupar", "poupanca", "vantagens", "beneficios", "porque usar", "porque devo", "vale a pena", "save time", "benefits", "advantages", "why use", "worth it", "ahorrar", "ventajas", "merece la pena", "economiser", "avantages", "pourquoi utiliser", "ca vaut le coup", "экономи", "преимуществ", "зачем"],
      resposta: {
        pt: "📈 Com rotas pelo caminho mais curto e tudo num só sítio, as empresas fazem <strong>menos quilómetros</strong> (até −32%), <strong>mais entregas por dia</strong> (até +45%) e cumprem os prazos (99,2% no prazo). E acabam-se os papéis, o Excel e as chamadas para saber onde está cada entregador.",
        en: "📈 With shortest-path routes and everything in one place, businesses drive <strong>fewer kilometres</strong> (up to −32%), make <strong>more deliveries per day</strong> (up to +45%) and hit their deadlines (99.2% on time). And no more paper, Excel or phone calls to find out where each driver is.",
        es: "📈 Con rutas por el camino más corto y todo en un solo sitio, las empresas hacen <strong>menos kilómetros</strong> (hasta −32%), <strong>más entregas al día</strong> (hasta +45%) y cumplen los plazos (99,2% a tiempo). Y se acaban los papeles, el Excel y las llamadas para saber dónde está cada repartidor.",
        fr: "📈 Avec des tournées au plus court et tout au même endroit, les entreprises font <strong>moins de kilomètres</strong> (jusqu'à −32 %), <strong>plus de livraisons par jour</strong> (jusqu'à +45 %) et respectent les délais (99,2 % à l'heure). Fini le papier, Excel et les appels pour savoir où est chaque livreur.",
        ru: "📈 Благодаря маршрутам по кратчайшему пути и всему в одном месте компании проезжают <strong>меньше километров</strong> (до −32%), делают <strong>больше доставок в день</strong> (до +45%) и укладываются в сроки (99,2% вовремя). И больше никаких бумаг, Excel и звонков, чтобы узнать, где курьер."
      },
      sugestoes: ["precos", "demo", "como"]
    },
    {
      id: "diferente", prioridade: 3,
      palavras: ["diferente", "diferenca", "concorrencia", "melhor que", "comparado com", "alternativa", "different", "competitor", "compared to", "better than", "diferencia", "competencia", "mejor que", "=difference", "concurrent", "mieux que", "чем отличается", "конкурент", "лучше чем"],
      resposta: {
        pt: "⭐ A RouteTrack foi feita a pensar nas <strong>pequenas e médias empresas portuguesas</strong>: é simples de usar sem formação, junta o painel do gestor e a app do entregador num só sistema em tempo real, tem um plano <strong>Grátis</strong> para começar e apoio em português.",
        en: "⭐ RouteTrack was built with <strong>small and medium-sized Portuguese businesses</strong> in mind: it's easy to use without training, brings the manager dashboard and the driver app together in one real-time system, has a <strong>Free</strong> plan to get started and support in Portuguese.",
        es: "⭐ RouteTrack se hizo pensando en las <strong>pequeñas y medianas empresas portuguesas</strong>: es fácil de usar sin formación, une el panel del gestor y la app del repartidor en un solo sistema en tiempo real, tiene un plan <strong>Gratis</strong> para empezar y soporte en portugués.",
        fr: "⭐ RouteTrack a été conçu pour les <strong>petites et moyennes entreprises portugaises</strong> : simple à utiliser sans formation, il réunit le tableau de bord du responsable et l'application du livreur dans un seul système en temps réel, avec une formule <strong>Gratuit</strong> pour commencer et une assistance en portugais.",
        ru: "⭐ RouteTrack создан для <strong>малого и среднего бизнеса в Португалии</strong>: им легко пользоваться без обучения, панель менеджера и приложение курьера объединены в одну систему в реальном времени, есть <strong>Бесплатный</strong> тариф для старта и поддержка на португальском."
      },
      sugestoes: ["vantagens", "teste", "demo"]
    },
    {
      id: "piada", prioridade: 2,
      palavras: ["piada", "anedota", "faz-me rir", "faz me rir", "=joke", "make me laugh", "tell me something funny", "chiste", "=broma", "=blague", "fais-moi rire", "анекдот", "шутк"],
      resposta: {
        pt: "😄 Porque é que o entregador levou um mapa para a cama? Porque queria seguir a rota dos sonhos! … Com a RouteTrack, pelo menos, nunca passa duas vezes na mesma rua. 🚚",
        en: "😄 Why did the driver take a map to bed? Because he wanted to follow the route of his dreams! … With RouteTrack, at least, he never drives down the same street twice. 🚚",
        es: "😄 ¿Por qué el repartidor se llevó un mapa a la cama? ¡Porque quería seguir la ruta de sus sueños! … Con RouteTrack, al menos, nunca pasa dos veces por la misma calle. 🚚",
        fr: "😄 Pourquoi le livreur a-t-il emporté une carte au lit ? Parce qu'il voulait suivre la tournée de ses rêves ! … Avec RouteTrack, au moins, il ne passe jamais deux fois dans la même rue. 🚚",
        ru: "😄 Почему курьер взял карту в кровать? Потому что хотел проехать по маршруту своей мечты! … Зато с RouteTrack он никогда не проезжает одну улицу дважды. 🚚"
      },
      sugestoes: ["precos", "como"]
    },
    {
      id: "elogio", prioridade: 1,
      palavras: ["=gosto", "adoro", "=fixe", "espetacular", "muito bom", "=top", "porreiro", "love it", "=great", "awesome", "=cool", "=nice", "me gusta", "=genial", "increible", "j'adore", "=super", "нравится", "круто", "отлично", "=класс"],
      resposta: {
        pt: "Obrigado! 😊 A equipa vai ficar contente por saber. Posso ajudar em mais alguma coisa?",
        en: "Thank you! 😊 The team will be happy to hear that. Can I help with anything else?",
        es: "¡Gracias! 😊 Al equipo le alegrará saberlo. ¿Puedo ayudarte en algo más?",
        fr: "Merci ! 😊 L'équipe sera ravie de l'apprendre. Puis-je vous aider pour autre chose ?",
        ru: "Спасибо! 😊 Команде будет приятно это услышать. Могу ещё чем-нибудь помочь?"
      },
      sugestoes: ["precos", "demo"]
    },
    {
      id: "insulto", prioridade: 1,
      palavras: ["=burro", "estupido", "inutil", "nao serves", "nao prestas", "es mau", "stupid", "useless", "=dumb", "you suck", "=tonto", "=idiot", "idiota", "=nul", "stupide", "глуп", "бесполез", "тупой"],
      resposta: {
        pt: "Peço desculpa se não consegui ajudar. 😅 Sou um assistente simples, com respostas preparadas. Experimenta perguntar de outra forma ou <a href=\"contacto.html\">fala com uma pessoa da nossa equipa</a>.",
        en: "Sorry if I couldn't help. 😅 I'm a simple assistant with prepared answers. Try asking in a different way or <a href=\"contacto.html\">talk to a person on our team</a>.",
        es: "Perdona si no he podido ayudarte. 😅 Soy un asistente sencillo, con respuestas preparadas. Prueba a preguntar de otra forma o <a href=\"contacto.html\">habla con una persona de nuestro equipo</a>.",
        fr: "Désolé si je n'ai pas pu vous aider. 😅 Je suis un assistant simple, avec des réponses préparées. Essayez de reformuler votre question ou <a href=\"contacto.html\">parlez à une personne de notre équipe</a>.",
        ru: "Извините, если не смог помочь. 😅 Я простой ассистент с заготовленными ответами. Попробуйте спросить по-другому или <a href=\"contacto.html\">свяжитесь с сотрудником нашей команды</a>."
      },
      sugestoes: ["contacto", "precos"]
    },

    /* ---------- Mais perguntas (2.ª fornada) ---------- */
    {
      id: "transito", prioridade: 4,
      palavras: ["transito", "trafego", "portagens", "autoestrada", "engarrafamento", "=traffic", "=tolls", "highway", "motorway", "trafico", "peajes", "autopista", "atasco", "embouteillage", "=peage", "autoroute", "пробк", "платные дороги", "трасс"],
      resposta: {
        pt: "🚦 A ordem das paragens é calculada pelo caminho mais curto, e a navegação é feita no <strong>Google Maps</strong>, que tem em conta o <strong>trânsito em tempo real</strong>. No Google Maps o entregador também pode escolher evitar portagens ou autoestradas.",
        en: "🚦 The order of the stops is worked out by the shortest path, and navigation happens in <strong>Google Maps</strong>, which takes <strong>live traffic</strong> into account. In Google Maps the driver can also choose to avoid tolls or motorways.",
        es: "🚦 El orden de las paradas se calcula por el camino más corto, y la navegación se hace en <strong>Google Maps</strong>, que tiene en cuenta el <strong>tráfico en tiempo real</strong>. En Google Maps el repartidor también puede elegir evitar peajes o autopistas.",
        fr: "🚦 L'ordre des arrêts est calculé selon le chemin le plus court, et la navigation se fait dans <strong>Google Maps</strong>, qui tient compte du <strong>trafic en temps réel</strong>. Dans Google Maps, le livreur peut aussi choisir d'éviter les péages ou les autoroutes.",
        ru: "🚦 Порядок остановок рассчитывается по кратчайшему пути, а навигация идёт в <strong>Google Maps</strong>, который учитывает <strong>пробки в реальном времени</strong>. В Google Maps курьер также может выбрать объезд платных дорог и трасс."
      },
      sugestoes: ["rotas", "maps"]
    },
    {
      id: "fim_semana", prioridade: 4,
      palavras: ["fim de semana", "fins de semana", "=sabado", "=domingo", "=sabados", "=domingos", "=sundays", "=saturdays", "feriado", "24 horas", "=24h", "weekend", "=sunday", "=saturday", "=holiday", "holidays", "fin de semana", "festivo", "week-end", "=samedi", "=dimanche", "jour ferie", "выходн", "суббот", "воскресен", "праздник"],
      resposta: {
        pt: "📅 A app e o painel funcionam <strong>24 horas por dia, todos os dias</strong>, incluindo fins de semana e feriados. O nosso apoio responde de segunda a sexta, das 9h às 18h.",
        en: "📅 The app and the dashboard work <strong>24 hours a day, every day</strong>, including weekends and public holidays. Our support team replies Monday to Friday, 9am to 6pm.",
        es: "📅 La app y el panel funcionan <strong>las 24 horas, todos los días</strong>, incluidos fines de semana y festivos. Nuestro soporte responde de lunes a viernes, de 9:00 a 18:00.",
        fr: "📅 L'application et le tableau de bord fonctionnent <strong>24h/24, tous les jours</strong>, y compris le week-end et les jours fériés. Notre assistance répond du lundi au vendredi, de 9h à 18h.",
        ru: "📅 Приложение и панель работают <strong>круглосуточно и без выходных</strong>, включая праздники. Поддержка отвечает с понедельника по пятницу, с 9:00 до 18:00."
      },
      sugestoes: ["horario", "contacto"]
    },
    {
      id: "vigiar", prioridade: 5,
      palavras: ["vigiar", "vigiam", "espiar", "controlar o entregador", "sempre a ver onde", "fora do horario", "fora do trabalho", "depois do trabalho", "privacidade do entregador", "=spy", "spying", "watching me", "track me", "after work", "outside work", "vigilar", "espiar", "fuera del horario", "fuera del trabajo", "surveiller", "espionner", "en dehors du travail", "apres le travail", "следить", "шпион", "после работы", "вне работы"],
      resposta: {
        pt: "🛡️ Não. A localização do entregador <strong>só é partilhada enquanto tem uma rota ativa</strong> e com a sua autorização. Fora do trabalho, o gestor não vê onde ele está. Os dados de localização são apagados ao fim de 90 dias. Mais em <a href=\"privacidade.html#localizacao\">Privacidade</a>.",
        en: "🛡️ No. The driver's location is <strong>only shared while they have an active route</strong> and with their permission. Outside work, the manager can't see where they are. Location data is deleted after 90 days. More in <a href=\"privacidade.html#localizacao\">Privacy</a>.",
        es: "🛡️ No. La ubicación del repartidor <strong>solo se comparte mientras tiene una ruta activa</strong> y con su permiso. Fuera del trabajo, el gestor no ve dónde está. Los datos de ubicación se borran a los 90 días. Más en <a href=\"privacidade.html#localizacao\">Privacidad</a>.",
        fr: "🛡️ Non. La position du livreur <strong>n'est partagée que pendant une tournée active</strong> et avec son accord. En dehors du travail, le responsable ne voit pas où il se trouve. Les données de localisation sont supprimées au bout de 90 jours. Plus d'infos dans <a href=\"privacidade.html#localizacao\">Confidentialité</a>.",
        ru: "🛡️ Нет. Местоположение курьера <strong>передаётся только во время активного маршрута</strong> и с его разрешения. Вне работы менеджер не видит, где он находится. Данные о местоположении удаляются через 90 дней. Подробнее — в разделе <a href=\"privacidade.html#localizacao\">Конфиденциальность</a>."
      },
      sugestoes: ["gps", "dados"]
    },
    {
      id: "notificacoes", prioridade: 3,
      palavras: ["notificac", "alerta", "aviso no telemovel", "nova rota", "=push", "notification", "=alert", "alerts", "notificacion", "nueva ruta", "nouvelle tournee", "уведомлен", "оповещен", "новый маршрут"],
      resposta: {
        pt: "🔔 Quando o gestor atribui ou muda uma rota, o entregador recebe um <strong>aviso na app</strong> e vê logo as paragens. Do lado do gestor, o painel atualiza sozinho sempre que uma entrega muda de estado.",
        en: "🔔 When the manager assigns or changes a route, the driver gets a <strong>notification in the app</strong> and sees the stops right away. On the manager's side, the dashboard updates by itself whenever a delivery changes status.",
        es: "🔔 Cuando el gestor asigna o cambia una ruta, el repartidor recibe un <strong>aviso en la app</strong> y ve las paradas al momento. Por parte del gestor, el panel se actualiza solo cada vez que una entrega cambia de estado.",
        fr: "🔔 Quand le responsable attribue ou modifie une tournée, le livreur reçoit une <strong>notification dans l'application</strong> et voit les arrêts tout de suite. Côté responsable, le tableau de bord se met à jour tout seul dès qu'une livraison change d'état.",
        ru: "🔔 Когда менеджер назначает или меняет маршрут, курьер получает <strong>уведомление в приложении</strong> и сразу видит остановки. А у менеджера панель обновляется сама при каждом изменении статуса доставки."
      },
      sugestoes: ["tempo_real", "alterar_rota"]
    },
    {
      id: "acessibilidade", prioridade: 4,
      palavras: ["acessibilidade", "modo escuro", "modo claro", "tema escuro", "tema claro", "letra maior", "texto maior", "letras grandes", "dark mode", "light mode", "accessibility", "bigger text", "larger text", "modo oscuro", "accesibilidad", "letra mas grande", "mode sombre", "mode clair", "accessibilite", "texte plus grand", "темная тема", "светлая тема", "доступност", "крупный шрифт"],
      resposta: {
        pt: "♿ No topo do site há um botão para trocar entre <strong>modo escuro e modo claro</strong>. No canto de baixo, o botão de <strong>acessibilidade</strong> permite aumentar o texto, ativar o alto contraste, destacar os links, usar uma letra mais legível e parar as animações.",
        en: "♿ At the top of the site there's a button to switch between <strong>dark and light mode</strong>. In the bottom corner, the <strong>accessibility</strong> button lets you enlarge text, turn on high contrast, highlight links, use a more readable font and stop animations.",
        es: "♿ Arriba en la web hay un botón para cambiar entre <strong>modo oscuro y modo claro</strong>. En la esquina de abajo, el botón de <strong>accesibilidad</strong> permite agrandar el texto, activar el alto contraste, destacar los enlaces, usar una letra más legible y detener las animaciones.",
        fr: "♿ En haut du site, un bouton permet de passer du <strong>mode sombre au mode clair</strong>. Dans le coin inférieur, le bouton d'<strong>accessibilité</strong> permet d'agrandir le texte, d'activer le contraste élevé, de souligner les liens, d'utiliser une police plus lisible et d'arrêter les animations.",
        ru: "♿ Вверху сайта есть кнопка переключения между <strong>тёмной и светлой темой</strong>. В нижнем углу кнопка <strong>доступности</strong> позволяет увеличить текст, включить высокий контраст, выделить ссылки, выбрать более читаемый шрифт и остановить анимацию."
      },
      sugestoes: ["idiomas"]
    },
    {
      id: "descontos", prioridade: 4,
      palavras: ["desconto", "promocao", "codigo promocional", "cupao", "cupom", "estudante", "associacao", "=ong", "discount", "=promo", "coupon", "student", "non-profit", "nonprofit", "charity", "descuento", "=cupon", "estudiante", "=reduction", "code promo", "etudiant", "скидк", "промокод", "студент"],
      resposta: {
        pt: "🏷️ De momento não temos códigos promocionais. A forma de poupar é pagar <strong>ao ano</strong>: no Pro poupas 238 € face a 12 meses. Para associações, ONG ou projetos escolares, <a href=\"contacto.html\">fala connosco</a> e vemos o que é possível.",
        en: "🏷️ We don't have promo codes at the moment. The way to save is to pay <strong>yearly</strong>: on Pro you save €238 compared with 12 months. For associations, non-profits or school projects, <a href=\"contacto.html\">talk to us</a> and we'll see what's possible.",
        es: "🏷️ De momento no tenemos códigos promocionales. La forma de ahorrar es pagar <strong>al año</strong>: en Pro ahorras 238 € frente a 12 meses. Para asociaciones, ONG o proyectos escolares, <a href=\"contacto.html\">habla con nosotros</a> y vemos qué es posible.",
        fr: "🏷️ Nous n'avons pas de code promo pour l'instant. Pour économiser, payez <strong>à l'année</strong> : en Pro, vous économisez 238 € par rapport à 12 mois. Pour les associations, ONG ou projets scolaires, <a href=\"contacto.html\">contactez-nous</a> et nous verrons ce qui est possible.",
        ru: "🏷️ Промокодов сейчас нет. Сэкономить можно, оплачивая <strong>за год</strong>: в Pro экономия 238 € по сравнению с 12 месяцами. Для ассоциаций, НКО и школьных проектов <a href=\"contacto.html\">напишите нам</a> — посмотрим, что можно сделать."
      },
      sugestoes: ["anual", "gratis"]
    },
    {
      id: "agendar", prioridade: 3,
      palavras: ["agendar", "para amanha", "outro dia", "semana seguinte", "com antecedencia", "planear as rotas", "=schedule", "tomorrow", "in advance", "next week", "programar", "=manana", "con antelacion", "planifier", "=demain", "a l'avance", "заранее", "на завтра", "запланир"],
      resposta: {
        pt: "🗓️ Sim, o gestor pode preparar as rotas <strong>com antecedência</strong>, por exemplo para o dia seguinte ou para a semana toda. Cada entregador vê na app as rotas que tem para cada dia.",
        en: "🗓️ Yes, the manager can prepare routes <strong>in advance</strong>, for example for the next day or for the whole week. Each driver sees in the app the routes they have for each day.",
        es: "🗓️ Sí, el gestor puede preparar las rutas <strong>con antelación</strong>, por ejemplo para el día siguiente o para toda la semana. Cada repartidor ve en la app las rutas que tiene para cada día.",
        fr: "🗓️ Oui, le responsable peut préparer les tournées <strong>à l'avance</strong>, par exemple pour le lendemain ou pour toute la semaine. Chaque livreur voit dans l'application les tournées prévues pour chaque jour.",
        ru: "🗓️ Да, менеджер может готовить маршруты <strong>заранее</strong> — например, на завтра или на всю неделю. Каждый курьер видит в приложении свои маршруты на каждый день."
      },
      sugestoes: ["alterar_rota", "rotas"]
    },
    {
      id: "recolhas", prioridade: 4,
      palavras: ["recolha", "recolher", "levantar uma encomenda", "ir buscar", "devolucao de encomenda", "pickup", "pick up", "=collect", "recogida", "recoger", "enlevement", "ramassage", "забор груза", "забрать"],
      resposta: {
        pt: "🔄 Podes usar a RouteTrack também para <strong>recolhas</strong> (por exemplo, devoluções ou ir buscar mercadoria): registas a recolha como uma paragem da rota, com uma nota a dizer o que é para levantar, e o entregador marca-a como feita.",
        en: "🔄 You can also use RouteTrack for <strong>pickups</strong> (for example, returns or collecting goods): add the pickup as a stop on the route, with a note saying what to collect, and the driver marks it as done.",
        es: "🔄 También puedes usar RouteTrack para <strong>recogidas</strong> (por ejemplo, devoluciones o ir a buscar mercancía): registras la recogida como una parada de la ruta, con una nota que diga qué hay que recoger, y el repartidor la marca como hecha.",
        fr: "🔄 Vous pouvez aussi utiliser RouteTrack pour les <strong>enlèvements</strong> (par exemple, retours ou marchandise à récupérer) : ajoutez l'enlèvement comme un arrêt de la tournée, avec une note indiquant quoi récupérer, et le livreur le marque comme effectué.",
        ru: "🔄 RouteTrack подходит и для <strong>забора грузов</strong> (например, возвратов или товара у поставщика): добавьте забор как остановку маршрута с заметкой, что нужно забрать, и курьер отметит её выполненной."
      },
      sugestoes: ["rotas", "horas_entrega"]
    },
    {
      id: "voltar_armazem", prioridade: 4,
      palavras: ["voltar ao armazem", "regressar ao armazem", "voltar a base", "ponto de partida", "=armazem", "return to the warehouse", "back to base", "back to the depot", "starting point", "volver al almacen", "punto de partida", "retour a l'entrepot", "point de depart", "вернуться на склад", "точка старта"],
      resposta: {
        pt: "🏁 A rota começa onde o entregador está e segue pelas paragens pela ordem mais curta. Se ele tiver de <strong>voltar ao armazém</strong> no fim, o gestor acrescenta o armazém como última paragem.",
        en: "🏁 The route starts where the driver is and goes through the stops in the shortest order. If they need to <strong>return to the warehouse</strong> at the end, the manager adds the warehouse as the last stop.",
        es: "🏁 La ruta empieza donde está el repartidor y sigue las paradas en el orden más corto. Si tiene que <strong>volver al almacén</strong> al final, el gestor añade el almacén como última parada.",
        fr: "🏁 La tournée commence là où se trouve le livreur et suit les arrêts dans l'ordre le plus court. S'il doit <strong>revenir à l'entrepôt</strong> à la fin, le responsable ajoute l'entrepôt comme dernier arrêt.",
        ru: "🏁 Маршрут начинается там, где находится курьер, и проходит остановки в кратчайшем порядке. Если в конце нужно <strong>вернуться на склад</strong>, менеджер добавляет склад последней остановкой."
      },
      sugestoes: ["rotas", "alterar_rota"]
    },
    {
      id: "mesma_morada", prioridade: 4,
      palavras: ["mesma morada", "mesmo cliente", "varias encomendas para", "duas encomendas", "same address", "same customer", "several orders", "misma direccion", "mismo cliente", "varios pedidos", "meme adresse", "meme client", "plusieurs commandes", "один адрес", "тот же клиент", "несколько заказов"],
      resposta: {
        pt: "📦📦 Sem problema: podes associar <strong>várias encomendas ao mesmo cliente</strong>. Na rota ficam todas na mesma paragem, por isso o entregador só lá vai uma vez e marca cada encomenda como entregue.",
        en: "📦📦 No problem: you can link <strong>several orders to the same customer</strong>. On the route they all go in the same stop, so the driver only goes there once and marks each order as delivered.",
        es: "📦📦 Sin problema: puedes asociar <strong>varios pedidos al mismo cliente</strong>. En la ruta quedan todos en la misma parada, así que el repartidor solo va una vez y marca cada pedido como entregado.",
        fr: "📦📦 Aucun problème : vous pouvez associer <strong>plusieurs commandes au même client</strong>. Dans la tournée, elles sont toutes au même arrêt : le livreur n'y passe qu'une fois et marque chaque commande comme livrée.",
        ru: "📦📦 Без проблем: к <strong>одному клиенту можно привязать несколько заказов</strong>. В маршруте они попадают в одну остановку — курьер заезжает один раз и отмечает каждый заказ доставленным."
      },
      sugestoes: ["clientes", "rotas"]
    },
    {
      id: "danificada", prioridade: 4,
      palavras: ["danificad", "estragad", "encomenda partida", "chegou partida", "seguro da encomenda", "seguro das encomendas", "perderam a encomenda", "damaged", "=insurance", "lost package", "danado", "=roto", "endommage", "=casse", "=assurance", "поврежд", "страхов"],
      resposta: {
        pt: "📦 A RouteTrack organiza as rotas, mas <strong>não transporta nem segura as encomendas</strong>: a responsabilidade pelo que é entregue é da empresa que faz a entrega. O que ajuda é o histórico: cada entrega fica registada com estado, data, hora e entregador, e o entregador pode escrever uma nota se houver algum problema.",
        en: "📦 RouteTrack organises the routes, but <strong>doesn't carry or insure the goods</strong>: the company making the delivery is responsible for what's delivered. What helps is the history: every delivery is recorded with status, date, time and driver, and the driver can add a note if something goes wrong.",
        es: "📦 RouteTrack organiza las rutas, pero <strong>no transporta ni asegura los pedidos</strong>: la responsabilidad de lo que se entrega es de la empresa que hace la entrega. Lo que ayuda es el historial: cada entrega queda registrada con estado, fecha, hora y repartidor, y el repartidor puede escribir una nota si hay algún problema.",
        fr: "📦 RouteTrack organise les tournées, mais <strong>ne transporte ni n'assure les colis</strong> : c'est l'entreprise qui livre qui est responsable de ce qui est livré. Ce qui aide, c'est l'historique : chaque livraison est enregistrée avec l'état, la date, l'heure et le livreur, et le livreur peut ajouter une note en cas de problème.",
        ru: "📦 RouteTrack организует маршруты, но <strong>не перевозит и не страхует грузы</strong>: за доставленное отвечает компания, которая доставляет. Помогает история: каждая доставка сохраняется со статусом, датой, временем и курьером, а курьер может добавить заметку, если что-то пошло не так."
      },
      sugestoes: ["comprovativo", "falhada"]
    },
    {
      id: "app_cliente", prioridade: 5,
      palavras: ["clientes tem app", "cliente tem app", "clientes tem uma app", "clientes teem app", "app para o cliente", "app para clientes", "app para os clientes", "o cliente tem app", "app do cliente", "customer app", "app for customers", "app for my customers", "app para el cliente", "app para clientes", "application client", "application pour les clients", "приложение для клиент"],
      resposta: {
        pt: "📱 A RouteTrack tem duas partes: o <strong>painel web</strong> para o gestor e a <strong>app</strong> para o entregador. De momento não há uma app para o cliente final; quem acompanha as entregas é a tua empresa, no painel.",
        en: "📱 RouteTrack has two parts: the <strong>web dashboard</strong> for the manager and the <strong>app</strong> for the driver. At the moment there's no app for end customers; your company follows the deliveries on the dashboard.",
        es: "📱 RouteTrack tiene dos partes: el <strong>panel web</strong> para el gestor y la <strong>app</strong> para el repartidor. De momento no hay una app para el cliente final; quien sigue las entregas es tu empresa, en el panel.",
        fr: "📱 RouteTrack a deux parties : le <strong>tableau de bord web</strong> pour le responsable et l'<strong>application</strong> pour le livreur. Pour l'instant, il n'y a pas d'application pour les clients finaux ; c'est votre entreprise qui suit les livraisons sur le tableau de bord.",
        ru: "📱 У RouteTrack две части: <strong>веб-панель</strong> для менеджера и <strong>приложение</strong> для курьера. Отдельного приложения для конечных клиентов пока нет — за доставками следит ваша компания в панели."
      },
      sugestoes: ["avisar_cliente", "painel"]
    },
    {
      id: "cookies", prioridade: 4,
      palavras: ["cookies", "=cookie", "куки"],
      resposta: {
        pt: "🍪 Este site <strong>não usa cookies de publicidade nem de rastreamento</strong>. O painel web pode usar cookies essenciais, por exemplo para manter a sessão iniciada. Mais em <a href=\"privacidade.html#cookies\">Privacidade</a>.",
        en: "🍪 This website <strong>doesn't use advertising or tracking cookies</strong>. The web dashboard may use essential cookies, for example to keep you logged in. More in <a href=\"privacidade.html#cookies\">Privacy</a>.",
        es: "🍪 Esta web <strong>no usa cookies de publicidad ni de seguimiento</strong>. El panel web puede usar cookies esenciales, por ejemplo para mantener la sesión iniciada. Más en <a href=\"privacidade.html#cookies\">Privacidad</a>.",
        fr: "🍪 Ce site <strong>n'utilise pas de cookies publicitaires ni de suivi</strong>. Le tableau de bord peut utiliser des cookies essentiels, par exemple pour rester connecté. Plus d'infos dans <a href=\"privacidade.html#cookies\">Confidentialité</a>.",
        ru: "🍪 Этот сайт <strong>не использует рекламные и отслеживающие cookie</strong>. Веб-панель может использовать необходимые cookie, например чтобы вы оставались в системе. Подробнее — в разделе <a href=\"privacidade.html#cookies\">Конфиденциальность</a>."
      },
      sugestoes: ["dados"]
    },
    {
      id: "quem_fez", prioridade: 4,
      palavras: ["quem fez o site", "quem fez a app", "quem criou", "quem desenvolveu", "quem fez isto", "who made", "who built", "who created", "who developed", "quien hizo", "quien creo", "quien desarrollo", "qui a cree", "qui a fait", "qui a developpe", "кто создал", "кто сделал", "кто разработал"],
      resposta: {
        pt: "👩‍💻 A RouteTrack, a app e este site foram criados pela equipa da <strong>Pathfinder Technologies</strong>, em Lisboa. Conhece-nos na página <a href=\"empresa.html\">Empresa</a>.",
        en: "👩‍💻 RouteTrack, the app and this website were created by the <strong>Pathfinder Technologies</strong> team in Lisbon. Get to know us on the <a href=\"empresa.html\">Company</a> page.",
        es: "👩‍💻 RouteTrack, la app y esta web fueron creadas por el equipo de <strong>Pathfinder Technologies</strong>, en Lisboa. Conócenos en la página <a href=\"empresa.html\">Empresa</a>.",
        fr: "👩‍💻 RouteTrack, l'application et ce site ont été créés par l'équipe de <strong>Pathfinder Technologies</strong>, à Lisbonne. Découvrez-nous sur la page <a href=\"empresa.html\">Entreprise</a>.",
        ru: "👩‍💻 RouteTrack, приложение и этот сайт создала команда <strong>Pathfinder Technologies</strong> в Лиссабоне. Подробнее о нас — на странице <a href=\"empresa.html\">Компания</a>."
      },
      sugestoes: ["empresa", "morada"]
    },
    {
      id: "nome_bot", prioridade: 3,
      palavras: ["como te chamas", "qual e o teu nome", "o teu nome", "what's your name", "whats your name", "your name", "como te llamas", "tu nombre", "comment tu t'appelles", "comment t'appelles", "ton nom", "как тебя зовут", "твое имя"],
      resposta: {
        pt: "Sou o <strong>Assistente RouteTrack</strong> 🤖. Não tenho um nome mais giro (ainda!), mas estou aqui para responder às tuas dúvidas sobre a RouteTrack.",
        en: "I'm the <strong>RouteTrack Assistant</strong> 🤖. No fancier name (yet!), but I'm here to answer your questions about RouteTrack.",
        es: "Soy el <strong>Asistente RouteTrack</strong> 🤖. No tengo un nombre más bonito (¡todavía!), pero estoy aquí para responder tus dudas sobre RouteTrack.",
        fr: "Je suis l'<strong>Assistant RouteTrack</strong> 🤖. Pas de nom plus original (pour l'instant !), mais je suis là pour répondre à vos questions sur RouteTrack.",
        ru: "Я <strong>Ассистент RouteTrack</strong> 🤖. Более интересного имени у меня (пока!) нет, но я здесь, чтобы отвечать на вопросы о RouteTrack."
      },
      sugestoes: ["precos", "como", "app"]
    },
    {
      id: "como_estas", prioridade: 1,
      palavras: ["como estas", "estas bem", "tudo bem contigo", "como vai isso", "how are you", "how's it going", "hows it going", "como estas tu", "comment vas-tu", "comment allez-vous", "comment ca va", "как дела", "как ты"],
      resposta: {
        pt: "Estou ótimo, obrigado! 😊 Sempre pronto para ajudar. E tu, em que posso ajudar hoje?",
        en: "I'm great, thanks! 😊 Always ready to help. What can I help you with today?",
        es: "¡Estoy genial, gracias! 😊 Siempre listo para ayudar. ¿En qué te puedo ayudar hoy?",
        fr: "Très bien, merci ! 😊 Toujours prêt à aider. En quoi puis-je vous aider aujourd'hui ?",
        ru: "Отлично, спасибо! 😊 Всегда готов помочь. Чем могу помочь сегодня?"
      },
      sugestoes: ["precos", "como", "recomendar"]
    },
    {
      id: "ok", prioridade: 0,
      palavras: ["=ok", "=okay", "=certo", "=combinado", "=perfeito", "=entendido", "=got it", "=alright", "=vale", "=d'accord", "=понятно", "=хорошо", "=ясно"],
      resposta: {
        pt: "Combinado! 👍 Se tiveres mais alguma dúvida, é só perguntar.",
        en: "Great! 👍 If you have any other questions, just ask.",
        es: "¡Perfecto! 👍 Si tienes alguna otra duda, solo tienes que preguntar.",
        fr: "Parfait ! 👍 Si vous avez d'autres questions, n'hésitez pas.",
        ru: "Отлично! 👍 Если появятся ещё вопросы — просто спросите."
      },
      sugestoes: ["precos", "demo", "contacto"]
    },
    {
      id: "fora_tema", prioridade: 3,
      palavras: ["futebol", "benfica", "sporting", "fc porto", "meteorologia", "vai chover", "receita de", "quem ganhou", "football", "soccer", "weather", "the weather", "quel temps", "que tiempo hace", "recipe", "futbol", "el tiempo", "receta", "=meteo", "recette", "погода", "футбол", "рецепт"],
      resposta: {
        pt: "Ah, disso já não percebo nada! 😅 Só sei falar da RouteTrack: planos, rotas, app, entregadores… Queres saber alguma coisa sobre isso?",
        en: "Ah, that's outside my expertise! 😅 I only know about RouteTrack: plans, routes, the app, drivers… Would you like to know something about that?",
        es: "¡Ah, de eso no sé nada! 😅 Solo sé hablar de RouteTrack: planes, rutas, la app, repartidores… ¿Quieres saber algo de eso?",
        fr: "Ah, là je ne m'y connais pas du tout ! 😅 Je ne sais parler que de RouteTrack : formules, tournées, application, livreurs… Vous voulez en savoir plus ?",
        ru: "О, в этом я ничего не понимаю! 😅 Я знаю только про RouteTrack: тарифы, маршруты, приложение, курьеров… Хотите узнать что-нибудь об этом?"
      },
      sugestoes: ["precos", "como", "app"]
    }
  ]
};

/* Nomes dos botões de sugestão das perguntas novas (em cada língua) */
(function () {
  var novos = {
    pt: { criar_conta: "Criar conta", adicionar_entregador: "Adicionar entregadores", alterar_rota: "Mudar uma rota", configurar: "Quanto tempo demora?", vantagens: "Vantagens", gratis: "Plano Grátis", pro: "Plano Pro", o_que_e: "O que é a RouteTrack?", facil: "É fácil de usar?", agendar: "Agendar rotas", descontos: "Descontos", falhada: "Entrega falhada", comprovativo: "Comprovativo", horas_entrega: "Hora marcada", avisar_cliente: "Avisar o cliente" },
    en: { criar_conta: "Create an account", adicionar_entregador: "Add drivers", alterar_rota: "Change a route", configurar: "How long does it take?", vantagens: "Benefits", gratis: "Free plan", pro: "Pro plan", o_que_e: "What is RouteTrack?", facil: "Is it easy to use?", agendar: "Schedule routes", descontos: "Discounts", falhada: "Failed delivery", comprovativo: "Proof of delivery", horas_entrega: "Time slots", avisar_cliente: "Notify customers" },
    es: { criar_conta: "Crear cuenta", adicionar_entregador: "Añadir repartidores", alterar_rota: "Cambiar una ruta", configurar: "¿Cuánto tarda?", vantagens: "Ventajas", gratis: "Plan Gratis", pro: "Plan Pro", o_que_e: "¿Qué es RouteTrack?", facil: "¿Es fácil de usar?", agendar: "Programar rutas", descontos: "Descuentos", falhada: "Entrega fallida", comprovativo: "Comprobante", horas_entrega: "Franja horaria", avisar_cliente: "Avisar al cliente" },
    fr: { criar_conta: "Créer un compte", adicionar_entregador: "Ajouter des livreurs", alterar_rota: "Modifier une tournée", configurar: "Combien de temps ?", vantagens: "Avantages", gratis: "Formule Gratuit", pro: "Formule Pro", o_que_e: "Qu'est-ce que RouteTrack ?", facil: "C'est facile ?", agendar: "Planifier", descontos: "Réductions", falhada: "Livraison échouée", comprovativo: "Preuve de livraison", horas_entrega: "Créneaux", avisar_cliente: "Prévenir le client" },
    ru: { criar_conta: "Создать аккаунт", adicionar_entregador: "Добавить курьеров", alterar_rota: "Изменить маршрут", configurar: "Сколько времени?", vantagens: "Преимущества", gratis: "Бесплатный тариф", pro: "Тариф Pro", o_que_e: "Что такое RouteTrack?", facil: "Это просто?", agendar: "Маршруты заранее", descontos: "Скидки", falhada: "Сорванная доставка", comprovativo: "Подтверждение", horas_entrega: "Время доставки", avisar_cliente: "Уведомить клиента" }
  };
  Object.keys(novos).forEach(function (lingua) {
    var ui = window.BOT_DADOS.ui[lingua];
    if (!ui) return;
    Object.keys(novos[lingua]).forEach(function (id) {
      if (!ui.chips[id]) ui.chips[id] = novos[lingua][id];
    });
  });
})();
