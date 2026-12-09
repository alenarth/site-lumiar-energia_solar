/* Lumiar Energia Solar — comportamento progressivo (o site funciona sem JS). */
(function () {
  'use strict';

  var WHATSAPP = '5562900000000';
  var CHAVE = 'lumiar-consentimento';
  var VALIDADE_DIAS = 365;

  /* ---------- Menu mobile: fecha ao escolher um link ---------- */
  var toggle = document.getElementById('menu-toggle');
  if (toggle) {
    document.querySelectorAll('.menu a').forEach(function (a) {
      a.addEventListener('click', function () { toggle.checked = false; });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') toggle.checked = false;
    });
  }

  /* ---------- Consentimento (LGPD) ---------- */
  function lerConsentimento() {
    try {
      var c = JSON.parse(localStorage.getItem(CHAVE));
      if (!c || !c.data || !c.categorias) return null;
      if ((Date.now() - new Date(c.data).getTime()) / 864e5 > VALIDADE_DIAS) return null;
      return c;
    } catch (e) { return null; }
  }

  function salvarConsentimento(cat) {
    var c = {
      versao: 1,
      data: new Date().toISOString(),
      categorias: { necessarios: true, funcionais: !!cat.funcionais, estatisticas: !!cat.estatisticas, marketing: !!cat.marketing }
    };
    try { localStorage.setItem(CHAVE, JSON.stringify(c)); } catch (e) {}
    aplicarConsentimento(c);
    return c;
  }

  function aplicarConsentimento(c) {
    if (c && c.categorias.funcionais) carregarMapa();
    else descarregarMapa();
  }

  var CATEGORIAS = [
    ['necessarios', 'Necessários', 'Sempre ativos: guardam a sua escolha de cookies.'],
    ['funcionais', 'Funcionais', 'Carregam o mapa do Google.'],
    ['estatisticas', 'Estatísticas', 'Ajudam a entender as visitas ao site.'],
    ['marketing', 'Marketing', 'Usados para anúncios personalizados.']
  ];

  var banner, painel;

  function criarBanner() {
    banner = document.createElement('div');
    banner.className = 'cookies';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Preferências de cookies');
    var cats = CATEGORIAS.map(function (c) {
      var travado = c[0] === 'necessarios';
      return '<label class="cookies-categoria"><span><strong>' + c[1] + '</strong><span>' + c[2] + '</span></span>' +
        '<input type="checkbox" role="switch" class="alternar" name="' + c[0] + '"' + (travado ? ' checked disabled' : '') + '></label>';
    }).join('');
    banner.innerHTML =
      '<div class="container cookies-inner">' +
        '<p class="cookies-texto">Usamos cookies para carregar o mapa e entender como o site é usado. Você escolhe o que aceitar. <a href="/privacidade.html">Saiba mais</a></p>' +
        '<div class="cookies-botoes">' +
          '<button type="button" class="btn btn-cookie" data-acao="aceitar">Aceitar todos</button>' +
          '<button type="button" class="btn btn-cookie" data-acao="rejeitar">Rejeitar todos</button>' +
          '<button type="button" class="btn btn-cookie" data-acao="personalizar" aria-expanded="false">Personalizar</button>' +
        '</div>' +
        '<div class="cookies-painel" hidden>' + cats +
          '<button type="button" class="btn btn-escuro" data-acao="salvar">Salvar preferências</button>' +
        '</div>' +
      '</div>';
    painel = banner.querySelector('.cookies-painel');
    banner.addEventListener('click', function (e) {
      var acao = e.target.getAttribute && e.target.getAttribute('data-acao');
      if (acao === 'aceitar') { salvarConsentimento({ funcionais: true, estatisticas: true, marketing: true }); fecharBanner(); }
      else if (acao === 'rejeitar') { salvarConsentimento({}); fecharBanner(); }
      else if (acao === 'personalizar') { abrirPainel(); }
      else if (acao === 'salvar') {
        var cat = {};
        painel.querySelectorAll('input:not([disabled])').forEach(function (i) { cat[i.name] = i.checked; });
        salvarConsentimento(cat); fecharBanner();
      }
    });
    document.body.appendChild(banner);
    // Mantém o botão flutuante do WhatsApp acima da barra sempre que a altura dela mudar.
    if ('ResizeObserver' in window) new ResizeObserver(ajustarAltura).observe(banner);
  }

  function ajustarAltura() {
    var h = banner && !banner.hidden ? banner.offsetHeight : 0;
    document.documentElement.style.setProperty('--altura-banner', h + 'px');
  }

  function abrirBanner(comPainel) {
    if (!banner) criarBanner();
    banner.hidden = false;
    if (comPainel) abrirPainel(); else ajustarAltura();
  }

  function abrirPainel() {
    var c = lerConsentimento();
    painel.querySelectorAll('input:not([disabled])').forEach(function (i) {
      i.checked = !!(c && c.categorias[i.name]) || (i.name === 'funcionais' && mapaCarregado);
    });
    painel.hidden = false;
    banner.querySelector('[data-acao="personalizar"]').setAttribute('aria-expanded', 'true');
    ajustarAltura();
    var primeiro = painel.querySelector('input:not([disabled])');
    if (primeiro) primeiro.focus();
  }

  function fecharBanner() {
    banner.hidden = true;
    painel.hidden = true;
    ajustarAltura();
  }

  document.querySelectorAll('[data-gerenciar-cookies]').forEach(function (b) {
    b.addEventListener('click', function () { abrirBanner(true); });
  });
  window.addEventListener('resize', ajustarAltura);

  /* ---------- Google Maps só com consentimento ---------- */
  var mapa = document.querySelector('[data-mapa]');
  var mapaCarregado = false;
  var placeholderMapa = mapa ? mapa.querySelector('.mapa-visual').innerHTML : '';

  function carregarMapa() {
    if (!mapa || mapaCarregado) return;
    var iframe = document.createElement('iframe');
    iframe.src = mapa.getAttribute('data-mapa');
    iframe.title = mapa.getAttribute('data-titulo');
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    iframe.allowFullscreen = true;
    var visual = mapa.querySelector('.mapa-visual');
    visual.innerHTML = '';
    visual.appendChild(iframe);
    mapa.classList.add('carregado');
    mapaCarregado = true;
  }

  function descarregarMapa() {
    if (!mapa || !mapaCarregado) return;
    mapa.querySelector('.mapa-visual').innerHTML = placeholderMapa;
    mapa.classList.remove('carregado');
    mapaCarregado = false;
  }

  if (mapa) {
    mapa.querySelector('[data-carregar-mapa]').addEventListener('click', function () {
      // O clique vale como consentimento para a finalidade "Funcionais".
      var c = lerConsentimento();
      if (c) { c.categorias.funcionais = true; salvarConsentimento(c.categorias); }
      else carregarMapa();
    });
  }

  var consentimento = lerConsentimento();
  if (consentimento) aplicarConsentimento(consentimento);
  else abrirBanner(false);

  /* ---------- Simulador de economia ---------- */
  var sim = document.querySelector('[data-simulador]');
  if (sim) {
    var TARIFA = 0.95, GERACAO = 130, PAINEL = 0.55, INV_MIN = 3800, INV_MAX = 4600, PISO = 12000, ECONOMIA = 0.85, CONTA_MIN = 150;
    var moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
    var dec = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    var campoConta = sim.querySelector('#conta');
    var campoTipo = sim.querySelector('#tipo');
    var resultado = sim.querySelector('.resultado');
    var alerta = sim.querySelector('.resultado-alerta');
    var dados = sim.querySelector('.resultado-dados');
    var ctaResultado = sim.querySelector('[data-cta-resultado]');

    function valor(n) { return sim.querySelector('[data-valor="' + n + '"]'); }

    sim.querySelector('[data-calcular]').addEventListener('click', function () {
      var conta = parseFloat(String(campoConta.value).replace(/\./g, '').replace(',', '.'));
      if (!conta || conta <= 0) { campoConta.focus(); campoConta.setAttribute('aria-invalid', 'true'); return; }
      campoConta.removeAttribute('aria-invalid');
      var tipo = campoTipo.options[campoTipo.selectedIndex].text.toLowerCase();
      var msg = 'Olá! Fiz a simulação no site: minha conta é de ' + moeda.format(conta) + ' e a instalação é em ' + tipo + '. Quero um orçamento.';
      ctaResultado.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(msg);
      resultado.hidden = false;

      if (conta < CONTA_MIN) {
        alerta.hidden = false; dados.hidden = true;
      } else {
        alerta.hidden = true; dados.hidden = false;
        var consumo = conta / TARIFA;
        var kwp = Math.ceil(consumo / GERACAO / 0.5) * 0.5;
        var paineis = Math.ceil(kwp / PAINEL);
        var economia = conta * ECONOMIA;
        var invMin = Math.max(PISO, kwp * INV_MIN);
        var invMax = Math.max(PISO, kwp * INV_MAX);
        valor('mensal').textContent = moeda.format(economia);
        valor('25anos').textContent = moeda.format(economia * 12 * 25);
        valor('sistema').textContent = dec.format(kwp) + ' kWp (' + paineis + ' painéis)';
        valor('investimento').textContent = 'de ' + moeda.format(invMin) + ' a ' + moeda.format(invMax);
        valor('retorno').textContent = 'entre ' + dec.format(invMin / (economia * 12)) + ' e ' + dec.format(invMax / (economia * 12)) + ' anos';
      }
      resultado.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }
})();
