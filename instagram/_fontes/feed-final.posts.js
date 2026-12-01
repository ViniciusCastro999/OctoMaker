(() => {
const SYMI = `<svg viewBox="0 0 40 40"><path d="M7 22A13 13 0 0 1 33 22V24H7Z" fill="#04141E"/><circle cx="15" cy="17" r="2.4" fill="#FF6D04"/><circle cx="25" cy="17" r="2.4" fill="#FF6D04"/><g fill="none" stroke="#04141E" stroke-width="3.6" stroke-linecap="round"><path d="M10 27Q10 35 5 35"/><path d="M17 27V36"/><path d="M23 27V36"/><path d="M30 27Q30 35 35 35"/></g></svg>`;
const TH = s => `../../portfolio/thumbs/${s}-full.jpg`, MO = s => `telas-humano/${s}-0.jpg`;
return [
{ folder: '01 - Seu cliente te avalia (carrossel)', slides: [
  { type: 'phone', bg: 'orange', title: 'Seu|cliente|te avalia|*antes* de|chamar.', img: MO('odonto'), sticker: '👀 0,05s pra decidir' },
  { type: 'photoDesk', bg: 'navy', title: 'Antes de te|chamar, ele|vê [isso.]', img: TH('imobiliaria') },
  { type: 'text', bg: 'navy', title: 'A primeira|impressão|de um site|leva [0,05s.]', size: 100, body: 'Antes de ler qualquer coisa, a pessoa já sentiu <strong>se o seu negócio é sério.</strong>', bodyTop: 690, source: 'Fonte: Lindgaard et al., 2006, Behaviour &amp; Information Technology.', sourceTop: 840, peek: { browser: TH('cafeteria'), url: 'grao.com.br', top: 960, tag: '0,05s' } },
  { type: 'photoHand', bg: 'light', title: 'Ele procura|seu nome e|[encontra isso.]', size: 72, img: MO('cafe') },
  { type: 'cta', bg: 'orange', title: 'O que ele|*encontra*|quando te|procura?', size: 104, top: 230, body: 'Eu faço sites que mostram o seu trabalho do jeito que ele merece.', bodyTop: 690, btnTop: 880, peek: { phones: [MO('academia'), MO('odonto'), MO('imobiliaria')], top: 1060 } },
]},
{ folder: '02 - O momento certo nao existe (carrossel)', slides: [
  { type: 'navyOcto', bg: 'navy', title: 'O momento|certo não|[existe.]', img1: MO('academia'), url2: 'seunegocio.com.br', img2: TH('cafeteria'), labels: ',~mês que vem,,,,,~segunda-feira,!hoje' },
  { type: 'strike', bg: 'orange', title: 'As desculpas|que eu *mais*|escuto:', items: ['mês que vem', 'depois das festas', 'quando sobrar grana', 'quando tiver fotos'], strikeColor: '#FFF4E2', listTop: 620, body: 'O site é o que traz os clientes. <strong>Não o contrário.</strong>', bodyTop: 1090 },
  { type: 'text', bg: 'light', title: 'Com o que|você *já tem,*|eu já começo.', size: 96, body: 'O que você faz, umas fotos do seu trabalho e como te chamar. <strong>Não precisa de foto de estúdio nem de texto pronto.</strong>', bodyTop: 640, peek: { chat: [['faço bolo caseiro 🎂', '10:02'], ['te mandei umas fotos', '10:03'], ['meu zap é esse aqui', '10:03'], ['Com isso eu já começo! 🐙', '10:05', true]], name: 'Ana · Bolos', top: 900, left: 330 } },
  { type: 'cta', bg: 'navy', title: 'O começo|é [hoje.]', size: 130, top: 280, body: 'Me manda <strong>SITE</strong> no direct que eu te explico como funciona.', bodyTop: 640, btnTop: 840, peek: { phones: [MO('hamburgueria'), MO('cafe'), MO('coloreouros')], top: 1040 } },
]},
{ folder: '03 - Feitos por encomenda (carrossel)', slides: [
  { type: 'cine', photo: 'photo-1472417583565-62e7bdeda490', arc: 0, swipe: true, bottom: 200, html: '<h2>Sites feitos|[sob medida] pro|seu negócio.</h2><p>Como um terno de alfaiate: cada projeto do nosso time começa do zero e é ajustado ao seu jeito de atender.</p>' },
  { type: 'glassList', arc: 1, top: 290, title: 'Antes de desenhar,|a gente *pergunta:*', items: ['O que você faz e como atende', 'Quem é o seu cliente', 'Como ele costuma chegar até você', 'O que ele precisa ver pra confiar'] },
  { type: 'site', arc: 2, kicker: 'Lígia Rezende, nutricionista', title: 'Tons suaves e|*as fotos dela.*', body: 'O agendamento fica sempre à vista, pra quem chega decidido a marcar a consulta.', browser: TH('nutriligiarezende'), url: 'nutriligiarezende.com.br', img: MO('ligia') },
  { type: 'site', arc: 3, kicker: 'Dr. Sávio Reis, neurocirurgião', title: 'Direto ao ponto,|*como uma consulta.*', body: 'O site responde logo de cara a dúvida de quem tem dor na coluna e mostra as avaliações dos pacientes.', browser: TH('savioreisneuro'), url: 'savioreisneuro.com.br', img: MO('savio') },
  { type: 'site', arc: 4, kicker: 'FindBiz, plataforma de dados', title: 'Uma plataforma|*explicada rápido.*', body: 'O topo diz o que a FindBiz faz e leva direto pro teste.', browser: TH('findbiz'), url: 'findbiz.com.br', bLeft: 130, bTop: 690, bW: 1040 },
  { type: 'glassList', arc: 5, photo: 'photo-1472417583565-62e7bdeda490', top: 360, title: 'Como seria|o site do seu|[negócio?]', body: 'Manda <b>SITE</b> no direct e conta o que você faz. A gente desenha a partir disso.', btn: 'Quero meu site' },
]},
{ folder: '04 - Como eu faco o seu site (carrossel)', slides: [
  { type: 'text', bg: 'orange', title: 'Site|bonito não|[basta.]', size: 124, top: 220, body: 'É o processo que faz ele <strong>funcionar de verdade.</strong> As 6 etapas de como a gente monta um site do zero →', bodyTop: 680, peek: { mock: 'ui', url: 'terraviva.com.br', top: 960, tag: 'salva 📌' } },
  { type: 'number', bg: 'navy', n: '01', title: 'Briefing e|[alinhamento.]', size: 86, body: 'Antes de qualquer criação, a gente entende o seu negócio: <strong>público, diferencial e objetivo do site.</strong><span class="nt">Sem esse passo, qualquer ideia vira um tiro no escuro.</span>', bodyTop: 700, peek: { chat: [['Quero um site pra minha loja de plantas 🌿', '09:12'], ['Bora! Quem é o seu cliente?', '09:14', true], ['Gente que quer a casa mais verde, mas não sabe por onde começar', '09:16']], name: 'Terra Viva', top: 950 } },
  { type: 'number', bg: 'light', n: '02', title: '[Estrutura]|por blocos.', size: 86, body: 'Antes de deixar bonito, montamos o site em blocos: <strong>o que entra, em que ordem e como navegar.</strong><span class="nt">Isso facilita o design e a programação depois.</span>', bodyTop: 700, peek: { mock: 'wire', url: 'rascunho · estrutura', top: 990, rot: 2 } },
  { type: 'number', bg: 'orange', n: '03', title: 'Identidade|*visual.*', size: 92, body: 'Usamos a sua identidade ou o <strong>nosso time de designers cria uma nova,</strong> com cores, fontes e imagens pensadas pra web.<span class="nt">Aqui o site ganha cor e intenção.</span>', bodyTop: 700, peek: { mock: 'brand', url: 'identidade · terra viva', top: 990, rot: -2 } },
  { type: 'number', bg: 'navy', n: '04', title: 'Design e|[aprovação.]', size: 92, body: 'Você vê o layout completo, página por página, e <strong>pede os ajustes que quiser.</strong><span class="nt">Nada é programado sem o seu ok.</span>', bodyTop: 700, peek: { mock: 'ui', url: 'terraviva.com.br', top: 920, tag: 'Aprovado ✓' } },
  { type: 'number', bg: 'light', n: '05', title: '[Programação.]', size: 92, top: 500, body: 'Com o layout aprovado, nossos programadores partem pra parte técnica, <strong>respeitando o que foi planejado.</strong><span class="nt">É onde tudo ganha vida e funciona de verdade.</span>', bodyTop: 640, peek: { mock: 'code', url: 'terraviva.com.br · código', top: 900, rot: 3 } },
  { type: 'number', bg: 'navy', n: '06', title: 'No ar e em|[manutenção.]', size: 88, body: 'Site no ar não é o fim. A OctoMaker segue cuidando de <strong>velocidade, versão pro celular, melhorias e ajustes.</strong>', bodyTop: 700, peek: { mock: 'check', url: 'terraviva.com.br', top: 900 } },
  { type: 'cta', bg: 'orange', title: 'Seu site com|*processo,* não|no [improviso.]', size: 86, top: 260, body: 'Manda <strong>SITE</strong> no direct que a gente te explica como funciona.', bodyTop: 720, btnTop: 900, peek: { chat: [['Oi! Vi o post e quero um site 🙂', '10:02'], ['Bora! Me conta do seu negócio?', '10:03', true]], name: 'Você', top: 1070, rot: 4 } },
]},
{ folder: '05 - Prazer, OctoMaker (carrossel, fixar)', slides: [
  { type: 'text', bg: 'orange', title: 'Prazer,|*OctoMaker.*', size: 118, top: 230, body: 'Sites, sistemas e aplicativos <strong>por encomenda. Do seu jeito.</strong>', bodyTop: 560, peek: { phones: [MO('savio'), MO('odonto'), MO('hamburgueria')], top: 820 } },
  { type: 'list', bg: 'navy', title: 'O que eu|[faço:]', items: ['Sites e landing pages::pra apresentar o seu trabalho', 'Sistemas web::painéis, agendamentos, áreas de cliente', 'Aplicativos::pra Android e iPhone', '!Manutenção::depois que vai pro ar'], listTop: 520 },
  { type: 'photoMan', bg: 'navy', title: 'Do site simples|ao *sistema*|[completo.]', size: 84, top: 880, img: '../../portfolio/thumbs/findbiz-full.jpg' },
  { type: 'list', bg: 'light', title: 'Como eu|*trabalho:*', items: ['Tudo pelo WhatsApp', 'Você aprova antes de eu programar', 'Atendo todo o Brasil', 'Cuido do site depois da entrega'], check: true, listTop: 500 },
  { type: 'cta', bg: 'navy', title: 'Vamos fazer|o [seu?]', size: 120, top: 280, body: 'A primeira conversa é <strong>sem compromisso.</strong>', bodyTop: 640, btnTop: 800, peek: { phones: [MO('ligia'), MO('academia'), MO('imobiliaria')], top: 1020 } },
]},
{ folder: '06 - Chega de explicar por mensagem (carrossel)', slides: [
  { type: 'phone', bg: 'orange', title: 'Chega de|explicar|tudo por|*mensagem.*', size: 104, phoneLeft: 600, phoneTop: 720, phoneW: 400, rot: 8,
    html: CHAT('Cliente novo', [['oi, boa tarde', '14:02'], ['quanto custa?', '14:02'], ['atende sábado?', '14:03'], ['tem foto dos trabalhos?', '14:03'], ['onde fica?', '14:05'], ['aceita cartão?', '14:05'], ['oi??', '14:11']]), sticker: '47ª vez hoje…', stickerLeft: 70 },
  { type: 'list', bg: 'light', title: 'As perguntas|de [todo dia:]', items: ['Quanto custa?', 'Atende sábado?', 'Tem foto do trabalho?', 'Onde fica? Aceita cartão?'], listTop: 560, body: 'Tudo isso cabe <strong>num link só.</strong>', bodyTop: 1150 },
  { type: 'photoDark', bg: 'navy', title: 'Um link que|responde [tudo.]', img: MO('advocacia') },
  { type: 'cta', bg: 'orange', title: 'Seu WhatsApp|é pra *fechar|negócio.*', size: 100, top: 240, body: 'Eu monto o site com tudo o que o seu cliente pergunta. <strong>Você só manda o link.</strong>', bodyTop: 660, btnTop: 870, peek: { phones: [MO('cafe'), MO('ligia'), MO('odonto')], top: 1060 } },
]},
{ folder: '07 - Site e caro (carrossel)', slides: [
  { type: 'lapCover', photo: 'photo-1779444480588-77001f36871b', quad: '20,400 752,378 826,852 62,930', screen: '<h1>Site é|[caro?]</h1><span>Depende do que você compara.</span>', body: 'Arrasta pro lado e faz a conta com a gente.' },
  { type: 'edit', bg: 'light', photo: 'photo-1508161773455-3ada8ed2bbec', top: 430, title: 'Panfleto, anúncio|e impulsionamento|funcionam enquanto|[você paga.]', body: 'No dia em que o pagamento para, eles param junto.' },
  { type: 'cine', photo: 'photo-1590501949668-2442efd4d3d7', filter: 'brightness(2.1) contrast(1.15) url(#duo)', pos: '60% 60%', top: 230, shade: 'linear-gradient(180deg,rgba(4,20,30,.92) 0%,rgba(4,20,30,.55) 38%,rgba(4,20,30,0) 62%)', html: '<h2 style="font-size:70px">Enquanto isso,|o cliente pesquisa|*às onze da noite.*</h2><p>E encontra o seu site no ar, com serviços, preços e WhatsApp à vista.</p>' },
  { type: 'lineBox', top: 220, lineTop: 480, lineH: 150, lead: 'Depois que o site sobe, ele <b>continua no ar.</b> E o nosso time segue cuidando das atualizações quando você precisa.', small: 'O resultado é um site que', title: 'trabalha|[muito depois]|do dia em que|foi pago.' },
  { type: 'cine', bg: 'light', ink: true, filter: 'brightness(1.75) contrast(.9) url(#duo)', shade: 'rgba(255,244,226,.35)', photo: 'photo-1521811628991-7a3ea581f7d1', top: 330, html: '<p style="margin:0 0 30px">Quer saber quanto custa o seu?</p><h2 style="font-size:116px">Manda|[SITE] no|direct.</h2><p>A gente te passa um orçamento sem compromisso.</p>' },
]},
{ folder: '08 - Checklist (post)', slides: [
  { type: 'list', bg: 'navy', title: 'Seu primeiro|site precisa|[ter isso:]', size: 86, top: 180, check: true, items: ['Botão de WhatsApp', 'Funciona bem no celular', 'Seus serviços explicados', 'Fotos do seu trabalho', 'Endereço e horários'], listTop: 490, body: 'Salva pra quando <strong>for fazer o seu.</strong>', bodyTop: 1240 },
]},
{ folder: '09 - Link na bio (post)', slides: [
  { type: 'versus', bg: 'navy', title: 'Lista de links|ou [site próprio?]', size: 88, left: MO('linklist'), right: MO('chales'), leftTag: 'Lista de links', rightTag: 'Site próprio ✓' },
]},
{ folder: '10 - WhatsApp com mensagem pronta (post)', slides: [
  { type: 'waZoom', bg: 'light', title: 'Um toque e a|mensagem já|está [pronta.]', size: 86, btn: 'Agendar pelo WhatsApp', btnTop: 520, btnSize: 50, btnLeft: 90, curLeft: 890, msg: 'Olá! Vi o seu site e quero agendar um horário.', inTop: 860, tip: 'Nos sites que a gente faz, o cliente só aperta enviar.' },
]},
{ folder: '11 - Capas dos destaques', hl: [
  ['1 - Sobre', SYMI, '#FF6D04'],
  ['2 - Projetos', `<svg viewBox="0 0 24 24" fill="none" stroke="#04141E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="15" rx="2.5"/><path d="M3 8.5h18"/><circle cx="6" cy="6.3" r=".6" fill="#04141E"/><circle cx="8.2" cy="6.3" r=".6" fill="#04141E"/></svg>`, '#64DBE8'],
  ['3 - Como funciona', `<svg viewBox="0 0 24 24" fill="none" stroke="#04141E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h10M4 12h16M4 18h7"/><circle cx="18" cy="6" r="2"/><circle cx="15" cy="18" r="2"/></svg>`, '#FFF4E2'],
  ['4 - Orcamento', `<svg viewBox="0 0 24 24" fill="none" stroke="#04141E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/></svg>`, '#FF6D04'],
  ['5 - Contato', `<svg viewBox="0 0 24 24" fill="none" stroke="#04141E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.1A8 8 0 1 1 20 11.5z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.6-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2z" fill="#04141E" stroke="none"/></svg>`, '#64DBE8'],
]},
{ folder: '13 - Seu trabalho e bom (carrossel)', slides: [
  { type: 'photoLaptop', bg: 'navy', screen: '<div class="l1">Seu trabalho<br>é bom.</div><div class="l2">Seu site<br><em>mostra isso?</em></div>' },
  { type: 'inset', bg: 'light', title: 'O site é a|sua *fachada*|na internet.', size: 96, top: 220, imgTop: 660, photo: 'photo-1775743093104-d8e53e5ed250', body: 'É ele que mostra <strong>o nível do seu negócio</strong> antes mesmo de você falar qualquer coisa.', bodyTop: 690 },
  { type: 'text', bg: 'navy', title: 'Quando a sua|presença online|*não acompanha*|o que você|entrega,', size: 84, top: 330, body: 'você perde autoridade e <strong>os clientes que buscam confiança.</strong>', bodyTop: 930, bodyRight: 70, bodySize: 58 },
  { type: 'manifesto', bg: 'navy', body: 'Por isso, cada projeto da OctoMaker começa entendendo <strong>o seu negócio, o seu diferencial e o seu cliente</strong> antes de qualquer layout.', top: 250, lineTop: 700, lineH: 150, box: '<small>O resultado é um site</small>com a <em>sua cara,</em> que mostra o seu valor.' },
  { type: 'cta', bg: 'orange', title: 'Site não é sobre|o que você vê.|É sobre o que|o cliente [sente.]', size: 90, top: 330, body: 'Manda <strong>SITE</strong> no direct e vamos mostrar o nível do seu trabalho.', bodyTop: 860, btnTop: 1060 },
]},
{ folder: '14 - Seu cliente pesquisa seu nome (carrossel)', slides: [
  { type: 'phone', bg: 'orange', title: 'Seu|cliente|*pesquisa*|o seu|nome.', size: 136, img: MO('google-seunome'), sticker: '🔍 antes de te chamar', phoneLeft: 600, phoneTop: 620, phoneW: 400, rot: 8 },
  { type: 'photoDark', bg: 'navy', title: 'E o que ele|[encontra?]', size: 96, img: MO('google-eixo') },
  { type: 'bubbles', bg: 'light', title: 'Em poucos segundos,|ele já forma uma|[opinião:]', size: 76, items: ['“Parece confiável?”', '“Entende do assunto?”', '“É referência na área?”'], listTop: 640, gap: 220, img: MO('eixo'), phoneTop: 600 },
  { type: 'versus', bg: 'navy', title: 'Mesmo serviço.|[Qual você chama?]', size: 84, left: MO('linklist-eixo'), right: MO('eixo'), leftTag: 'Só um link', rightTag: 'Site próprio ✓' },
  { type: 'strike', bg: 'orange', title: 'Seu site não|substitui:', items: ['a sua experiência', 'a sua reputação', 'o seu trabalho'], strikeColor: '#FFF4E2', listTop: 520, body: 'Mas ele faz uma coisa importante: <strong>mostra tudo isso.</strong>', bodyTop: 960 },
  { type: 'cta', bg: 'navy', title: 'Você já|construiu a sua|[reputação.]', size: 100, top: 230, body: 'Agora o seu site precisa <strong>estar à altura dela.</strong>', bodyTop: 640, btnTop: 800, peek: { phones: [MO('google-eixo'), MO('eixo'), MO('eixo-servicos')], top: 1000 } },
]},
{ folder: '15 - 3 sinais (carrossel)', slides: [
  { type: 'phone', bg: 'orange', title: '3 sinais|de que já|passou da|*hora.*', size: 128, img: MO('lock-hora'), sticker: '⏰ de ter um site', phoneLeft: 590, phoneTop: 640, phoneW: 410, rot: 8 },
  { type: 'number', bg: 'navy', n: '01', title: 'Só te acham|pelo [Instagram.]', size: 90, body: 'Se a conta cair amanhã, <strong>a sua vitrine some junto.</strong> Um site é um endereço que é só seu.', bodyTop: 700, peek: { phones: [MO('ig-fora')], top: 960 } },
  { type: 'number', bg: 'light', n: '02', title: 'Te chamam e|[somem.]', size: 96, body: 'Perguntam no WhatsApp e não voltam. Muitas vezes falta <strong>confiança pra fechar</strong>, e um site bem feito mostra que o seu negócio é sério.', bodyTop: 700, peek: { chat: [['Oi! Quanto custa?', '14:02'], ['Oi! Depende do que você precisa, te explico 😊', '14:05', true], ['Ah, vou pensar e te falo', '14:20']], name: 'Cliente novo', top: 960 } },
  { type: 'number', bg: 'orange', n: '03', title: 'Responde tudo|[na mão.]', size: 92, body: 'Valor, horário, endereço… <strong>o site responde antes</strong> e você só fecha negócio.', bodyTop: 700, peek: { chat: [['Qual o valor?', '09:01'], ['Atende sábado?', '09:14'], ['Onde fica?', '10:32'], ['Qual o valor?', '11:05']], name: 'Mensagens', top: 960 } },
  { type: 'cta', bg: 'navy', title: 'Se identificou|com [algum?]', size: 104, top: 240, body: 'É hora de dar o próximo passo. Manda <strong>SITE</strong> no direct.', bodyTop: 640, btnTop: 820, peek: { chat: [['Oi! Me identifiquei com o post 😅', '18:40'], ['Bora resolver isso! Me conta do seu negócio?', '18:41', true]], name: 'OctoMaker', top: 1020, rot: 4 } },
]},
{ folder: '16 - Posicionamento (carrossel)', slides: [
  { type: 'photoCard', bg: 'navy', photo: 'photo-1781888698628-4ad7bd799185', title: 'Como um site|*transforma*|o seu|[posicionamento.]', size: 54, top: 860, cardW: 650, img: MO('clara'), phoneLeft: 730, phoneTop: 600, phoneW: 330, rot: 8 },
  { type: 'bubbles', bg: 'light', title: 'Ter um site faz|o cliente [pensar:]', size: 84, items: ['“Posso confiar.”', '“Essa pessoa é séria.”', '“Ela sabe o que faz.”'], listTop: 560, gap: 200, img: MO('clara'), phoneTop: 560, note: 'A percepção muda <strong>antes mesmo</strong> de ele falar com você.', noteTop: 1190 },
  { type: 'list', bg: 'orange', title: 'Seu site pode|[mostrar:]', size: 100, check: true, items: ['Serviços', 'Projetos', 'Depoimentos', 'Experiência'], listTop: 540, img: MO('clara-proj'), phoneTop: 500, body: 'O cliente <strong>decide antes</strong><br>de falar com você.', bodyTop: 1180 },
  { type: 'pills', bg: 'navy', a: 'Você pode continuar|dependendo só das|redes sociais…', b: '…ou ter um|site que|[trabalha por você.]' },
  { type: 'cta', bg: 'orange', title: 'Se você não|decidir hoje…', size: 110, top: 220, body: '…vai continuar <strong>no mesmo lugar amanhã.</strong>', bodyTop: 500, btnTop: 700, peek: { phones: [MO('clara'), MO('clara-proj')], top: 920 } },
]},
];
})()