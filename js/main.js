(function () {
  var d = document, WA = '5521995212582';
  var reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- hero: página de mangá ----------
     Três quadros inclinados; a cada 1,7 s um deles troca de peça com um risco de linhas
     de velocidade que cruza o quadro (cada quadro troca a cada ~5 s). */
  var hero = d.getElementById('inicio');
  var QD = [[{"n": "sukuna", "l": "Sukuna, na mão", "alt": "Tatuagem do Sukuna, de Jujutsu Kaisen, nas costas da mão"}, {"n": "naruto", "l": "Naruto autoral", "alt": "Montagem autoral de Naruto tatuada no antebraço"}, {"n": "naruto2", "l": "Naruto em quadrinhos", "alt": "Quadros de mangá de Naruto tatuados no braço"}], [{"n": "onepiece", "l": "One Piece autoral", "alt": "Arte autoral de One Piece tatuada no antebraço"}, {"n": "aranha", "l": "Homem-Aranha", "alt": "Homem-Aranha em traço de stick tatuado na perna"}, {"n": "kunai", "l": "Kunai do Naruto", "alt": "Kunai colorida do Naruto tatuada no braço"}], [{"n": "stitch", "l": "Stitch bordado", "alt": "Stitch tatuado imitando bordado"}, {"n": "pokemon", "l": "Lendas Pokémon", "alt": "Pokémon lendários tatuados na perna"}, {"n": "coragem", "l": "Coragem, o cão covarde", "alt": "Coragem, o cão covarde, tatuado no joelho"}]];
  var qs = [].slice.call(d.querySelectorAll('#pagina .q'));
  QD.forEach(function (g) { g.forEach(function (o) { var im = new Image(); im.src = 'img/h/' + o.n + '.webp'; }); g.i = 0; });
  function troca(k) {
    var g = QD[k], el = qs[k], img = el.querySelector('img'), r = el.querySelector('.risco'), nar = el.querySelector('.narra');
    g.i = (g.i + 1) % g.length; var o = g[g.i];
    r.animate([{ transform: 'translateX(-105%)' }, { transform: 'translateX(0)' }], { duration: 230, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' });
    nar.classList.add('troca');
    setTimeout(function () {
      img.src = 'img/h/' + o.n + '.webp'; img.alt = o.alt; nar.textContent = o.l;
      r.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(105%)' }], { duration: 300, easing: 'cubic-bezier(.16,.84,.32,1)', fill: 'forwards' });
      img.animate([{ transform: 'scale(1.12)' }, { transform: 'scale(1)' }], { duration: 700, easing: 'cubic-bezier(.16,.84,.32,1)' });
      nar.classList.remove('troca');
    }, 240);
  }
  if (!reduz) {
    var vez = 0, vis = true;
    new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(d.getElementById('pagina'));
    setInterval(function () { if (!vis || d.hidden) return; troca(vez); vez = (vez + 1) % qs.length; }, 1700);
  }
  requestAnimationFrame(function () { setTimeout(function () { hero.classList.add('pronto'); }, 30); });

  /* ---------- topo e gaveta ---------- */
  var topo = d.getElementById('topo'), gav = d.getElementById('gaveta'), burger = d.getElementById('burger');
  function rolar() { topo.classList.toggle('solido', scrollY > 30); }
  addEventListener('scroll', rolar, { passive: true }); rolar();
  function gaveta(a) { gav.hidden = !a; burger.setAttribute('aria-expanded', a); burger.setAttribute('aria-label', a ? 'Fechar menu' : 'Abrir menu'); d.body.style.overflow = a ? 'hidden' : ''; }
  burger.addEventListener('click', function () { gaveta(gav.hidden); });
  gav.addEventListener('click', function (e) { if (e.target.closest('a')) gaveta(false); });

  /* ---------- entrada ao rolar ---------- */
  var io = new IntersectionObserver(function (es) {
    var meio = innerWidth / 2; es.forEach(function (e) { if (!e.isIntersecting) return; var r = e.boundingClientRect, dist = Math.abs(r.left + r.width / 2 - meio) / meio; e.target.style.transitionDelay = Math.round(Math.min(1, dist) * 240) + 'ms'; e.target.classList.add('vis'); io.unobserve(e.target); });
  }, { rootMargin: '0px 0px -6% 0px' });
  function observar() { d.querySelectorAll('.rev:not(.vis),.item:not(.vis)').forEach(function (el) { io.observe(el); }); }

  /* ---------- portfólio ---------- */
  var grade = d.getElementById('grade'), mais = d.getElementById('mais'), filtro = 'todos';
  var passoN = matchMedia('(max-width:640px)').matches ? 12 : 24, limite = passoN;
  OBRAS.forEach(function (p, i) {
    var f = d.createElement('figure'); f.className = 'item'; f.tabIndex = 0; f.dataset.i = i;
    f.setAttribute('role', 'button'); f.setAttribute('aria-label', 'Ampliar: ' + p.t);
    f.innerHTML = '<div class="fr"><img src="img/p/' + p.c + '.webp" alt="' + p.t + ', tatuagem de Paulista Tattoo" width="720" height="900"></div>';
    grade.appendChild(f);
  });
  var itens = [].slice.call(grade.children);
  function visiveis() { return itens.filter(function (el) { return filtro === 'todos' || OBRAS[el.dataset.i].f === filtro; }); }
  function aplicar() {
    var v = visiveis();
    itens.forEach(function (el) { el.classList.add('sai'); });
    v.forEach(function (el, k) { if (k < limite) el.classList.remove('sai'); });
    mais.hidden = v.length <= limite;
    observar();
  }
  aplicar(); observar();
  mais.addEventListener('click', function () { limite += passoN; aplicar(); });

  /* lightbox */
  var lb = d.getElementById('lb'), lbImg = d.getElementById('lbImg'), lbCap = d.getElementById('lbCap'), at = 0, lista = [];
  function abrirLb(i) { lista = visiveis().map(function (el) { return +el.dataset.i; }); at = Math.max(0, lista.indexOf(i)); mostrar(); lb.hidden = false; d.body.style.overflow = 'hidden'; }
  function mostrar() { var p = OBRAS[lista[at]]; lbImg.src = 'img/g/' + p.c + '.webp'; lbImg.alt = p.t + ', tatuagem de Paulista Tattoo'; lbCap.textContent = p.t; }
  function passo(n) { at = (at + n + lista.length) % lista.length; mostrar(); }
  function fechar() { lb.hidden = true; d.body.style.overflow = ''; }
  grade.addEventListener('click', function (e) { var f = e.target.closest('.item'); if (f) abrirLb(+f.dataset.i); });
  grade.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { var f = e.target.closest('.item'); if (f) { e.preventDefault(); abrirLb(+f.dataset.i); } } });
  d.getElementById('lbX').onclick = fechar;
  d.getElementById('lbP').onclick = function () { passo(-1); };
  d.getElementById('lbS').onclick = function () { passo(1); };
  lb.addEventListener('click', function (e) { if (e.target === lb) fechar(); });
  addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') fechar(); if (e.key === 'ArrowLeft') passo(-1); if (e.key === 'ArrowRight') passo(1);
  });
  var tx = null;
  lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) { if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 45) passo(dx < 0 ? 1 : -1); tx = null; });

  /* "Quero uma assim": preenche a ideia e leva ao formulário */
  var form = d.getElementById('form'), erro = d.getElementById('erro'), ideia = d.getElementById('ideia');
  d.getElementById('lbQuero').addEventListener('click', function () {
    var p = OBRAS[lista[at]];
    ideia.value = 'Quero uma tatuagem parecida com "' + p.t + '", que vi no seu portfólio. ';
    var mapa = {"gk": "Anime e geek", "pb": "Preto e cinza", "cor": "Colorido", "fl": "Fine line"};
    var r = form.querySelector('input[name=estilo][value="' + mapa[p.f] + '"]'); if (r) r.checked = true;
    fechar();
    form.scrollIntoView({ behavior: reduz ? 'auto' : 'smooth', block: 'start' });
    setTimeout(function () { form.nome.focus({ preventScroll: true }); }, 700);
  });

  d.querySelectorAll('[data-quero]').forEach(function (b) {
    b.addEventListener('click', function () {
      ideia.value = b.getAttribute('data-quero') + ' ';
      var v = b.getAttribute('data-estilo'); if (v) { var r = form.querySelector('input[name=estilo][value="' + v + '"]'); if (r) r.checked = true; }
      form.scrollIntoView({ behavior: reduz ? 'auto' : 'smooth', block: 'start' });
      setTimeout(function () { form.nome.focus({ preventScroll: true }); }, 700);
    });
  });

  /* ---------- pedido pelo WhatsApp ---------- */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = new FormData(form), nome = (f.get('nome') || '').trim();
    if (!nome) { erro.hidden = false; form.nome.focus(); return; }
    erro.hidden = true;
    var l = ['Olá, Paulistão! Sou *' + nome + '* e quero um orçamento.', '',
      '*Estilo:* ' + f.get('estilo'),
      '*Cobertura:* ' + f.get('cob'),
      '*Local:* ' + ((f.get('local') || '').trim() || 'a definir'),
      '*Tamanho:* ' + f.get('tamanho'),
      '*Disponibilidade:* ' + f.get('quando')];
    var txt = (f.get('ideia') || '').trim();
    if (txt) l.push('', '*Ideia:* ' + txt);
    l.push('', '(pedido enviado pelo site)');
    window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(l.join('\n')), '_blank', 'noopener');
  });
})();
