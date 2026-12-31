export const APP = 'https://app.clickzz.com.br';
export const LINKS = {
  login: `${APP}/login`,
  signup: `${APP}/login`,
  terms: `${APP}/termos-de-uso`,
  privacy: `${APP}/politica-de-privacidade`,
  mcp: `${APP}/ajuda/mcp`,
};

export type FilmId = 'clique' | 'toque' | 'quase' | 'manha' | 'dono' | 'dados' | 'moeda';
export type AnswerId = 'lado' | 'costas' | 'brucos';

/** O produto que a página acompanha do começo ao fim: uma loja de exemplo que vende travesseiro. */
export const PRODUCT = { shop: 'Loja Bom Sono', name: 'Travesseiro ajustável', price: 189.9 };

export const QUESTION = 'Como você dorme?';
/** Cada resposta do quiz leva a uma versão da página. */
export const ANSWERS: { id: AnswerId; label: string; title: string; text: string; fit: string }[] = [
  {
    id: 'lado',
    label: 'De lado',
    title: 'O vão entre o ombro e a cabeça, enfim preenchido.',
    text: 'Quem dorme de lado precisa de altura. Este chega com as três camadas.',
    fit: 'Três camadas, perfil alto',
  },
  {
    id: 'costas',
    label: 'De barriga para cima',
    title: 'A cabeça apoiada. O pescoço reto.',
    text: 'Alto demais empurra o queixo. Tire uma camada e durma na medida.',
    fit: 'Duas camadas, perfil médio',
  },
  {
    id: 'brucos',
    label: 'De bruços',
    title: 'Baixinho, para o pescoço não dobrar.',
    text: 'De bruços, travesseiro alto é briga. Use só uma camada, bem fina.',
    fit: 'Uma camada, perfil baixo',
  },
];

/** A noite da Marina, do clique ao pedido. Cada cena mostra o recurso na hora em que ele trabalha. */
export type ScreenId = 'ad' | 'quiz' | 'page' | 'popup' | 'order';
export const SCENES: { film: FilmId; screen: ScreenId; when: string; tool: string; title: string; body: string }[] = [
  {
    film: 'clique',
    screen: 'ad',
    when: '23h47',
    tool: 'Anúncio',
    title: 'Ela toca no anúncio.',
    body: 'O clique já foi cobrado. A partir daqui, você tem poucos segundos para ela sentir que chegou ao lugar certo.',
  },
  {
    film: 'toque',
    screen: 'quiz',
    when: '23h48',
    tool: 'Quiz',
    title: 'O quiz pergunta como ela dorme.',
    body: 'Em vez de empurrar um catálogo, uma pergunta fácil. Ela responde e já se vê dentro da oferta.',
  },
  {
    film: 'toque',
    screen: 'page',
    when: '23h49',
    tool: 'Página de venda',
    title: 'A página fala só com ela.',
    body: 'Marina dorme de lado. O título, a foto e a altura do travesseiro que aparecem são para quem dorme de lado.',
  },
  {
    film: 'quase',
    screen: 'popup',
    when: '23h52',
    tool: 'Exit Popup',
    title: 'Ela ia sair. O popup dá um motivo para ficar.',
    body: 'Quando o visitante faz menção de ir embora, o Exit Popup responde à dúvida que faltava. No caso dela, o medo de não se adaptar.',
  },
  {
    film: 'manha',
    screen: 'order',
    when: 'Sexta-feira, 7h10',
    tool: 'Pedido',
    title: 'O clique virou cliente.',
    body: 'O mesmo clique que todo mundo compra. Só que, desta vez, cada passo depois dele tinha um porquê.',
  },
];

