/* Janta em Dia - lógica do app (offline, dados só no celular) */
(function () {
  'use strict';

  var KEY = 'jed_v1';
  var DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  var MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  var CANAL = 'janta-lembretes';
  var DIAS_AGENDA = 21;
  var D = window.JD;

  /* ---------- utilidades ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function dateKey(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parseKey(k) { var p = k.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function diaNumero(d) { return Math.floor(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 86400000); }
  function pick(arr, n) { return arr[((n % arr.length) + arr.length) % arr.length]; }
  function rnd(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function fmtData(d) { return d.getDate() + ' de ' + MESES[d.getMonth()]; }
  function plural(n, um, varios) { return n + ' ' + (n === 1 ? um : varios); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  /* ---------- estado ---------- */
  function padrao() {
    return {
      v: 1,
      criado: dateKey(new Date()),
      cardapio: clone(D.cardapioPadrao),
      days: {},
      livre: {},
      pesos: [],
      meta: { inicio: 110, alvo: '' },
      vitorias: 0,
      askedPerm: false,
      notif: {
        on: true,
        lanche: { on: true, t: '15:30' },
        pre: { on: true, t: '18:00' },
        janta: { on: true, t: '19:30' },
        checkin: { on: true, t: '21:00' },
        agua: { on: true },
        pesagem: { on: true, t: '07:30' }
      }
    };
  }
  var state = load();
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var s = JSON.parse(raw);
        var p = padrao();
        for (var k in p) { if (s[k] === undefined) s[k] = p[k]; }
        for (var n in p.notif) { if (s.notif[n] === undefined) s.notif[n] = p.notif[n]; }
        return s;
      }
    } catch (e) { /* ignora */ }
    return padrao();
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignora */ }
  }
  function diaDados(key) {
    if (!state.days[key]) state.days[key] = { cafe: false, almoco: false, lanche: false, janta: false, agua: 0, venci: 0, pediu: 0 };
    return state.days[key];
  }

  /* ---------- sequência ---------- */
  function diaOk(key) {
    var d = state.days[key];
    return !!(state.livre[key] || (d && d.janta));
  }
  function sequencia() {
    var n = 0;
    var d = new Date();
    var hoje = dateKey(d);
    for (var i = 0; i < 800; i++) {
      var dow = d.getDay();
      if (dow >= 1 && dow <= 5) {
        var k = dateKey(d);
        if (diaOk(k)) n++;
        else if (k !== hoje) break;
      }
      d.setDate(d.getDate() - 1);
    }
    return n;
  }
  function segundaDaSemana(base) {
    var d = new Date(base.getFullYear(), base.getMonth(), base.getDate());
    var dow = d.getDay();
    if (dow === 0) d.setDate(d.getDate() + 1);
    else if (dow === 6) d.setDate(d.getDate() + 2);
    else d.setDate(d.getDate() - (dow - 1));
    return d;
  }
  function livresNaSemana(segunda) {
    var n = 0;
    for (var i = 0; i < 5; i++) {
      var d = new Date(segunda); d.setDate(d.getDate() + i);
      if (state.livre[dateKey(d)]) n++;
    }
    return n;
  }

  /* ---------- UI: toast e modal ---------- */
  var toastTimer;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.add('hidden'); }, 3500);
  }
  var timerInt = null;
  function abrirModal(html) {
    $('#sheet').innerHTML = html;
    $('#modal').classList.remove('hidden');
  }
  function fecharModal() {
    $('#modal').classList.add('hidden');
    $('#sheet').innerHTML = '';
    if (timerInt) { clearInterval(timerInt); timerInt = null; }
  }

  /* ---------- views ---------- */
  var view = 'hoje';

  function viewHoje() {
    var hoje = new Date();
    var key = dateKey(hoje);
    var dow = hoje.getDay();
    var util = dow >= 1 && dow <= 5;
    var dd = diaDados(key);
    var livre = !!state.livre[key];
    var cardapio = util ? state.cardapio[dow] : null;
    var h = '';
    h += '<h1>Janta em Dia</h1>';
    h += '<p class="sub">' + DIAS[dow] + ', ' + fmtData(hoje) + '</p>';
    h += '<div class="chips"><span class="chip">🔥 ' + plural(sequencia(), 'dia seguido', 'dias seguidos') + '</span><span class="chip">🏆 ' + plural(state.vitorias, 'vitória contra o iFood', 'vitórias contra o iFood') + '</span></div>';
    h += '<div class="card frase">' + esc(pick(D.fraseDoDia, diaNumero(hoje))) + '</div>';

    if (!util) {
      h += '<div class="card"><h3>Fim de semana</h3><p class="hint">Aqui o app descansa, e você também. Só não vira o delivery da semana inteira, combinado? Na segunda a gente volta com tudo.</p></div>';
    } else {
      h += '<h2>Checklist de hoje</h2>';
      h += linhaCheck('cafe', '☕', 'Café da manhã', cardapio.cafe, dd.cafe);
      h += linhaCheck('almoco', '🍽️', 'Almoço', cardapio.almoco, dd.almoco);
      h += linhaCheck('lanche', '🥚', 'Lanche da tarde', cardapio.lanche, dd.lanche);
      h += linhaCheck('janta', livre ? '🎉' : '🥤', livre ? 'Janta livre' : 'Janta', livre ? 'Dia livre: pede com inteligência (veja as dicas no Cardápio)' : cardapio.janta, dd.janta || livre);

      h += '<div class="card"><div class="agua"><div><b>💧 Água</b><div class="hint">' + dd.agua + ' de 8 copos</div></div><div class="copos">';
      for (var i = 0; i < 8; i++) h += '<span class="copo' + (i < dd.agua ? ' on' : '') + '"></span>';
      h += '</div><button class="rb" data-act="agua" data-n="-1">−</button><button class="rb" data-act="agua" data-n="1">+</button></div></div>';

      h += '<button class="btn red" data-act="vontade">🚨 Bateu vontade de iFood</button>';

      var seg = segundaDaSemana(hoje);
      h += '<div class="card" style="margin-top:12px"><div class="switch"><div><b>🎉 Hoje é dia livre</b><div class="hint">' + livresNaSemana(seg) + ' de 2 dias livres usados nesta semana</div></div><input type="checkbox" data-chg="livreHoje"' + (livre ? ' checked' : '') + '></div></div>';
    }
    h += '<div id="bannerPerm"></div>';
    return h;
  }

  function linhaCheck(campo, ic, titulo, texto, feito) {
    return '<div class="row' + (feito ? ' done' : '') + '" data-act="check" data-c="' + campo + '"><span class="ic">' + ic + '</span><span class="tx"><b>' + titulo + '</b><small>' + esc(texto) + '</small></span><span class="box">' + (feito ? '✓' : '') + '</span></div>';
  }

  function viewCardapio() {
    var seg = segundaDaSemana(new Date());
    var h = '<h1>Cardápio da semana</h1><p class="sub">Toque no lápis para trocar qualquer item</p>';
    for (var i = 0; i < 5; i++) {
      var d = new Date(seg); d.setDate(d.getDate() + i);
      var key = dateKey(d);
      var dow = d.getDay();
      var c = state.cardapio[dow];
      var livre = !!state.livre[key];
      h += '<div class="card dia"><div class="topo"><h3>' + DIAS[dow] + ' <span class="hint">' + pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '</span></h3>';
      h += '<label class="two hint">Livre <input type="checkbox" data-chg="livreDia" data-k="' + key + '"' + (livre ? ' checked' : '') + '></label></div>';
      h += itemCard(dow, 'cafe', '☕ Café', c.cafe);
      h += itemCard(dow, 'almoco', '🍽️ Almoço', c.almoco);
      h += itemCard(dow, 'lanche', '🥚 Lanche', c.lanche);
      h += itemCard(dow, 'janta', livre ? '🎉 Janta (livre)' : '🥤 Janta', c.janta);
      h += '</div>';
    }
    h += '<h2>Receita do shake</h2><div class="card"><ul class="l">';
    D.receitaShake.forEach(function (r) { h += '<li>' + esc(r) + '</li>'; });
    h += '</ul></div>';
    h += '<h2>Dicas para pedir no iFood (dia livre)</h2><div class="card"><ul class="l">';
    D.dicasIfood.forEach(function (r) { h += '<li>' + esc(r) + '</li>'; });
    h += '</ul></div>';
    h += '<h2>Lista de compras</h2><div class="card"><ul class="l">';
    D.compras.forEach(function (r) { h += '<li>' + esc(r) + '</li>'; });
    h += '</ul></div>';
    h += '<button class="btn sec" data-act="resetCardapio">Voltar o cardápio ao padrão</button>';
    return h;
  }
  function itemCard(dow, campo, rotulo, texto) {
    return '<div class="item"><div class="t"><small>' + rotulo + '</small>' + esc(texto) + '</div><button data-act="editar" data-dow="' + dow + '" data-c="' + campo + '" aria-label="Editar">✏️</button></div>';
  }

  function viewPeso() {
    var pesos = state.pesos.slice().sort(function (a, b) { return a.d < b.d ? -1 : 1; });
    var inicio = pesos.length ? pesos[0].kg : state.meta.inicio;
    var atual = pesos.length ? pesos[pesos.length - 1].kg : state.meta.inicio;
    var dif = Math.round((atual - inicio) * 10) / 10;
    var h = '<h1>Peso</h1><p class="sub">Uma pesagem por semana é suficiente</p>';
    h += '<div class="stats"><div class="stat"><b>' + fmtKg(inicio) + '</b><small>início</small></div><div class="stat"><b>' + fmtKg(atual) + '</b><small>atual</small></div><div class="stat"><b>' + (dif > 0 ? '+' : '') + fmtKg(dif) + '</b><small>variação</small></div></div>';
    if (state.meta.alvo) {
      var falta = Math.round((atual - state.meta.alvo) * 10) / 10;
      h += '<div class="card"><b>🎯 Meta: ' + fmtKg(state.meta.alvo) + ' kg</b><div class="hint">' + (falta > 0 ? 'Faltam ' + fmtKg(falta) + ' kg. Um passo de cada vez.' : 'Meta batida! Hora de comemorar (sem exagero no iFood).') + '</div></div>';
    }
    h += '<div class="card"><h3>Registrar peso de hoje</h3><div class="two"><input type="text" inputmode="decimal" id="pesoIn" placeholder="ex.: 109,5"><button class="btn small" data-act="salvarPeso">Salvar</button></div></div>';
    h += '<div class="card"><h3>Evolução</h3>' + (pesos.length >= 2 ? '<canvas id="grafico"></canvas>' : '<p class="hint">Registre pelo menos 2 pesagens para ver o gráfico.</p>') + '</div>';
    h += '<div class="card"><h3>Histórico</h3>';
    if (!pesos.length) h += '<p class="hint">Nada registrado ainda.</p>';
    pesos.slice().reverse().forEach(function (p) {
      h += '<div class="entry"><span>' + fmtDataCurta(p.d) + '</span><span><b>' + fmtKg(p.kg) + ' kg</b> <button class="rb" style="width:30px;height:30px;font-size:1rem" data-act="delPeso" data-d="' + p.d + '">×</button></span></div>';
    });
    h += '</div>';
    h += '<div class="card"><h3>Meta de peso</h3><div class="two"><input type="text" inputmode="decimal" id="metaIn" placeholder="peso alvo (kg)" value="' + esc(state.meta.alvo) + '"><button class="btn small" data-act="salvarMeta">Salvar</button></div></div>';
    return h;
  }
  function fmtKg(n) { return String(Math.round(n * 10) / 10).replace('.', ','); }
  function fmtDataCurta(k) { var d = parseKey(k); return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear(); }

  function viewAjustes() {
    var n = state.notif;
    var h = '<h1>Ajustes</h1><p class="sub">Notificações e dados</p>';
    h += '<div class="card"><div class="switch"><div><b>🔔 Notificações</b><div class="hint">Lembretes debochados de segunda a sexta</div></div><input type="checkbox" data-chg="nOn"' + (n.on ? ' checked' : '') + '></div></div>';
    h += linhaNotif('lanche', '🥚 Lanche com proteína', n.lanche);
    h += linhaNotif('pre', '📵 Alerta anti-iFood', n.pre);
    h += linhaNotif('janta', '🥤 Hora da janta', n.janta);
    h += linhaNotif('checkin', '✅ Check-in da noite', n.checkin);
    h += linhaNotif('pesagem', '⚖️ Pesagem (segunda)', n.pesagem);
    h += '<div class="card"><div class="switch"><div><b>💧 Lembretes de água</b><div class="hint">10h, 14h e 17h</div></div><input type="checkbox" data-chg="nAgua"' + (n.agua.on ? ' checked' : '') + '></div></div>';
    h += '<button class="btn" data-act="permissao">Ativar permissão de notificações</button>';
    h += '<button class="btn sec" data-act="testar">Testar uma notificação agora</button>';
    h += '<div class="card" style="margin-top:12px"><h3>Importante</h3><p class="hint">As notificações são agendadas para as próximas 3 semanas sempre que você abre o app. Abra pelo menos a cada 2 semanas. Se elas não chegarem, nas configurações do Android deixe a bateria do app como "Sem restrições".</p></div>';
    h += '<button class="btn sec" data-act="apagar" style="color:var(--vermelho)">Apagar todos os dados</button>';
    return h;
  }
  function linhaNotif(id, nome, o) {
    return '<div class="card"><div class="switch"><b>' + nome + '</b><div class="two"><input type="time" data-chg="nTempo" data-id="' + id + '" value="' + o.t + '"><input type="checkbox" data-chg="nLiga" data-id="' + id + '"' + (o.on ? ' checked' : '') + '></div></div></div>';
  }

  function render() {
    var el = $('#view');
    var top = el.scrollTop;
    var map = { hoje: viewHoje, cardapio: viewCardapio, peso: viewPeso, ajustes: viewAjustes };
    el.innerHTML = map[view]();
    el.scrollTop = top;
    var bs = document.querySelectorAll('#nav button');
    for (var i = 0; i < bs.length; i++) bs[i].classList.toggle('on', bs[i].getAttribute('data-v') === view);
    if (view === 'peso') desenharGrafico();
    if (view === 'hoje') mostrarBannerPermissao();
  }

  /* ---------- gráfico de peso ---------- */
  function desenharGrafico() {
    var cv = $('#grafico');
    if (!cv) return;
    var pesos = state.pesos.slice().sort(function (a, b) { return a.d < b.d ? -1 : 1; });
    var dpr = window.devicePixelRatio || 1;
    var w = cv.clientWidth, hh = cv.clientHeight;
    cv.width = w * dpr; cv.height = hh * dpr;
    var c = cv.getContext('2d');
    c.scale(dpr, dpr);
    var min = Math.min.apply(null, pesos.map(function (p) { return p.kg; }));
    var max = Math.max.apply(null, pesos.map(function (p) { return p.kg; }));
    if (max - min < 1) { max += 0.5; min -= 0.5; }
    var padL = 38, padR = 10, padT = 10, padB = 24;
    var X = function (i) { return padL + (pesos.length === 1 ? 0 : i * (w - padL - padR) / (pesos.length - 1)); };
    var Y = function (v) { return padT + (max - v) * (hh - padT - padB) / (max - min); };
    c.strokeStyle = '#2a4034'; c.fillStyle = '#9bb3a5'; c.font = '11px sans-serif'; c.lineWidth = 1;
    for (var g = 0; g <= 3; g++) {
      var v = min + (max - min) * g / 3;
      c.beginPath(); c.moveTo(padL, Y(v)); c.lineTo(w - padR, Y(v)); c.stroke();
      c.fillText(String(Math.round(v * 10) / 10).replace('.', ','), 2, Y(v) + 4);
    }
    if (state.meta.alvo && +state.meta.alvo >= min && +state.meta.alvo <= max) {
      c.setLineDash([5, 4]); c.strokeStyle = '#ffc857';
      c.beginPath(); c.moveTo(padL, Y(+state.meta.alvo)); c.lineTo(w - padR, Y(+state.meta.alvo)); c.stroke();
      c.setLineDash([]);
    }
    c.strokeStyle = '#3ddc84'; c.lineWidth = 2.5; c.beginPath();
    pesos.forEach(function (p, i) { if (i === 0) c.moveTo(X(i), Y(p.kg)); else c.lineTo(X(i), Y(p.kg)); });
    c.stroke();
    c.fillStyle = '#3ddc84';
    pesos.forEach(function (p, i) { c.beginPath(); c.arc(X(i), Y(p.kg), 3.5, 0, 6.3); c.fill(); });
    c.fillStyle = '#9bb3a5';
    c.fillText(fmtDataCurta(pesos[0].d).slice(0, 5), padL, hh - 6);
    var ult = fmtDataCurta(pesos[pesos.length - 1].d).slice(0, 5);
    c.fillText(ult, w - padR - 30, hh - 6);
  }

  /* ---------- modal: vontade de iFood ---------- */
  function abrirVontade() {
    var fim = Date.now() + 10 * 60 * 1000;
    var sug = rnd(D.sugestoes);
    var html = '<h2 style="margin-top:0">🚨 Segura a onda</h2>' +
      '<p>' + esc(rnd(D.vontade)) + '</p>' +
      '<div class="timer" id="tmr">10:00</div>' +
      '<div class="card"><b>Em vez de pedir:</b><div class="hint">' + esc(sug) + '</div></div>' +
      '<button class="btn" data-act="venci">Passou! Venci o iFood 🏆</button>' +
      '<button class="btn sec" data-act="naoPassou">Não passou</button>' +
      '<button class="btn sec" data-act="fechar">Fechar</button>';
    abrirModal(html);
    timerInt = setInterval(function () {
      var t = $('#tmr');
      if (!t) { clearInterval(timerInt); timerInt = null; return; }
      var s = Math.max(0, Math.round((fim - Date.now()) / 1000));
      t.textContent = pad(Math.floor(s / 60)) + ':' + pad(s % 60);
      if (s === 0) { clearInterval(timerInt); timerInt = null; t.textContent = '00:00 ✔'; }
    }, 500);
  }
  function abrirNaoPassou() {
    if (timerInt) { clearInterval(timerInt); timerInt = null; }
    var html = '<h2 style="margin-top:0">Ok, pede com inteligência</h2><ul class="l">';
    D.dicasIfood.forEach(function (r) { html += '<li>' + esc(r) + '</li>'; });
    html += '</ul><button class="btn" data-act="pedi">Pedi, registrar sem culpa</button><button class="btn sec" data-act="venci">Pensei melhor e vou de shake 🏆</button>';
    abrirModal(html);
  }

  function abrirEdicao(dow, campo) {
    var rot = { cafe: 'Café da manhã', almoco: 'Almoço', lanche: 'Lanche', janta: 'Janta' }[campo];
    abrirModal('<h2 style="margin-top:0">' + rot + ' (' + DIAS[dow] + ')</h2><textarea id="edTxt">' + esc(state.cardapio[dow][campo]) + '</textarea>' +
      '<button class="btn" data-act="salvarEd" data-dow="' + dow + '" data-c="' + campo + '">Salvar</button><button class="btn sec" data-act="fechar">Cancelar</button>');
  }

  /* ---------- notificações ---------- */
  function plugin() {
    var C = window.Capacitor;
    if (!C || !C.Plugins || !C.Plugins.LocalNotifications) return null;
    if (C.isNativePlatform && !C.isNativePlatform()) return null;
    return C.Plugins.LocalNotifications;
  }
  function mostrarBannerPermissao() {
    var LN = plugin();
    var el = $('#bannerPerm');
    if (!LN || !el) return;
    LN.checkPermissions().then(function (r) {
      if (r.display !== 'granted' && $('#bannerPerm')) {
        $('#bannerPerm').innerHTML = '<div class="card"><b>🔔 Ative as notificações</b><div class="hint">Sem elas o app não consegue te lembrar de não abrir o iFood.</div><button class="btn" data-act="permissao">Ativar</button></div>';
      }
    }).catch(function () { /* ignora */ });
  }
  function hora(t) { var p = (t || '00:00').split(':'); return [+p[0] || 0, +p[1] || 0]; }
  function quando(base, t) { var h = hora(t); return new Date(base.getFullYear(), base.getMonth(), base.getDate(), h[0], h[1], 0, 0); }

  function montarLista() {
    var n = state.notif, lista = [], agora = Date.now() + 8000;
    var hoje = new Date();
    for (var i = 0; i < DIAS_AGENDA; i++) {
      var d = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() + i);
      var dow = d.getDay(), util = dow >= 1 && dow <= 5, key = dateKey(d), nd = diaNumero(d), livre = !!state.livre[key];
      var id = i * 20;
      var add = function (slot, quandoDate, titulo, corpo) {
        if (quandoDate.getTime() > agora) lista.push({ slot: slot, id: id + slot, at: quandoDate, title: titulo, body: corpo });
      };
      if (util) {
        if (n.lanche.on) add(1, quando(d, n.lanche.t), '🥚 Missão lanche', pick(D.lanche, nd));
        if (livre) {
          if (n.pre.on) add(2, quando(d, n.pre.t), '🎉 Dia livre', pick(D.livre, nd));
        } else {
          if (n.pre.on) add(2, quando(d, n.pre.t), '📵 Alerta de iFood', pick(D.pre, nd));
          if (n.janta.on) add(3, quando(d, n.janta.t), '🥤 Hora da janta', pick(D.janta, nd));
          if (n.checkin.on) add(4, quando(d, n.checkin.t), '✅ Como foi a janta?', pick(D.checkin, nd));
        }
        if (n.agua.on) {
          add(5, quando(d, '10:00'), '💧 Água', pick(D.agua, nd));
          add(6, quando(d, '14:00'), '💧 Água', pick(D.agua, nd + 3));
          add(7, quando(d, '17:00'), '💧 Água', pick(D.agua, nd + 5));
        }
        if (dow === 1 && n.pesagem.on) add(8, quando(d, n.pesagem.t), '⚖️ Dia da pesagem', pick(D.pesagem, nd));
      }
    }
    return lista;
  }

  var reagendando = false, pendente = false;
  function reagendar() {
    var LN = plugin();
    if (!LN) return Promise.resolve();
    if (reagendando) { pendente = true; return Promise.resolve(); }
    reagendando = true;
    return LN.checkPermissions().then(function (r) {
      if (r.display !== 'granted') return null;
      return LN.getPending().then(function (p) {
        if (p.notifications && p.notifications.length) {
          return LN.cancel({ notifications: p.notifications.map(function (x) { return { id: x.id }; }) });
        }
      }).then(function () {
        if (!state.notif.on) return null;
        var lista = montarLista().map(function (x) {
          return {
            id: x.id + 1000, title: x.title, body: x.body, largeBody: x.body,
            channelId: CANAL, smallIcon: 'ic_stat_janta',
            schedule: { at: x.at, allowWhileIdle: true }
          };
        });
        if (!lista.length) return null;
        return LN.schedule({ notifications: lista });
      });
    }).catch(function () { /* ignora */ }).then(function () {
      reagendando = false;
      if (pendente) { pendente = false; reagendar(); }
    });
  }
  function criarCanal() {
    var LN = plugin();
    if (!LN || !LN.createChannel) return Promise.resolve();
    return LN.createChannel({ id: CANAL, name: 'Lembretes da janta', description: 'Lembretes debochados do Janta em Dia', importance: 4, visibility: 1, vibration: true }).catch(function () { });
  }
  function pedirPermissao() {
    var LN = plugin();
    if (!LN) { toast('As notificações só funcionam no app instalado no celular.'); return Promise.resolve(); }
    return LN.requestPermissions().then(function (r) {
      if (r.display === 'granted') { toast('Notificações ligadas! Agora o app vai te perturbar direitinho.'); return reagendar(); }
      toast('Permissão negada. Ative nas configurações do Android para o app avisar você.');
    }).catch(function () { }).then(function () { render(); });
  }
  function testar() {
    var LN = plugin();
    if (!LN) { toast('O teste só funciona no app instalado no celular.'); return; }
    LN.checkPermissions().then(function (r) {
      if (r.display !== 'granted') { toast('Ative a permissão primeiro.'); return; }
      return LN.schedule({ notifications: [{ id: 999, title: '🥤 Teste do Janta em Dia', body: pick(D.pre, Date.now()), channelId: CANAL, smallIcon: 'ic_stat_janta', schedule: { at: new Date(Date.now() + 4000), allowWhileIdle: true } }] }).then(function () { toast('Vem uma notificação em 4 segundos. Pode sair do app.'); });
    }).catch(function () { toast('Não consegui agendar o teste.'); });
  }

  /* ---------- ações ---------- */
  var acoes = {
    nav: function (t) { view = t.getAttribute('data-v'); render(); $('#view').scrollTop = 0; },
    check: function (t) {
      var c = t.getAttribute('data-c');
      var dd = diaDados(dateKey(new Date()));
      dd[c] = !dd[c];
      save(); render();
      if (c === 'janta' && dd.janta) toast(rnd(D.venci));
    },
    agua: function (t) {
      var dd = diaDados(dateKey(new Date()));
      dd.agua = Math.max(0, Math.min(12, dd.agua + (+t.getAttribute('data-n'))));
      save(); render();
    },
    vontade: abrirVontade,
    naoPassou: abrirNaoPassou,
    venci: function () {
      var dd = diaDados(dateKey(new Date()));
      dd.venci++; state.vitorias++;
      save(); fecharModal(); render(); toast(rnd(D.venci));
    },
    pedi: function () {
      var dd = diaDados(dateKey(new Date()));
      dd.pediu++;
      save(); fecharModal(); render(); toast(rnd(D.pediu));
    },
    fechar: fecharModal,
    editar: function (t) { abrirEdicao(+t.getAttribute('data-dow'), t.getAttribute('data-c')); },
    salvarEd: function (t) {
      var v = $('#edTxt').value.trim();
      if (v) { state.cardapio[+t.getAttribute('data-dow')][t.getAttribute('data-c')] = v; save(); }
      fecharModal(); render();
    },
    resetCardapio: function () {
      abrirModal('<h2 style="margin-top:0">Voltar ao padrão?</h2><p class="hint">Suas edições no cardápio serão perdidas.</p><button class="btn" data-act="resetCardapioOk">Sim, voltar ao padrão</button><button class="btn sec" data-act="fechar">Cancelar</button>');
    },
    resetCardapioOk: function () { state.cardapio = clone(D.cardapioPadrao); save(); fecharModal(); render(); },
    salvarPeso: function () {
      var v = parseFloat(String($('#pesoIn').value).replace(',', '.'));
      if (!(v >= 30 && v <= 400)) { toast('Digite um peso válido, por exemplo 109,5'); return; }
      var k = dateKey(new Date());
      state.pesos = state.pesos.filter(function (p) { return p.d !== k; });
      state.pesos.push({ d: k, kg: Math.round(v * 10) / 10 });
      save(); render(); toast('Peso registrado. Um passo de cada vez!');
    },
    delPeso: function (t) {
      var k = t.getAttribute('data-d');
      state.pesos = state.pesos.filter(function (p) { return p.d !== k; });
      save(); render();
    },
    salvarMeta: function () {
      var raw = String($('#metaIn').value).replace(',', '.').trim();
      if (raw === '') { state.meta.alvo = ''; save(); render(); return; }
      var v = parseFloat(raw);
      if (!(v >= 30 && v <= 400)) { toast('Digite uma meta válida.'); return; }
      state.meta.alvo = Math.round(v * 10) / 10; save(); render(); toast('Meta salva!');
    },
    permissao: pedirPermissao,
    testar: testar,
    apagar: function () {
      abrirModal('<h2 style="margin-top:0">Apagar tudo?</h2><p class="hint">Peso, histórico, checklists e cardápio editado serão apagados do celular. Não tem volta.</p><button class="btn red" data-act="apagarOk">Apagar tudo</button><button class="btn sec" data-act="fechar">Cancelar</button>');
    },
    apagarOk: function () { state = padrao(); save(); fecharModal(); render(); reagendar(); toast('Tudo apagado. Recomeço total!'); }
  };

  var mudancas = {
    livreHoje: function (t) { setLivre(dateKey(new Date()), t.checked); },
    livreDia: function (t) { setLivre(t.getAttribute('data-k'), t.checked); },
    nOn: function (t) { state.notif.on = t.checked; save(); reagendar(); },
    nLiga: function (t) { state.notif[t.getAttribute('data-id')].on = t.checked; save(); reagendar(); },
    nTempo: function (t) { if (t.value) { state.notif[t.getAttribute('data-id')].t = t.value; save(); reagendar(); } },
    nAgua: function (t) { state.notif.agua.on = t.checked; save(); reagendar(); }
  };
  function setLivre(key, on) {
    var seg = segundaDaSemana(parseKey(key));
    if (on) {
      if (livresNaSemana(seg) >= 2) toast('Já são 2 dias livres nessa semana. Tudo bem, a decisão é sua, mas o app vai estar de olho. 👀');
      state.livre[key] = true;
    } else {
      delete state.livre[key];
    }
    save(); render(); reagendar();
  }

  document.addEventListener('click', function (e) {
    if (e.target.id === 'modal') { fecharModal(); return; }
    var t = e.target.closest('[data-act]');
    if (!t) return;
    var f = acoes[t.getAttribute('data-act')];
    if (f) f(t, e);
  });
  document.addEventListener('change', function (e) {
    var t = e.target.closest('[data-chg]');
    if (!t) return;
    var f = mudancas[t.getAttribute('data-chg')];
    if (f) f(t, e);
  });
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) { render(); reagendar(); }
  });

  /* ---------- início ---------- */
  render();
  criarCanal().then(function () {
    var LN = plugin();
    if (LN && !state.askedPerm) {
      state.askedPerm = true; save();
      return pedirPermissao();
    }
    return reagendar();
  });
})();
