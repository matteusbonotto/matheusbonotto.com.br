// Textos (pt, en, es) de Stark Hub, Condonotto, EvangeliGO e Squidev, revisados em 27/12/2026 com base no que está no ar.
// Rode depois de prints-projetos.mjs (que refaz a galeria sem legendas). Uso: node scripts/textos-produtos.mjs
import { adminClient } from './supabase-admin.mjs';

const IA = {
  pt: 'Como a IA entrou: desenvolvido com o Claude Code como parceiro, com prompts estruturados, revisão do código e testes meus antes de publicar.',
  en: 'How AI was used: built with Claude Code as a partner, using structured prompts, with my own code review and tests before release.',
  es: 'Cómo entró la IA: desarrollado con Claude Code como compañero, con prompts estructurados, revisión del código y pruebas mías antes de publicar.',
};
const texto = (lang, ...paragrafos) => [...paragrafos, IA[lang]].join('\n\n');

const PROJETOS = {
  'stark-hub': {
    pt: {
      papel: 'Idealização, produto e desenvolvimento',
      descricao_curta: 'Camada de qualidade e governança sobre o Azure DevOps: testes, horas, bugs e relatórios do projeto num lugar só, com telas para Dev, QA, gestão e gerência.',
      descricao_completa: texto('pt',
        'O Stark Hub nasceu de uma manhã que toda equipe conhece: ninguém sabia o que estava em teste, a evidência ficava em planilha e o relatório da sprint saía tarde demais para mudar alguma coisa. Ele lê e grava direto no Azure DevOps, sem migração, e transforma cada teste registrado em evidência e em métrica.',
        'Cada papel tem as suas telas. O Dev vê os próprios itens, lança horas e recebe a reprovação na hora, com o motivo. O QA trabalha num Kanban com responsável e tempo de fila, além de planos, casos, suítes e ciclos de teste. A gestão conduz a daily num quadro com bloqueios e carga por pessoa. A gerência acompanha entrega, taxa de escape de bugs, automação e a disponibilidade dos ambientes por país.',
        'Os avisos chegam pelo Slack e pelo navegador, com resumo do dia automático, e os relatórios saem em PDF em três idiomas. Por baixo, 23 Edge Functions concentram regras e validação, com login Google restrito ao domínio e RLS em todas as tabelas. O token pessoal do Azure fica só no navegador de cada pessoa.',
        'Dá para explorar sem conta: a tela de entrada tem modo demonstração por papel, com dados fictícios, e um modo apresentação. Projeto desenvolvido por Matheus Bonotto, QA na mblabs.'),
      funcionalidades: ['Kanban de QA com responsável, resultado e tempo parado na fila', 'Planos, casos, suítes e ciclos de teste', 'Kanban da daily por sprint, pessoa ou país', 'Painéis de qualidade, desenvolvimento e governança', 'Origem de cada bug (QA, cliente ou automação) e taxa de escape', 'Health check por país a cada 5 minutos', 'Relatórios em PDF em três idiomas', 'Avisos e resumo diário no Slack', 'Modo demonstração por papel, com dados fictícios'],
      conquistas: ['Trabalha sobre o Azure DevOps existente, sem migração', 'Quatro visões de acesso: Dev, QA, gestão e gerência', '23 Edge Functions e RLS em todas as tabelas', 'App instalável, em português, inglês e espanhol'],
    },
    en: {
      papel: 'Concept, product and development',
      descricao_curta: 'Quality and governance layer on top of Azure DevOps: tests, hours, bugs and reports in one place, with views for Dev, QA, team leads and management.',
      descricao_completa: texto('en',
        'Stark Hub came from a morning every team knows: nobody could tell what was being tested, evidence lived in spreadsheets and the sprint report came out too late to change anything. It reads from and writes to Azure DevOps directly, with no migration, and turns every recorded test into evidence and into a metric.',
        'Each role gets its own screens. Developers see their items, log hours and hear about a failed test right away, with the reason. QA works on a Kanban board showing owner and queue time, plus test plans, cases, suites and cycles. Team leads run the daily on a board with blockers and workload per person. Management follows delivery, bug escape rate, automation and environment availability by country.',
        'Alerts arrive through Slack and the browser, with an automatic daily summary, and reports are exported to PDF in three languages. Underneath, 23 Edge Functions hold the rules and validation, with Google login restricted to the company domain and RLS on every table. Each person\'s Azure token stays only in their own browser.',
        'You can explore it without an account: the login page has a demo mode for each role, with fictional data, and a presentation mode. Developed by Matheus Bonotto, QA at mblabs.'),
      funcionalidades: ['QA Kanban with owner, result and queue time', 'Test plans, cases, suites and cycles', 'Daily Kanban by sprint, person or country', 'Quality, development and governance dashboards', 'Source of each bug (QA, client or automation) and escape rate', 'Health check by country every 5 minutes', 'PDF reports in three languages', 'Slack alerts and daily summary', 'Demo mode for each role, with fictional data'],
      conquistas: ['Works on top of the existing Azure DevOps, with no migration', 'Four access views: Dev, QA, team leads and management', '23 Edge Functions and RLS on every table', 'Installable app in Portuguese, English and Spanish'],
    },
    es: {
      papel: 'Idea, producto y desarrollo',
      descricao_curta: 'Capa de calidad y gobernanza sobre Azure DevOps: pruebas, horas, bugs e informes en un solo lugar, con vistas para Dev, QA, gestión y gerencia.',
      descricao_completa: texto('es',
        'Stark Hub nació de una mañana que todo equipo conoce: nadie sabía qué estaba en prueba, la evidencia quedaba en hojas de cálculo y el informe del sprint salía demasiado tarde para cambiar algo. Lee y escribe directo en Azure DevOps, sin migración, y convierte cada prueba registrada en evidencia y en métrica.',
        'Cada rol tiene sus pantallas. El Dev ve sus ítems, carga horas y recibe el rechazo en el momento, con el motivo. El QA trabaja en un Kanban con responsable y tiempo en cola, además de planes, casos, suites y ciclos de prueba. La gestión conduce la daily en un tablero con bloqueos y carga por persona. La gerencia sigue la entrega, la tasa de escape de bugs, la automatización y la disponibilidad de los entornos por país.',
        'Los avisos llegan por Slack y por el navegador, con resumen diario automático, y los informes salen en PDF en tres idiomas. Por debajo, 23 Edge Functions concentran reglas y validación, con login de Google restringido al dominio y RLS en todas las tablas. El token personal de Azure queda solo en el navegador de cada persona.',
        'Se puede explorar sin cuenta: la pantalla de entrada tiene un modo demostración por rol, con datos ficticios, y un modo presentación. Proyecto desarrollado por Matheus Bonotto, QA en mblabs.'),
      funcionalidades: ['Kanban de QA con responsable, resultado y tiempo en cola', 'Planes, casos, suites y ciclos de prueba', 'Kanban de la daily por sprint, persona o país', 'Paneles de calidad, desarrollo y gobernanza', 'Origen de cada bug (QA, cliente o automatización) y tasa de escape', 'Health check por país cada 5 minutos', 'Informes en PDF en tres idiomas', 'Avisos y resumen diario en Slack', 'Modo demostración por rol, con datos ficticios'],
      conquistas: ['Trabaja sobre el Azure DevOps existente, sin migración', 'Cuatro vistas de acceso: Dev, QA, gestión y gerencia', '23 Edge Functions y RLS en todas las tablas', 'App instalable en portugués, inglés y español'],
    },
    colunas: { tecnologias: ['React', 'JavaScript', 'HTML', 'CSS', 'PWA', 'Supabase', 'Edge Functions', 'Azure DevOps API', 'Slack', 'Firebase Hosting', 'Claude Code'] },
    legendas: {
      '01-inicio': 'Início do QA: fila de teste, itens sem responsável e bugs abertos.',
      '02-meu-trabalho': 'Meu trabalho: itens, horas e testes de cada pessoa numa lista só.',
      '03-daily': 'Kanban da daily: bloqueios, prioridades e carga aberta por pessoa.',
      '04-quality-board': 'Kanban de qualidade: o que falta testar, com QA responsável e resultado.',
      '05-plano-de-teste': 'Plano de teste: planos, casos, suítes e ciclos com execução e aprovação.',
      '06-painel-qualidade': 'Painel de qualidade: aprovação no primeiro teste e resultados por ambiente.',
      '07-governanca': 'Governança: escopo entregue, bugs da sprint e para onde vai o trabalho.',
      '08-relatorios': 'Relatórios prontos para o cliente e a gestão, em PDF ou no Slack.',
      '09-health-check': 'Health check: disponibilidade dos ambientes por país.',
      '10-colaboradores': 'Colaboradores: papéis, metas e aprovação de acessos.',
    },
  },
  condonotto: {
    pt: {
      descricao_curta: 'App para condomínios que abre no navegador: encomendas pela foto, visitas, portão, assembleias, zeladoria e SOS, com uma visão para cada papel.',
      descricao_completa: texto('pt',
        'O Condonotto nasceu do portal que fiz para o meu próprio condomínio e virou uma plataforma para vários. A portaria fotografa a etiqueta e o app preenche nome e unidade. O morador recebe o aviso com a foto e assina na retirada. Visitantes se cadastram por um link, e o morador pede a abertura do portão ou autoriza a diarista pelo celular.',
        'Cada pessoa vê só o que é dela. O morador acompanha encomendas, contas, agenda e vota em enquetes e assembleias. O zelador faz ronda com checklist e foto. O síndico recebe as pendências do dia, publica comunicados por público, lança cobranças por unidade e desenha o mapa do condomínio. Um botão de SOS chama ajuda e avisa a equipe.',
        'É uma PWA em português, inglês e espanhol, sem loja de aplicativos. O plano Grátis atende até 30 unidades e os pagos são por assinatura, com cobrança pela Stripe. Os dados ficam isolados por condomínio com RLS em todas as tabelas, e a gestão entra com verificação em duas etapas.'),
      funcionalidades: ['Encomendas registradas pela foto da etiqueta', 'Visitantes por link, portão pelo app e pessoas autorizadas', 'Enquetes e assembleias com votação', 'Ocorrências, ronda da zeladoria, manutenção e medidores', 'Mapa do condomínio desenhável, por torre e andar', 'Cobranças por unidade e situação financeira', 'Botão SOS com aviso à equipe', 'Documentos com aviso de vencimento', 'Marca, cores e domínio próprios'],
      conquistas: ['Em produção, com o primeiro condomínio usando no dia a dia', 'Programa de computador registrado no INPI', 'Assinaturas pela Stripe em produção', 'Isolamento de dados por condomínio testado com RLS'],
    },
    en: {
      descricao_curta: 'Browser-based app for residential buildings: photo-logged parcels, visitors, gate, assemblies, maintenance and SOS, with a view for each role.',
      descricao_completa: texto('en',
        'Condonotto started as the portal I built for my own condominium and grew into a platform for many. The front desk photographs the label and the app fills in the name and unit. Residents get an alert with the photo and sign on pickup. Visitors register through a link, and residents ask for the gate to be opened or authorize their cleaner from the phone.',
        'Each person sees only what is theirs. Residents follow parcels, bills and calendar, and vote in polls and assemblies. The caretaker does rounds with a checklist and photos. The building manager gets the day\'s pending items, publishes notices by audience, records charges per unit and draws the building map. An SOS button calls for help and alerts the staff.',
        'It is a PWA in Portuguese, English and Spanish, with no app store. The Free plan covers up to 30 units and paid plans are subscriptions billed through Stripe. Data is isolated per building with RLS on every table, and managers sign in with two-step verification.'),
      funcionalidades: ['Parcels logged from a photo of the label', 'Visitors by link, gate requests in the app and authorized people', 'Polls and assemblies with voting', 'Incidents, caretaker rounds, maintenance and meter readings', 'Drawable building map, by tower and floor', 'Charges per unit and payment status', 'SOS button that alerts the staff', 'Documents with expiry alerts', 'Own brand, colors and domain'],
      conquistas: ['Live, with the first building using it daily', 'Software registered at INPI, the Brazilian IP office', 'Stripe subscriptions in production', 'Per-building data isolation tested with RLS'],
    },
    es: {
      descricao_curta: 'App para condominios que se abre en el navegador: paquetes por foto, visitas, portón, asambleas, mantenimiento y SOS, con una vista para cada rol.',
      descricao_completa: texto('es',
        'Condonotto nació del portal que hice para mi propio condominio y se convirtió en una plataforma para varios. La portería fotografía la etiqueta y la app completa el nombre y la unidad. El residente recibe el aviso con la foto y firma al retirar. Las visitas se registran por un enlace, y el residente pide abrir el portón o autoriza a la empleada desde el celular.',
        'Cada persona ve solo lo suyo. El residente sigue paquetes, cuentas y agenda, y vota en encuestas y asambleas. El encargado hace la ronda con checklist y foto. El administrador recibe los pendientes del día, publica comunicados por público, registra cobros por unidad y dibuja el mapa del condominio. Un botón de SOS pide ayuda y avisa al equipo.',
        'Es una PWA en portugués, inglés y español, sin tienda de apps. El plan Gratis cubre hasta 30 unidades y los pagos son por suscripción, con cobro por Stripe. Los datos están aislados por condominio con RLS en todas las tablas, y la gestión entra con verificación en dos pasos.'),
      funcionalidades: ['Paquetes registrados con la foto de la etiqueta', 'Visitas por enlace, portón desde la app y personas autorizadas', 'Encuestas y asambleas con votación', 'Incidencias, ronda del encargado, mantenimiento y medidores', 'Mapa del condominio dibujable, por torre y piso', 'Cobros por unidad y situación financiera', 'Botón SOS con aviso al equipo', 'Documentos con aviso de vencimiento', 'Marca, colores y dominio propios'],
      conquistas: ['En producción, con el primer condominio usándolo a diario', 'Software registrado en el INPI, la oficina brasileña de propiedad industrial', 'Suscripciones con Stripe en producción', 'Aislamiento de datos por condominio probado con RLS'],
    },
    colunas: {},
  },
  evangeligo: {
    pt: {
      descricao_curta: 'App gratuito para ler e estudar a Bíblia um passo por dia: trilhas com aulas curtas, quizzes, missões e jogos, no celular ou no computador.',
      descricao_completa: texto('pt',
        'O EvangeliGO nasceu do meu próprio estudo bíblico, como o app que eu gostaria de ter tido enquanto aprendia. Ele divide a caminhada em passos pequenos: um mapa com 26 trilhas e 157 aulas curtas, quiz no fim de cada aula e nos 66 livros da Bíblia, e a resposta errada sempre volta com o versículo que explica.',
        'A Bíblia inteira está em 8 traduções, para ler ou ouvir. A rotina tem atividades do dia, missões, devocional e nove jogos. Estudar rende ouro e experiência para montar a armadura de Efésios 6, e dá para orar por um amigo, conversar e dividir uma missão. A gamificação serve ao hábito: ler nunca depende de pontos, e quem perde um dia recomeça de onde parou.',
        'É uma PWA sem anúncios e sem assinatura, com doação opcional por Pix. Está em produção, com domínio próprio, publicação automática depois dos testes, RLS no banco e cuidado extra com dado religioso, que a LGPD trata como sensível. A demonstração abre sem criar conta.'),
      funcionalidades: ['26 trilhas e 157 aulas curtas num mapa', 'Quiz em cada aula e nos 66 livros da Bíblia', 'Bíblia em 8 traduções, para ler ou ouvir', 'Missões, atividades do dia e devocional', 'Nove jogos, como caça-palavras, linha do tempo e mapa bíblico', 'Armadura de Efésios 6, ouro e experiência', 'Irmãos: oração, conversa e missões em conjunto', 'Demonstração sem criar conta'],
      conquistas: ['Em produção, com domínio próprio e publicação automática após os testes', 'Gratuito, sem anúncios e sem assinatura', 'Dado religioso tratado como sensível, conforme a LGPD'],
    },
    en: {
      descricao_curta: 'Free app to read and study the Bible one step a day: learning paths with short lessons, quizzes, missions and games, on phone or desktop.',
      descricao_completa: texto('en',
        'EvangeliGO came from my own Bible study, as the app I wish I had while learning. It breaks the journey into small steps: a map with 26 learning paths and 157 short lessons, a quiz at the end of each lesson and for all 66 books of the Bible, and every wrong answer comes back with the verse that explains it.',
        'The whole Bible is available in 8 translations, to read or listen to. The routine includes daily activities, missions, a devotional and nine games. Studying earns gold and experience to assemble the armor of Ephesians 6, and you can pray for a friend, chat and share a mission. The game serves the habit: reading never depends on points, and anyone who misses a day picks up where they left off.',
        'It is a PWA with no ads and no subscription, with optional donations. It is live on its own domain, with automatic deployment after tests, RLS in the database and extra care with religious data, which Brazilian privacy law (LGPD) treats as sensitive. The demo opens without an account. The app is in Portuguese.'),
      funcionalidades: ['26 learning paths and 157 short lessons on a map', 'Quiz in every lesson and for all 66 books of the Bible', 'Bible in 8 translations, to read or listen to', 'Missions, daily activities and devotional', 'Nine games, such as word search, timeline and Bible map', 'Armor of Ephesians 6, gold and experience', 'Friends: prayer, chat and shared missions', 'Demo without an account'],
      conquistas: ['Live on its own domain, with automatic deployment after tests', 'Free, with no ads and no subscription', 'Religious data handled as sensitive, following LGPD'],
    },
    es: {
      descricao_curta: 'App gratuita para leer y estudiar la Biblia un paso por día: rutas con clases cortas, quizzes, misiones y juegos, en el celular o la computadora.',
      descricao_completa: texto('es',
        'EvangeliGO nació de mi propio estudio bíblico, como la app que me habría gustado tener mientras aprendía. Divide el camino en pasos pequeños: un mapa con 26 rutas y 157 clases cortas, un quiz al final de cada clase y en los 66 libros de la Biblia, y la respuesta equivocada siempre vuelve con el versículo que la explica.',
        'La Biblia completa está en 8 traducciones, para leer o escuchar. La rutina tiene actividades del día, misiones, devocional y nueve juegos. Estudiar da oro y experiencia para armar la armadura de Efesios 6, y se puede orar por un amigo, conversar y compartir una misión. El juego sirve al hábito: leer nunca depende de puntos, y quien pierde un día retoma donde estaba.',
        'Es una PWA sin anuncios y sin suscripción, con donación opcional. Está en producción, con dominio propio, publicación automática después de las pruebas, RLS en la base de datos y cuidado extra con el dato religioso, que la ley brasileña (LGPD) trata como sensible. La demostración se abre sin crear cuenta. La app está en portugués.'),
      funcionalidades: ['26 rutas y 157 clases cortas en un mapa', 'Quiz en cada clase y en los 66 libros de la Biblia', 'Biblia en 8 traducciones, para leer o escuchar', 'Misiones, actividades del día y devocional', 'Nueve juegos, como sopa de letras, línea de tiempo y mapa bíblico', 'Armadura de Efesios 6, oro y experiencia', 'Hermanos: oración, conversación y misiones en conjunto', 'Demostración sin crear cuenta'],
      conquistas: ['En producción, con dominio propio y publicación automática tras las pruebas', 'Gratuita, sin anuncios y sin suscripción', 'Dato religioso tratado como sensible, según la LGPD'],
    },
    colunas: { tecnologias: ['React', 'TypeScript', 'Vite', 'PWA', 'TanStack Query', 'Zod', 'Supabase', 'Firebase Hosting', 'Cloudflare', 'Brevo', 'Vitest', 'Playwright', 'Google Search Console', 'Google Ads', 'Claude Code'] },
  },
  squidev: {
    pt: {
      papel: 'Fundador: marca, design, desenvolvimento e QA',
      descricao_curta: 'Site da Squidev, minha software house em Campinas: serviços com preço aberto, produtos por assinatura e área para o cliente acompanhar o projeto.',
      descricao_completa: texto('pt',
        'A Squidev é a software house que fundei em Campinas em 2025. Ela cria produtos próprios, como o Condonotto e o EvangeliGO, e projetos para clientes, como a ordem de serviço digital da ARC Projetos e Soluções, em que o técnico registra fotos, checklist e assinatura no celular e o relatório sai em PDF.',
        'O site foi refeito do zero para vender com clareza. Cada serviço tem três tamanhos, com preço, prazo e o que entra em cada um, e explica como a conta é feita. A visita começa na superfície do mar e desce até o fundo conforme a página rola, em torno da lula que é o símbolo da marca.',
        'Por trás do site está o SquidevInk, painel próprio com login em duas etapas, em que a equipe edita o conteúdo, recebe contatos e gera propostas. O cliente acompanha o projeto dele com código e senha. O site está em português, inglês e espanhol, com HTML pronto para o Google e recursos de acessibilidade como narração, Libras, contraste e tamanho do texto.'),
      funcionalidades: ['Serviços com preço, prazo e escopo abertos', 'Página própria para cada produto', 'Área do cliente para acompanhar o projeto', 'Vitrines de projetos para clientes', 'Painel para editar conteúdo, contatos e propostas', 'Português, inglês e espanhol', 'Narração, Libras, contraste e tamanho do texto'],
      conquistas: ['Squidev é marca registrada no INPI', 'Páginas pré-renderizadas, com HTML pronto para buscadores', 'Contatos e documentos cifrados no banco'],
    },
    en: {
      papel: 'Founder: brand, design, development and QA',
      descricao_curta: 'Website for Squidev, my software house in Campinas, Brazil: services with open pricing, subscription products and a client area to follow each project.',
      descricao_completa: texto('en',
        'Squidev is the software house I founded in Campinas, Brazil, in 2025. It builds its own products, such as Condonotto and EvangeliGO, and client projects, such as the digital work order for ARC Projetos e Soluções, where technicians record photos, checklist and signature on the phone and the report comes out as a PDF.',
        'The site was rebuilt from scratch to sell with clarity. Each service comes in three sizes, with price, timeline and what is included, and explains how the price is worked out. The visit starts at the surface of the sea and goes deeper as the page scrolls, around the squid that is the brand symbol.',
        'Behind the site is SquidevInk, our own admin panel with two-step login, where the team edits content, receives leads and generates proposals. Clients follow their own project with a code and password. The site is in Portuguese, English and Spanish, with HTML ready for Google and accessibility features such as narration, Brazilian Sign Language, contrast and text size.'),
      funcionalidades: ['Services with open price, timeline and scope', 'A dedicated page for each product', 'Client area to follow the project', 'Project showcases for clients', 'Admin panel for content, leads and proposals', 'Portuguese, English and Spanish', 'Narration, Brazilian Sign Language, contrast and text size'],
      conquistas: ['Squidev is a registered trademark in Brazil (INPI)', 'Pre-rendered pages, with HTML ready for search engines', 'Leads and documents encrypted in the database'],
    },
    es: {
      papel: 'Fundador: marca, diseño, desarrollo y QA',
      descricao_curta: 'Sitio de Squidev, mi software house en Campinas, Brasil: servicios con precio abierto, productos por suscripción y área para que el cliente siga su proyecto.',
      descricao_completa: texto('es',
        'Squidev es la software house que fundé en Campinas, Brasil, en 2025. Crea productos propios, como Condonotto y EvangeliGO, y proyectos para clientes, como la orden de servicio digital de ARC Projetos e Soluções, en la que el técnico registra fotos, checklist y firma en el celular y el informe sale en PDF.',
        'El sitio se rehízo desde cero para vender con claridad. Cada servicio tiene tres tamaños, con precio, plazo y lo que incluye cada uno, y explica cómo se calcula el valor. La visita empieza en la superficie del mar y baja hasta el fondo a medida que la página avanza, en torno al calamar que es el símbolo de la marca.',
        'Detrás del sitio está SquidevInk, panel propio con login en dos pasos, donde el equipo edita el contenido, recibe contactos y genera propuestas. El cliente sigue su proyecto con código y contraseña. El sitio está en portugués, inglés y español, con HTML listo para Google y recursos de accesibilidad como narración, lengua de señas brasileña, contraste y tamaño del texto.'),
      funcionalidades: ['Servicios con precio, plazo y alcance abiertos', 'Página propia para cada producto', 'Área del cliente para seguir el proyecto', 'Vitrinas de proyectos para clientes', 'Panel para editar contenido, contactos y propuestas', 'Portugués, inglés y español', 'Narración, lengua de señas brasileña, contraste y tamaño del texto'],
      conquistas: ['Squidev es marca registrada en Brasil (INPI)', 'Páginas prerenderizadas, con HTML listo para buscadores', 'Contactos y documentos cifrados en la base de datos'],
    },
    // o repositório público antigo (matteusbonotto/squidev) não existe mais: link respondia 404
    colunas: { link_github: null, categorias: ['dev', 'vibe'], tecnologias: ['React', 'JavaScript', 'Vite', 'React Router', 'GSAP', 'Lenis', 'Supabase', 'Firebase Hosting', 'Vitest', 'Claude Code'] },
  },
};

const sb = await adminClient();
for (const [slug, { pt, en, es, colunas, legendas }] of Object.entries(PROJETOS)) {
  const { data: p, error } = await sb.from('projects').select('id,i18n,galeria').eq('slug', slug).single();
  if (error) throw error;
  const linha = { ...pt, ...colunas, i18n: { ...p.i18n, en: { ...p.i18n?.en, ...en }, es: { ...p.i18n?.es, ...es } } };
  if (legendas) linha.galeria = p.galeria.map(g => {
    const legenda = legendas[g.url.match(/\/(?:desktop|mobile)-([\w-]+)\.webp/)?.[1]];
    return legenda ? { ...g, legenda } : g;
  });
  const { error: e } = await sb.from('projects').update(linha).eq('id', p.id);
  if (e) throw e;
  console.log('ok', slug);
}