/** Quando usar cada tipo de projeto, sempre na mesma loja. */
export const USES: { moment: string; tool: string; how: string; detail: string; img: string; /** Ponto horizontal que não pode sair do recorte. */ focus: number; alt: string }[] = [
  {
    moment: 'Já sabe o que quer',
    tool: 'Página de venda',
    how: 'Quem buscou “travesseiro ajustável” não precisa de rodeio. Mostre como a camada sai, o preço e o botão.',
    detail: 'A IA escreve, cria as imagens e monta. Você publica no seu domínio.',
    img: 'camada',
    focus: 50,
    alt: 'Mãos retirando uma camada de espuma do travesseiro ajustável',
  },
  {
    moment: 'Está em dúvida entre opções',
    tool: 'Quiz',
    how: 'Três perguntas descobrem como a pessoa dorme e recomendam a altura certa, em vez de deixá-la escolher sozinha.',
    detail: 'Cada resposta pode abrir um caminho diferente, com texto e oferta próprios.',
    img: 'costas',
    focus: 38,
    alt: 'Homem dormindo de barriga para cima no travesseiro',
  },
  {
    moment: 'Está quase saindo',
    tool: 'Exit Popup',
    how: '“E se eu não me adaptar?” Antes que ela feche a página, o popup conta que dá para testar por 30 noites.',
    detail: 'Aparece na tentativa de saída, em páginas e quizzes, já com o visual do projeto.',
    img: 'quase',
    focus: 88,
    alt: 'Mulher na cama, à noite, desviando o olhar do celular',
  },
  {
    moment: 'Prefere conversar antes',
    tool: 'Tracker de WhatsApp',
    how: 'Ela quer perguntar do frete. O link abre o WhatsApp da loja e você continua sabendo de qual anúncio ela veio.',
    detail: 'Registra a visita, dispara os seus pixels e identifica cada conversa com um código.',
    img: 'toque',
    focus: 78,
    alt: 'Mulher sorrindo enquanto digita no celular',
  },
  {
    moment: 'Precisa se apresentar primeiro',
    tool: 'Formulário',
    how: 'A loja procura revendedoras. Uma pergunta por tela, e você fica sabendo até de quem parou no meio.',
    detail: 'Serve para mentoria, vaga, pesquisa e qualquer venda que começa por conhecer a pessoa.',
    img: 'revenda',
    focus: 62,
    alt: 'Revendedora respondendo pelo celular ao lado de caixas e travesseiros',
  },
  {
    moment: 'Quer aprender antes de comprar',
    tool: 'E-book',
    how: '“Sete noites para dormir melhor” entra como brinde no kit, ou como isca para quem ainda não está pronto.',
    detail: 'Você aprova o sumário e o texto. A IA diagrama as páginas e entrega em PDF.',
    img: 'ebook',
    focus: 42,
    alt: 'Tablet com a capa de um e-book sobre sono, apoiado no travesseiro',
  },
  {
    moment: 'Está assistindo a você ao vivo',
    tool: 'Apresentação',
    how: 'Na live sobre sono, os slides conduzem do problema até a oferta, com notas para você não se perder.',
    detail: 'Sai em PDF ou em HTML, com animações e modo de apresentar em tela cheia.',
    img: 'aula',
    focus: 52,
    alt: 'Empreendedora apresentando uma aula ao vivo em um estúdio pequeno',
  },
];

export const VERSUS = [
  ['Colocar no ar', 'Contratar designer, redator e programador, ou lutar com um editor em branco.', 'Você conta o que vende. A IA escreve, ilustra e monta.'],
  ['Falar com cada público', 'Uma página igual para todos, porque fazer outra dá trabalho.', 'Um quiz separa os públicos e leva cada um para a sua versão.'],
  ['Descobrir o problema', 'Trocar a cor do botão e torcer.', 'O mapa de calor mostra onde as pessoas param, e a IA explica o motivo.'],
  ['Testar uma melhoria', 'Refazer a página e apostar tudo nela.', 'A versão nova disputa com a antiga, metade das visitas para cada uma.'],
] as const;

