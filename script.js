/* Ribeiro & Silva Advogados — interações da proposta */
(() => {
  'use strict';

  const WHATSAPP = '5561984551107';
  const CHAVE_ATENDIMENTO = 'rs-atendimento';
  const reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* =========================================================
     CABEÇALHO, PROGRESSO E BOTÃO FLUTUANTE
     ========================================================= */
  const topo = $('#topo');
  const barra = $('#progresso');
  const botaoFlutuante = $('.wpp-flutuante');
  let ultimoY = window.scrollY;

  function aoRolar() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    topo.classList.toggle('is-solido', y > 40);
    // esconde ao descer, mostra ao subir (nunca com o menu aberto)
    if (!topo.classList.contains('menu-aberto')) {
      topo.classList.toggle('is-escondido', y > 500 && y > ultimoY + 4);
      if (y < ultimoY - 4) topo.classList.remove('is-escondido');
    }
    barra.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
    botaoFlutuante.classList.toggle('is-visivel', y > window.innerHeight * 0.55);
    ultimoY = y;
  }
  aoRolar();
  window.addEventListener('scroll', aoRolar, { passive: true });

  const toggle = $('#menuToggle');
  const menu = $('#menu');
  const fechaMenu = () => {
    toggle.setAttribute('aria-expanded', 'false');
    menu.classList.remove('is-aberto');
    topo.classList.remove('menu-aberto');
  };
  toggle.addEventListener('click', () => {
    const aberto = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!aberto));
    menu.classList.toggle('is-aberto', !aberto);
    topo.classList.toggle('menu-aberto', !aberto);
    topo.classList.remove('is-escondido');
  });
  $$('a', menu).forEach(a => a.addEventListener('click', fechaMenu));

  /* =========================================================
     HERO: RIPADO (PERSIANA) + TÍTULO PALAVRA POR PALAVRA
     ========================================================= */
  const ripado = $('#ripado');
  if (ripado && !reduzMovimento) {
    const n = window.innerWidth < 600 ? 9 : 16;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < n; i++) {
      const r = document.createElement('span');
      r.className = 'ripa';
      r.style.setProperty('--i', Math.abs(i - (n - 1) / 2).toFixed(1)); // abre do centro para fora
      frag.appendChild(r);
    }
    ripado.appendChild(frag);
    setTimeout(() => ripado.remove(), 3200);
  }

  // divide um título em palavras com máscara
  function divide(el, passo = 55, atraso = 0) {
    if (el.dataset.dividido) return;
    const palavras = el.textContent.trim().split(/\s+/);
    el.setAttribute('aria-label', el.textContent.trim());
    el.textContent = '';
    palavras.forEach((p, i) => {
      const caixa = document.createElement('span');
      caixa.className = 'palavra';
      caixa.setAttribute('aria-hidden', 'true');
      const dentro = document.createElement('span');
      dentro.textContent = p;
      dentro.style.setProperty('--d', `${atraso + i * passo}ms`);
      caixa.appendChild(dentro);
      el.appendChild(caixa);
      if (i < palavras.length - 1) el.appendChild(document.createTextNode(' '));
    });
    el.dataset.dividido = '1';
  }

  const tituloHero = $('.hero__titulo');
  if (!reduzMovimento) {
    divide(tituloHero, 85, 950);
    requestAnimationFrame(() => requestAnimationFrame(() => tituloHero.classList.add('in', 'palavras')));
  }

  /* ---------- Régua de anos ---------- */
  const regua = $('#regua');
  if (regua) {
    const fim = new Date().getFullYear();
    const inicio = fim - 45;
    const frag = document.createDocumentFragment();
    for (let ano = inicio; ano <= fim; ano++) {
      const t = document.createElement('span');
      t.className = 'tick';
      t.style.setProperty('--i', ano - inicio);
      if (ano === fim) {
        t.classList.add('tick--hoje');
        t.innerHTML = '<span>hoje</span>';
      } else if (ano % 5 === 0) {
        t.classList.add('tick--5');
        if (ano % 10 === 0) t.classList.add('tick--10');
        t.innerHTML = `<span>${ano}</span>`;
      }
      frag.appendChild(t);
    }
    regua.appendChild(frag);
  }

  /* =========================================================
     SELETOR DE SITUAÇÕES
     ========================================================= */
  const img = (id, w = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

  const SITUACOES = [
    {
      key: 'aposentar',
      frase: 'Quero me aposentar',
      titulo: 'Aposentadoria no momento certo',
      texto: 'Analisamos todo o seu histórico de contribuições e as regras de transição para descobrir quando você pode se aposentar e qual opção paga mais.',
      foto: img('photo-1625690987114-86f5af994b49'),
      alt: 'Casal de idosos caminhando abraçado',
      beneficios: [
        ['Aposentadoria por idade, urbana ou rural', 'Para se aposentar com segurança, conferindo cada vínculo do CNIS.'],
        ['Aposentadoria por tempo de contribuição', 'Para quem começou a trabalhar antes das reformas e pode usar as regras de transição.'],
        ['Aposentadoria de servidor público', 'Respeitando as particularidades do regime próprio.'],
        ['Planejamento previdenciário', 'Estratégia para escolher o melhor momento e o melhor valor.']
      ]
    },
    {
      key: 'doenca',
      frase: 'Fiquei doente ou sofri um acidente',
      titulo: 'Proteção quando o corpo pede pausa',
      texto: 'Se uma doença ou um acidente impede você de trabalhar, o INSS tem benefícios para garantir sua renda. A perícia é decisiva, e preparamos você para ela.',
      foto: img('photo-1600531105235-7a82db92fc46'),
      alt: 'Mão enfaixada apoiada sobre a mesa',
      beneficios: [
        ['Auxílio-doença', 'Para afastamentos temporários por problema de saúde.'],
        ['Aposentadoria por invalidez', 'Quando a incapacidade para o trabalho é permanente.'],
        ['Auxílio-acidente', 'Para quem ficou com limitações depois de um acidente.']
      ]
    },
    {
      key: 'especial',
      frase: 'Trabalho exposto a risco ou insalubridade',
      titulo: 'Seu tempo de risco vale mais',
      texto: 'Quem trabalhou com ruído, calor, produtos químicos, eletricidade ou outros agentes nocivos pode ter direito a se aposentar antes, desde que comprove essa exposição.',
      foto: img('photo-1455165814004-1126a7199f9b'),
      alt: 'Soldador trabalhando com equipamento de proteção',
      beneficios: [
        ['Aposentadoria especial', 'Para atividades de risco ou insalubres, com regras próprias de tempo.'],
        ['Conversão de tempo especial', 'Aproveita períodos especiais para antecipar outras aposentadorias.'],
        ['Análise de PPP e laudos', 'Conferimos se os documentos da empresa provam a exposição.']
      ]
    },
    {
      key: 'bpc',
      frase: 'Tenho deficiência ou mais de 65 anos e pouca renda',
      titulo: 'Um salário mínimo garantido por lei',
      texto: 'O BPC/LOAS protege pessoas idosas e pessoas com deficiência em situação de vulnerabilidade, mesmo que nunca tenham contribuído para o INSS.',
      foto: img('photo-1756312178561-ac1c3eda3088'),
      alt: 'Mulher sorrindo sentada em cadeira de rodas dentro de casa',
      beneficios: [
        ['Benefício assistencial (BPC/LOAS)', 'Para pessoas com deficiência ou com mais de 65 anos e baixa renda familiar.'],
        ['Aposentadoria da pessoa com deficiência', 'Para quem contribuiu: pode se aposentar até 10 anos mais cedo.']
      ]
    },
    {
      key: 'pensao',
      frase: 'Perdi alguém da família',
      titulo: 'Amparo para quem fica',
      texto: 'Num momento de luto, a última coisa que a família precisa é de burocracia. Cuidamos do pedido de pensão por morte, inclusive em casos de união estável.',
      foto: img('photo-1627752885954-e6956866dcbf'),
      alt: 'Mãos de uma pessoa idosa com aliança dourada apoiadas numa bengala',
      beneficios: [
        ['Pensão por morte', 'Para dependentes de quem era segurado do INSS ou já aposentado.'],
        ['Reconhecimento de união estável', 'Para garantir a pensão a companheiros e companheiras.']
      ]
    },
    {
      key: 'rural',
      frase: 'Trabalhei na roça',
      titulo: 'A vida no campo também conta',
      texto: 'Trabalhador e trabalhadora rural podem se aposentar mais cedo. O segredo está em reunir as provas certas do trabalho no campo.',
      foto: img('photo-1788799393065-0cc6bfd96836'),
      alt: 'Pessoa de chapéu de palha trabalhando em um campo verde',
      beneficios: [
        ['Aposentadoria rural', 'Com idade reduzida para quem trabalhou no campo.'],
        ['Verificação de documentos rurais', 'Analisamos as provas e as condições do seu caso antes do pedido.']
      ]
    },
    {
      key: 'maternidade',
      frase: 'Vou ter ou adotei um filho',
      titulo: 'Tempo para cuidar de quem chegou',
      texto: 'O salário-maternidade vale para mães biológicas e adotantes e, em casos específicos, para pais. Inclusive para quem está desempregada ou é autônoma.',
      foto: img('photo-1535571393765-ea44927160be'),
      alt: 'Mulher segurando um bebê no colo',
      beneficios: [
        ['Salário-maternidade', 'Para seguradas do INSS, mães biológicas e adotantes.'],
        ['Casos especiais', 'Pais, desempregadas e contribuintes individuais também podem ter direito.']
      ]
    },
    {
      key: 'negado',
      frase: 'O INSS negou ou cortou meu benefício',
      titulo: 'Uma negativa não é a palavra final',
      texto: 'Analisamos a carta do INSS, descobrimos o motivo da negativa ou do corte e escolhemos o caminho mais rápido para reverter.',
      foto: img('photo-1450101499163-c8848c66ca85'),
      alt: 'Pessoa escrevendo e conferindo documentos sobre a mesa',
      beneficios: [
        ['Recurso administrativo', 'Prazo de 30 dias a partir da ciência da decisão.'],
        ['Ação judicial', 'Quando o caminho administrativo não resolve.'],
        ['Revisão de benefício', 'Corrige erros de cálculo para aumentar o valor que você recebe.']
      ]
    }
  ];

  const lista = $('#listaSituacoes');
  const painelImg = $('#painelImg');
  const painelCorpo = $('.painel__corpo');
  let atual = 0;

  SITUACOES.forEach((s, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'sit';
    b.id = `sit-${s.key}`;
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-controls', 'painelSituacao');
    b.textContent = s.frase;
    b.addEventListener('click', () => mostra(i, true));
    lista.appendChild(b);
    const pre = new Image(); pre.src = s.foto; // pré-carrega
  });

  lista.addEventListener('keydown', e => {
    const passo = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (e.key === 'Home') { e.preventDefault(); mostra(0, true, true); }
    else if (e.key === 'End') { e.preventDefault(); mostra(SITUACOES.length - 1, true, true); }
    else if (passo) { e.preventDefault(); mostra((atual + passo + SITUACOES.length) % SITUACOES.length, true, true); }
  });

  function mostra(i, animar = false, foco = false) {
    atual = i;
    const s = SITUACOES[i];
    $$('.sit', lista).forEach((b, j) => {
      b.setAttribute('aria-selected', String(j === i));
      b.tabIndex = j === i ? 0 : -1;
    });
    if (foco) $$('.sit', lista)[i].focus();
    $('#painelSituacao').setAttribute('aria-labelledby', `sit-${s.key}`);

    painelImg.src = s.foto;
    painelImg.alt = s.alt;
    $('#painelTitulo').textContent = s.titulo;
    $('#painelTexto').textContent = s.texto;
    $('#painelBeneficios').innerHTML = s.beneficios
      .map(([n, d], k) => `<li style="--k:${k}"><strong>${n}</strong><span>${d}</span></li>`).join('');
    $('#painelCta').dataset.situacao = s.key;

    if (animar && !reduzMovimento) {
      [painelImg, painelCorpo].forEach(el => {
        el.classList.remove('troca'); void el.offsetWidth; el.classList.add('troca');
      });
    }
  }
  mostra(0);
  $('#painelCta').addEventListener('click', e => abreModal(e.currentTarget.dataset.situacao));

  /* =========================================================
     REVELAÇÕES AO ROLAR A PÁGINA
     ========================================================= */
  // 1. títulos palavra por palavra
  $$('.titulo-2').forEach(t => {
    if (!reduzMovimento) divide(t, 60);
    t.dataset.revela = '';
  });
  // 2. textos e blocos que sobem
  const sobe = [
    '.cabeca .lead', '.escritorio__texto > p', '.lideranca .lead', '.missao', '.lideranca__texto > .btn', '.seletor__outro', '.negado__texto > p', '.negado__texto > .btn',
    '.seletor__painel', '.golpe', '.depoimento blockquote', '.depoimento figcaption', '.depoimento .link-ouro',
    '.artigos__mais', '.visita__acoes', '.mapa', '.rodape__grid > *', '.regua'
  ];
  $$(sobe.join(',')).forEach((el, i) => {
    el.classList.add('sobe');
    el.dataset.revela = '';
  });
  // atraso escalonado entre irmãos próximos
  $$('.escritorio__texto > p.sobe, .negado__texto > .sobe, .depoimento > .sobe, .lideranca__texto > .sobe').forEach((el, i, arr) => {
    const irmaos = [...el.parentElement.children].filter(c => c.classList.contains('sobe'));
    el.style.setProperty('--d', `${irmaos.indexOf(el) * 110}ms`);
  });
  // 3. listas em cascata
  $$('.seletor__lista, .etapas, .lista-artigos, .contatos, .negado__caminhos, .socios, .numeros, .rodape__redes').forEach(l => {
    l.classList.add('cascata');
    l.dataset.revela = '';
    [...l.children].forEach((c, k) => c.style.setProperty('--k', k));
  });
  // 4. fotos com cortina de ripas
  $$('.socio img, .foto-alta img, .foto-baixa img').forEach(im => {
    const m = document.createElement('span');
    m.className = 'midia';
    im.parentNode.insertBefore(m, im);
    m.appendChild(im);
    const c = document.createElement('span');
    c.className = 'cortina';
    c.setAttribute('aria-hidden', 'true');
    for (let k = 0; k < 7; k++) { const r = document.createElement('i'); r.style.setProperty('--k', k); c.appendChild(r); }
    m.appendChild(c);
    m.dataset.revela = '';
  });

  // a lista de situações é criada pelo script: aplica o --k depois
  [...lista.children].forEach((c, k) => c.style.setProperty('--k', k));

  const revelar = el => {
    el.classList.add('in');
    if (el.id === 'etapas') el.classList.add('is-visivel');
    if (el.classList.contains('numeros')) contaNumeros(el);
  };

  if (reduzMovimento || !('IntersectionObserver' in window)) {
    $$('[data-revela]').forEach(revelar);
  } else {
    const io = new IntersectionObserver(ents => {
      ents.forEach(en => {
        if (en.isIntersecting) { revelar(en.target); io.unobserve(en.target); }
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -6% 0px' });
    $$('[data-revela]').forEach(el => io.observe(el));
  }

  /* ---------- Contadores ---------- */
  function contaNumeros(bloco) {
    $$('[data-conta]', bloco).forEach((el, i) => {
      const alvo = parseFloat(el.dataset.conta);
      const casas = parseInt(el.dataset.casas || '0', 10);
      const fmt = v => v.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
      if (reduzMovimento) { el.textContent = fmt(alvo); return; }
      const dur = 1800, inicio = performance.now() + i * 150;
      el.textContent = fmt(0);
      const passo = agora => {
        const t = Math.min(Math.max((agora - inicio) / dur, 0), 1);
        el.textContent = fmt(alvo * (1 - Math.pow(1 - t, 4)));
        if (t < 1) requestAnimationFrame(passo);
      };
      requestAnimationFrame(passo);
    });
  }

  /* =========================================================
     PARALLAX + FAIXA QUE REAGE À ROLAGEM
     ========================================================= */
  const parallax = [
    [$('.hero__foto > img'), 0.12],
    [$('.foto-alta'), -0.05],
    [$('.foto-baixa'), 0.09],
    [$('.painel__foto img'), 0.06],
    [$('.socios .socio:nth-child(1)'), -0.04],
    [$('.socios .socio:nth-child(2)'), 0.06]
  ].filter(([el]) => el);
  const negado = $('.negado');
  const faixa = $('#faixa');
  let faixaX = 0, velocidade = 0, rolagemAnterior = window.scrollY, faixaLargura = 0;

  if (faixa) {
    // duplica o conteúdo para o laço ficar contínuo
    faixa.innerHTML += faixa.innerHTML;
    const mede = () => { faixaLargura = faixa.scrollWidth / 2; };
    mede();
    window.addEventListener('resize', mede);
    document.fonts && document.fonts.ready.then(mede);
  }

  function quadro() {
    const vh = window.innerHeight;
    parallax.forEach(([el, f]) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const desvio = (r.top + r.height / 2 - vh / 2) * f;
      el.style.translate = `0 ${desvio.toFixed(1)}px`;
    });
    if (negado) {
      const r = negado.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh) negado.style.setProperty('--rx', `${(r.top * 0.25).toFixed(1)}px`);
    }
    if (faixa && faixaLargura) {
      const y = window.scrollY;
      const delta = y - rolagemAnterior;
      rolagemAnterior = y;
      velocidade += (delta * 0.35 - velocidade) * 0.12;
      faixaX -= 0.6 + Math.abs(velocidade) * 0.9;
      if (faixaX <= -faixaLargura) faixaX += faixaLargura;
      faixa.style.transform = `translate3d(${faixaX.toFixed(2)}px,0,0) skewX(${Math.max(-8, Math.min(8, -velocidade * 0.4)).toFixed(2)}deg)`;
    }
    requestAnimationFrame(quadro);
  }
  if (!reduzMovimento) requestAnimationFrame(quadro);

  /* =========================================================
     POPUP DE QUALIFICAÇÃO → WHATSAPP
     ========================================================= */
  const modal = $('#modalWpp');
  const form = $('#formWpp');
  const etapasForm = $$('.etapa', form);
  const barras = $$('.modal__progresso span', form);
  const btnAvancar = $('#btnAvancar');
  const btnVoltar = $('#btnVoltar');
  const campoNome = $('#campoNome');
  const erroNome = $('#erroNome');
  const telaFinal = $('#telaFinal');
  const rodapeEtapas = $('#rodapeEtapas');
  const rodapeFinal = $('#rodapeFinal');
  const TOTAL = etapasForm.length;
  let passo = 1;
  let origem = null;

  const exige = { 1: ['assunto'], 2: ['inss'], 3: ['idade', 'local'], 4: ['nome'] };
  const valor = nome => {
    const el = form.elements[nome];
    return el ? (el.value || '').trim() : '';
  };
  const etapaValida = p => exige[p].every(n => valor(n));

  /* ---------- memória do atendimento (caso feche sem querer) ---------- */
  const salva = dados => { try { localStorage.setItem(CHAVE_ATENDIMENTO, JSON.stringify(dados)); } catch (e) {} };
  const carrega = () => { try { return JSON.parse(localStorage.getItem(CHAVE_ATENDIMENTO)); } catch (e) { return null; } };
  const apaga = () => { try { localStorage.removeItem(CHAVE_ATENDIMENTO); } catch (e) {} };

  function marcaFlutuante(feito) {
    botaoFlutuante.classList.toggle('feito', feito);
    $('span', botaoFlutuante).textContent = feito ? 'Voltar à conversa' : 'Fale com a equipe';
  }
  marcaFlutuante(!!carrega());

  function atualiza() {
    telaFinal.hidden = true;
    rodapeFinal.hidden = true;
    rodapeEtapas.hidden = false;
    etapasForm.forEach(f => { f.hidden = Number(f.dataset.etapa) !== passo; });
    barras.forEach((b, i) => b.classList.toggle('ok', i < passo));
    const rotulo = $('#modalPasso');
    rotulo.textContent = `Etapa ${passo} de ${TOTAL}`;
    rotulo.classList.remove('ok');
    btnVoltar.hidden = passo === 1;
    btnAvancar.textContent = passo === TOTAL ? 'Enviar e abrir o WhatsApp' : 'Continuar';
    btnAvancar.disabled = passo < TOTAL && !etapaValida(passo);
    if (passo === TOTAL) montaResumo();
  }

  function montaResumo() {
    const itens = [
      ['Assunto', valor('assunto')],
      ['No INSS', valor('inss')],
      ['Idade', valor('idade')],
      ['Mora em', valor('local')]
    ].filter(([, v]) => v);
    $('#resumo').innerHTML = `<strong>O que vamos enviar para a equipe:</strong><ul>${
      itens.map(([k, v]) => `<li>${k}: ${v}</li>`).join('')}</ul>`;
  }

  /* ---------- pré-diagnóstico ---------- */
  function diagnostico(d) {
    const sit = SITUACOES.find(s => s.key === d.key);
    const primeiroNome = d.nome.split(/\s+/)[0];
    const titulo = sit ? sit.titulo : 'Vamos entender o seu caso com calma';
    let texto = sit
      ? `${primeiroNome}, pelo que você contou, o seu caso pode envolver:`
      : `${primeiroNome}, a equipe vai ler a sua mensagem e indicar o caminho certo para o seu caso.`;
    const lista = sit ? sit.beneficios.map(([n]) => n) : [];

    const proximos = {
      'Ainda não fiz pedido': 'Próximo passo: conferir o seu CNIS e reunir os documentos antes do pedido. Isso evita negativas por falta de prova.',
      'Fiz o pedido e está em análise': 'Próximo passo: acompanhar o pedido e verificar se falta algum documento ou vínculo, antes que o INSS decida.',
      'O pedido foi negado': 'Atenção ao prazo: o recurso administrativo deve ser feito em até 30 dias da ciência da decisão. Separe a carta de indeferimento.',
      'Recebo benefício e quero revisar ou foi cortado': 'Próximo passo: analisar a carta de concessão e o cálculo do benefício para encontrar erros ou o motivo do corte.'
    };
    let proximo = proximos[d.inss] || 'Próximo passo: uma conversa rápida com a equipe para entender a sua situação.';

    const extras = [];
    if (d.key === 'aposentar' && /55|65/.test(d.idade)) extras.push('Pela sua faixa de idade, vale verificar se você já cumpre alguma regra de transição.');
    if (d.key === 'bpc' && /65/.test(d.idade)) extras.push('Com 65 anos ou mais, a análise do BPC considera principalmente a renda da família.');
    if (d.local === 'Fora do Brasil') extras.push('Atendemos quem mora no exterior de forma online. Acordos internacionais podem permitir somar o tempo trabalhado fora.');
    if (d.local === 'Outro estado') extras.push('Atendemos todo o Brasil pelo WhatsApp e por videochamada, sem precisar vir a Brasília.');

    return { titulo, texto, lista, proximo: [proximo, ...extras].join(' ') };
  }

  function mostraFinal(d) {
    etapasForm.forEach(f => { f.hidden = true; });
    rodapeEtapas.hidden = true;
    rodapeFinal.hidden = false;
    telaFinal.hidden = false;
    barras.forEach(b => b.classList.add('ok'));
    const rotulo = $('#modalPasso');
    rotulo.textContent = 'Formulário concluído';
    rotulo.classList.add('ok');

    const primeiroNome = d.nome.split(/\s+/)[0];
    $('#finalTitulo').textContent = `Pronto, ${primeiroNome}! Seu atendimento foi iniciado.`;
    const dg = diagnostico(d);
    $('#diagTitulo').textContent = dg.titulo;
    $('#diagTexto').textContent = dg.texto;
    $('#diagLista').innerHTML = dg.lista.map(n => `<li>${n}</li>`).join('');
    $('#diagLista').hidden = !dg.lista.length;
    $('#diagProximo').textContent = dg.proximo;

    // reinicia a animação do check
    const check = $('.final__check', telaFinal);
    const clone = check.cloneNode(true);
    check.replaceWith(clone);
    $('#btnVoltarWpp').focus({ preventScroll: true });
  }

  function abreModal(situacao) {
    origem = document.activeElement;
    fechaMenu();
    const salvo = carrega();
    if (salvo && (!situacao || situacao === salvo.key)) {
      mostraFinal(salvo);
    } else {
      iniciaFormulario(situacao);
    }
    botaoFlutuante.hidden = true;
    if (typeof modal.showModal === 'function') modal.showModal();
    else modal.setAttribute('open', '');
    if (telaFinal.hidden) {
      const alvo = $(`.etapa[data-etapa="${passo}"] input:checked`, form) || $(`.etapa[data-etapa="${passo}"] input`, form);
      if (alvo) alvo.focus();
    } else {
      $('#btnVoltarWpp').focus();
    }
  }

  function iniciaFormulario(situacao) {
    form.reset();
    passo = 1;
    erroNome.hidden = true;
    campoNome.removeAttribute('aria-invalid');
    if (situacao) {
      const r = $(`input[name="assunto"][data-key="${situacao}"]`, form);
      if (r) {
        r.checked = true;
        if (situacao === 'negado') {
          const neg = $('input[name="inss"][value="O pedido foi negado"]', form);
          if (neg) neg.checked = true;
        }
        passo = 2;
      }
    }
    atualiza();
  }

  function fechaModal() {
    if (typeof modal.close === 'function') modal.close();
    else modal.removeAttribute('open');
  }
  modal.addEventListener('close', () => {
    botaoFlutuante.hidden = false;
    if (origem && origem.focus) origem.focus({ preventScroll: true });
  });
  modal.addEventListener('click', e => { if (e.target === modal) fechaModal(); });
  $('#modalFechar').addEventListener('click', fechaModal);

  $$('[data-abrir-wpp]').forEach(el => el.addEventListener('click', e => {
    e.preventDefault();
    abreModal(el.dataset.situacao);
  }));

  // escolher uma opção habilita "Continuar"; nas etapas de uma pergunta só, avança sozinho
  form.addEventListener('change', e => {
    if (e.target.type !== 'radio') return;
    btnAvancar.disabled = passo < TOTAL && !etapaValida(passo);
    if ((passo === 1 || passo === 2) && etapaValida(passo)) {
      const p = passo;
      setTimeout(() => { if (passo === p && etapaValida(passo)) avanca(); }, 280);
    }
  });
  campoNome.addEventListener('input', () => {
    if (campoNome.value.trim()) { erroNome.hidden = true; campoNome.removeAttribute('aria-invalid'); }
  });

  function avanca() {
    if (passo < TOTAL) {
      if (!etapaValida(passo)) return;
      passo++;
      atualiza();
      const primeiro = $(`.etapa[data-etapa="${passo}"] input:checked, .etapa[data-etapa="${passo}"] input`, form);
      if (primeiro) primeiro.focus({ preventScroll: true });
      return;
    }
    if (!valor('nome')) {
      erroNome.hidden = false;
      campoNome.setAttribute('aria-invalid', 'true');
      campoNome.focus();
      return;
    }
    envia();
  }

  btnAvancar.addEventListener('click', avanca);
  btnVoltar.addEventListener('click', () => { if (passo > 1) { passo--; atualiza(); } });
  form.addEventListener('submit', e => { e.preventDefault(); avanca(); });

  function montaUrl(d) {
    const linhas = [
      `Olá, equipe Ribeiro & Silva! Meu nome é ${d.nome}.`,
      '',
      `• Assunto: ${d.assunto}`,
      `• Situação no INSS: ${d.inss}`,
      `• Idade: ${d.idade}`,
      `• Moro em: ${d.local}`,
      `• Melhor horário: ${d.horario}`,
      '',
      'Vim pelo site e gostaria de uma análise do meu caso.'
    ];
    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(linhas.join('\n'))}`;
  }

  function envia() {
    const marcado = $('input[name="assunto"]:checked', form);
    const dados = {
      nome: valor('nome'),
      assunto: valor('assunto'),
      key: marcado ? marcado.dataset.key : 'outro',
      inss: valor('inss'),
      idade: valor('idade'),
      local: valor('local'),
      horario: valor('horario') || 'Qualquer horário',
      quando: new Date().toISOString()
    };
    dados.url = montaUrl(dados);
    salva(dados);
    marcaFlutuante(true);

    /* Ponto de integração: envie o lead para o CRM aqui, ex.:
       fetch('/api/leads', { method: 'POST', body: JSON.stringify(dados) }) */
    if (window.dataLayer) window.dataLayer.push({ event: 'lead_whatsapp', assunto: dados.assunto });

    window.open(dados.url, '_blank', 'noopener');
    mostraFinal(dados); // o popup continua aberto com a confirmação
  }

  $('#btnVoltarWpp').addEventListener('click', () => {
    const d = carrega();
    if (d && d.url) window.open(d.url, '_blank', 'noopener');
  });

  $('#btnRefazer').addEventListener('click', () => {
    apaga();
    marcaFlutuante(false);
    iniciaFormulario();
    const alvo = $('.etapa[data-etapa="1"] input', form);
    if (alvo) alvo.focus();
  });
})();