export type Cycle = 'monthly' | 'yearly';
/** Espelho da tabela `plans` do app (dez/2026). Mudou lá, muda aqui. O id vai no link do checkout. */
export const PLANS = [
  {
    id: null,
    name: 'Gratuito',
    tagline: 'Para criar e publicar o primeiro projeto',
    monthly: 0,
    yearly: 0,
    coins: ['10 moedas de boas-vindas', '10 moedas de boas-vindas'],
    items: ['1 projeto', '500 contatos', '100 MB para as suas mídias'],
  },
  {
    id: '7bd033b9-3410-4bcf-b3cc-6cd1cbfa3110',
    name: 'Starter',
    tagline: 'Para quem anuncia todo mês',
    monthly: 97,
    yearly: 697,
    coins: ['50 moedas por mês', '600 moedas no ano'],
    items: ['5 projetos', '5.000 contatos', '250 MB para as suas mídias'],
  },
  {
    id: 'f4e5b148-7f26-466b-9b1f-10188cdae305',
    name: 'Advanced',
    tagline: 'Para quem tem várias ofertas no ar',
    monthly: 497,
    yearly: 3997,
    coins: ['250 moedas por mês', '3.000 moedas no ano'],
    items: ['50 projetos', '50.000 contatos', '5 GB para as suas mídias'],
  },
];

/** Custos reais do app em dez/2026 (coinPricing.ts, editPricing.ts, pageDiagnosis.ts e mcp). Mudou no app, muda aqui. */
export const COIN_COSTS = [
  ['Etapa de quiz', '1'],
  ['Seção de página', 'de 2 a 4'],
  ['Imagem criada pela IA', '1'],
  ['Exit Popup', '1'],
  ['Mudança pedida no chat', 'de 1 a 12'],
  ['Diagnóstico da página', '2'],
];
export const COIN_FREE = [
  'Montar quizzes e páginas do zero, bloco a bloco',
  'Trocar textos, cores e fotos na mão',
  'Publicar e usar o seu domínio',
  'Mapa de calor, visitas e leads',
  'Testes A/B',
];
/** O caminho da Marina com as 50 moedas do Starter. A primeira linha é a entrada do mês. */
export const COIN_LEDGER: [string, number][] = [
  ['Plano Starter, todo mês', 50],
  ['Quiz com 6 etapas', -6],
  ['Página de 6 seções, acabamento rico', -18],
  ['5 imagens', -5],
  ['Exit Popup com imagem', -2],
  ['Diagnóstico da página', -2],
];
export const COIN_PACKS: [number, number][] = [
  [100, 97],
  [300, 247],
  [500, 397],
];

export const FAQ = [
  ['Preciso saber de design ou programação?', 'Não. Você descreve o que vende e a IA monta. Para ajustar, clique no texto e escreva por cima, ou peça a mudança no chat.'],
  ['Quanto tempo leva para ficar pronto?', 'Um quiz ou uma página costuma ficar pronto em minutos. Você acompanha as seções aparecendo na tela. Quanto mais seções e imagens, mais tempo leva.'],
  ['Dá para fazer algo com a conta grátis?', 'Dá. As 10 moedas de boas-vindas pagam um quiz de até 10 etapas ou uma página curta feita pela IA. E montar do zero, sem IA, não gasta moedas.'],
  ['Posso usar o meu domínio?', 'Pode. Você cadastra o domínio uma vez e escolhe quais projetos usam. O app mostra o passo a passo para cada provedor.'],
  ['Funciona com os meus anúncios?', 'Funciona. Você instala os pixels da Meta e do TikTok ou o Google Tag Manager em cada projeto e acompanha as conversões da página.'],
  ['As moedas expiram?', 'As do plano se renovam a cada ciclo e não acumulam. As que você compra à parte não expiram.'],
  ['A Clickzz cria a minha oferta?', 'Ela monta a página a partir do que você contar. Se quiser a oferta pronta, com argumentos e objeções, crie na Brainzz e importe com um clique.'],
] as const;
