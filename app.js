{
  const $ = (id) => document.getElementById(id);
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const reais = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const bola = (c) => `<i style="background:${esc(c.cor)}"></i>`;
  const foto = (p, c, f, i) => `<img src="${esc(f)}" alt="${esc(`${p.nome}, ${c.nome}, foto ${i + 1}`)}" loading="lazy"${p.fundo ? ` style="object-fit:contain;background:${esc(p.fundo)}"` : ""}>`;
  // Na vitrine, as fotos da primeira cor passam com setas (mouse) ou arrastando (celular)
  const fotos = (p) => (p.cores[0].fotos || []).map((f, i) => foto(p, p.cores[0], f, i)).join("") || `<img class="sem-foto" src="logo.svg" alt="${esc(p.nome)}, foto em breve">`;
  const setas = (p) => {
    const n = p.cores[0].fotos?.length || 0, seta = (d, t, c) => `<button type="button" data-d="${d}" aria-label="${t} foto de ${esc(p.nome)}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${c}"/></svg></button>`;
    return n < 2 ? "" : `<div class="setas">${seta(-1, "Voltar uma", "M15 5l-7 7 7 7")}${seta(1, "Próxima", "M9 5l7 7-7 7")}<span class="pontos" aria-hidden="true">${'<i></i>'.repeat(n).replace("<i>", '<i class="aqui">')}</span></div>`;
  };

  // Instagram: no celular abre o aplicativo; no computador, o perfil no navegador.
  // Android vai direto para a conversa. No iPhone só dá para abrir o perfil, e a cliente toca em Mensagem.
  // Dentro da prévia (página embutida em outra) só funcionam links comuns.
  const perfilWeb = `https://www.instagram.com/${LOJA.instagram}/`;
  const aparelho = window.top !== window.self ? "previa" : /Android/i.test(navigator.userAgent) ? "android" : /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) ? "iphone" : "computador";
  const intent = (destino) => `intent://${destino}#Intent;scheme=https;package=com.instagram.android;S.browser_fallback_url=${encodeURIComponent(perfilWeb)};end`;
  const linkInsta = (conversa) => aparelho === "android" ? intent(conversa ? `ig.me/m/${LOJA.instagram}` : `www.instagram.com/${LOJA.instagram}/`) : aparelho === "iphone" ? `instagram://user?username=${LOJA.instagram}` : perfilWeb;
  const novaAba = aparelho === "computador" || aparelho === "previa" ? ' target="_blank" rel="noopener"' : "";
  const comoColar = aparelho === "android" ? "Agora é só colar na conversa." : "No perfil da Bellum, clique em Mensagem e cole.";

  let categoria = "Todas";

  function vitrine() {
    const categorias = [...new Set(PECAS.map((p) => p.categoria))];
    $("categorias").hidden = categorias.length < 2;
    $("categorias").innerHTML = ["Todas", ...categorias].map((c) => `<button type="button" data-v="${esc(c)}" aria-pressed="${c === categoria}">${esc(c)}</button>`).join("");
    const secao = (id, titulo, lista) => lista.length ? `<section id="${id}"><h2>${esc(titulo)}</h2><ul class="grade so${lista.length}">${lista.map(cartao).join("")}</ul></section>` : "";
    // "Todas" separa por coleção. Com filtro, é uma lista só, para não repetir peça que está em duas coleções.
    $("grades").innerHTML = categoria === "Todas"
      ? COLECOES.map((c) => secao(c.id, c.nome, PECAS.filter((p) => [p.colecao].flat().includes(c.id)))).join("")
      : secao("filtradas", categoria, PECAS.filter((p) => p.categoria === categoria));
  }
  const cartao = (p) => `<li><a href="#${p.id}"><div class="fotos">${fotos(p)}</div><h3>${esc(p.nome)}</h3>
      <div class="linha"><span class="preco">${reais(p.preco)}</span><span class="bolas" role="img" aria-label="Cores: ${esc(p.cores.map((c) => c.nome).join(", "))}">${p.cores.map(bola).join("")}</span></div></a>${setas(p)}</li>`;
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".setas button"); if (!b) return;
    const li = b.closest("li"), f = li.querySelector(".fotos"), n = f.children.length;
    li.dataset.foto = (+(li.dataset.foto || 0) + +b.dataset.d + n) % n;
    f.scrollTo({ left: li.dataset.foto * f.clientWidth });
  });
  document.addEventListener("scroll", (e) => {
    if (!e.target.classList?.contains("fotos")) return;
    const i = Math.round(e.target.scrollLeft / e.target.clientWidth);
    e.target.closest("li").querySelectorAll(".pontos i").forEach((x, k) => x.classList.toggle("aqui", k === i));
  }, true);
  document.addEventListener("scrollend", (e) => { if (e.target.classList?.contains("fotos")) e.target.closest("li").dataset.foto = Math.round(e.target.scrollLeft / e.target.clientWidth); }, true);
  $("categorias").addEventListener("click", (e) => {
    const v = e.target.closest("button")?.dataset.v;
    if (!v) return;
    categoria = v;
    vitrine();
    [...$("categorias").children].find((x) => x.dataset.v === v)?.focus();
  });

  let peca, cor, tamanho, nFoto, opcao;
  const nome = (p) => (p.categoria === "Óculos" ? `Óculos ${p.nome}` : p.nome);
  const combinam = (p) => [...new Set(CONJUNTOS.filter((g) => g.includes(p.id)).flat())].filter((id) => id !== p.id).map((id) => PECAS.find((x) => x.id === id)).filter(Boolean);
  const verbo = (p) => (p.tipo === "brecho" ? "Reservar" : "Encomendar");
  const tamanhosDe = (p, c) => c.tamanhos || p.tamanhos || [];

  // Pedido: fica guardado no navegador da cliente. Nome e preço vêm sempre de pecas.js.
  let pedido = [];
  try { pedido = JSON.parse(localStorage.getItem("bellum-pedido")) || []; } catch { /* sem armazenamento, vale só para esta visita */ }
  const itens = () => pedido.map((l) => {
    const p = PECAS.find((x) => x.id === l.id), c = p?.cores.find((x) => x.nome === l.cor), o = p?.opcoes?.find((x) => x.nome === l.opcao);
    return c && (!p.opcoes || o) && (l.tamanho ? tamanhosDe(p, c).includes(l.tamanho) : !tamanhosDe(p, c).length) ? { l, p, c, o, preco: (o || p).preco } : null;
  }).filter(Boolean);
  const total = (lista) => lista.reduce((t, i) => t + i.preco * i.l.qtd, 0);
  function guardar() {
    pedido = itens().map((i) => i.l);
    try { localStorage.setItem("bellum-pedido", JSON.stringify(pedido)); } catch { /* idem */ }
    const n = pedido.reduce((t, l) => t + l.qtd, 0);
    $("quantos").textContent = n; $("quantos").hidden = !n;
    $("carrinho").setAttribute("aria-label", `Pedido, ${n === 1 ? "1 peça" : `${n} peças`}`);
  }
  function adicionar(p, c, t, o, somar = true) {
    const novo = { id: p.id, cor: c.nome, tamanho: t || null, opcao: o?.nome || null, qtd: 1 };
    const igual = pedido.find((l) => ["id", "cor", "tamanho", "opcao"].every((k) => l[k] === novo[k]));
    if (!igual) pedido.push(novo); else if (somar && p.tipo !== "brecho") igual.qtd++;
    guardar();
  }
  const detalhes = ({ l, p, o }) => [o?.nome, `${p.rotuloCor || "Cor"}: ${l.cor}`, l.tamanho && `Tamanho: ${l.tamanho}`].filter(Boolean);
  function mensagem() {
    const lista = itens(), soReserva = lista.every((i) => i.p.tipo === "brecho"), varias = lista.length > 1 || lista[0]?.l.qtd > 1;
    return [`Oi, ${LOJA.nome}! Quero ${soReserva ? "reservar" : "encomendar"} ${varias ? "estas peças" : "esta peça"}:`, "",
      ...lista.flatMap((i) => [`${i.l.qtd}x ${nome(i.p)}${i.p.tipo === "brecho" && !soReserva ? " (reserva)" : ""}`, ...detalhes(i), `Preço: ${reais(i.preco)}${i.l.qtd > 1 ? ` cada, ${reais(i.preco * i.l.qtd)}` : ""}`, ""]),
      ...(varias ? [`Total: ${reais(total(lista))}`, ""] : []), "Vou retirar na loja."].join("\n");
  }
  function verPedido() {
    const lista = itens();
    $("pedido-tela").innerHTML = `<section class="faixa carrinho"><h1 tabindex="-1" id="titulo-pedido">Seu pedido</h1>${lista.length ? `
      <div class="colunas"><ul id="linhas">${lista.map((i, n) => `<li>${i.c.fotos?.length ? foto(i.p, i.c, i.c.fotos[0], 0) : '<img class="sem-foto" src="logo.svg" alt="">'}
        <div><h2><a href="#${i.p.id}">${esc(nome(i.p))}</a></h2><p>${detalhes(i).map(esc).join("<br>")}</p><p class="preco">${reais(i.preco * i.l.qtd)}</p>
        <div class="acoes">${i.p.tipo === "brecho" ? "" : `<span class="qtd"><button type="button" data-n="${n}" data-f="menos" aria-label="Diminuir ${esc(nome(i.p))}"${i.l.qtd < 2 ? " disabled" : ""}>−</button><b aria-label="Quantidade">${i.l.qtd}</b><button type="button" data-n="${n}" data-f="mais" aria-label="Aumentar ${esc(nome(i.p))}">+</button></span>`}
        <button type="button" class="tirar" data-n="${n}" data-f="tirar" aria-label="Tirar ${esc(nome(i.p))} do pedido">Tirar</button></div></div></li>`).join("")}</ul>
      <div class="resumo"><p class="total" role="status">Total <b>${reais(total(lista))}</b></p><p class="nota">O pagamento não é feito no site. Você retira na loja.</p>
        <div class="envio"><p><b>Copie o pedido e cole na conversa com a gente:</b></p><pre id="texto">${esc(mensagem())}</pre><a class="botao" id="enviar" href="${linkInsta(true)}"${novaAba}>Copiar e abrir o Instagram</a><p id="copiado" role="status"></p><p>${aparelho === "computador" ? "No computador, o Instagram pede para você entrar na sua conta. Pelo celular, abre direto no aplicativo." : `Não abriu? <a href="${perfilWeb}" target="_blank" rel="noopener">Ver o perfil no navegador</a>`}</p><button type="button" class="tirar" id="esvaziar" hidden>Já enviei. Esvaziar o pedido</button></div>
        <a class="voltar" href="#pecas">Continuar escolhendo</a></div></div>` : `<p class="vazio">Você ainda não escolheu nenhuma peça.</p><a class="botao" href="#pecas">Ver as peças</a>`}</section>`;
    $("linhas")?.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      const { n, f } = b.dataset, l = lista[n].l;
      if (f === "tirar") pedido.splice(pedido.indexOf(l), 1); else l.qtd += f === "mais" ? 1 : -1;
      guardar(); verPedido();
      const alvo = f !== "tirar" && $("linhas").querySelector(`[data-n="${n}"][data-f="${f}"]:not(:disabled)`);
      (alvo || $("titulo-pedido")).focus({ preventScroll: true });
    });
    $("enviar")?.addEventListener("click", () => {
      $("esvaziar").hidden = false;
      const falhou = () => { getSelection().selectAllChildren($("texto")); $("copiado").textContent = "Não deu para copiar sozinho. O pedido está selecionado: copie e cole na conversa."; };
      if (!navigator.clipboard) return falhou();
      navigator.clipboard.writeText(mensagem()).then(() => { $("copiado").textContent = `Pedido copiado. ${comoColar}`; }, falhou);
    });
    $("esvaziar")?.addEventListener("click", () => { pedido = []; guardar(); verPedido(); $("titulo-pedido").focus(); });
  }

  // Sugestão de conjunto: a cliente escolhe cor e tamanho ali mesmo.
  const lista = (rotulo, campo, itens, vazio) => itens.length > 1 ? `<label>${esc(rotulo)}<select data-c="${campo}">${vazio ? '<option value="">Escolha</option>' : ""}${itens.map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join("")}</select></label>` : "";
  const sugestao = (q) => `<li data-id="${q.id}">${cartao(q).slice(4, -5)}<div class="escolhas">${lista("O que levar", "opcao", (q.opcoes || []).map((o) => [o.nome, `${o.nome}: ${reais(o.preco)}`]))}${lista(q.rotuloCor || "Cor", "cor", q.cores.map((c) => [c.nome, c.nome]))}${lista("Tamanho", "tamanho", tamanhosDe(q, q.cores[0]).map((t) => [t, t]), true)}</div>
      <button type="button" class="incluir">Adicionar ao pedido</button><p class="aviso" role="status"></p></li>`;
  const feito = '<b>Adicionado ao pedido.</b> <a href="#pedido">Ver pedido</a>';

  function abrir(p) {
    peca = p; cor = p.cores[0]; nFoto = 0; tamanho = null; opcao = p.opcoes?.[0];
    const sugestoes = combinam(p);
    const info = [["Material", p.material], ["Estado", p.estado]].filter((x) => x[1]).map(([a, b]) => `<dt>${a}</dt><dd>${esc(b)}</dd>`).join("");
    $("detalhe").innerHTML = `<article class="peca faixa"><a class="voltar seta" id="voltar" href="#pecas"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H4M10 5.500L3.500 12l6.500 6.500"/></svg>Voltar</a><div id="galeria"></div><div class="ficha">
      <div><h1 tabindex="-1" id="nome">${esc(p.nome)}</h1><p class="preco" id="preco"></p></div><p>${esc(p.texto)}</p>
      ${p.opcoes ? `<fieldset><legend>O que você quer levar</legend><div class="opcoes" id="opcoes">${p.opcoes.map((o, i) => `<button type="button" data-i="${i}">${esc(o.nome)}: ${reais(o.preco)}</button>`).join("")}</div></fieldset>` : ""}
      <fieldset${p.cores.length < 2 ? " hidden" : ""}><legend>${esc(p.rotuloCor || "Cor")}</legend><div class="opcoes cores" id="cores">${p.cores.map((c, i) => `<button type="button" data-i="${i}">${bola(c)}${esc(c.nome)}</button>`).join("")}</div></fieldset>
      <fieldset id="bloco-tamanho"><legend>Tamanho</legend><div class="opcoes" id="tamanhos"></div>${p.aviso ? `<p class="nota">${esc(p.aviso)}</p>` : ""}<p class="erro" id="erro" role="alert"></p>${p.medidas ? `<details class="medidas"><summary>Tabela de medidas</summary><table><caption>Medidas do corpo, em centímetros</caption><thead><tr>${p.medidas.titulos.map((t) => `<th scope="col">${esc(t)}</th>`).join("")}</tr></thead><tbody>${p.medidas.linhas.map(([t, ...v]) => `<tr><th scope="row">${esc(t)}</th>${v.map((x) => `<td>${esc(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></details>` : ""}</fieldset>
      ${info && `<dl>${info}</dl>`}
      <div class="pedir"><button type="button" class="botao claro" id="adicionar">Adicionar ao pedido</button><button type="button" class="botao" id="pedir">${verbo(p)}</button><p class="aviso" id="feito" role="status"></p><p>O pedido vai pelo Instagram. O pagamento não é feito no site, e você retira a peça na loja.</p></div>
      </div></article>${sugestoes.length ? `<section class="faixa sugestoes"><h2>Que tal completar o conjunto?</h2><ul class="grade" id="sugestoes">${sugestoes.map(sugestao).join("")}</ul></section>` : ""}`;
    // Volta para onde a cliente estava; se ela abriu a peça por um link direto, vai para a vitrine
    $("voltar").addEventListener("click", (e) => { if (history.state?.n > 0) { e.preventDefault(); history.back(); } });
    $("sugestoes")?.addEventListener("change", (e) => {
      if (e.target.dataset.c !== "cor") return;
      const li = e.target.closest("li"), q = PECAS.find((x) => x.id === li.dataset.id), t = li.querySelector("[data-c=tamanho]");
      const c = q.cores.find((x) => x.nome === e.target.value), ts = tamanhosDe(q, c), antes = t?.value;
      if (t) { t.innerHTML = `<option value="">Escolha</option>${ts.map((x) => `<option>${esc(x)}</option>`).join("")}`; t.value = ts.includes(antes) ? antes : ""; }
    });
    $("sugestoes")?.addEventListener("click", (e) => {
      if (!e.target.closest("button")) return;
      const li = e.target.closest("li"), q = PECAS.find((x) => x.id === li.dataset.id), v = (k) => li.querySelector(`[data-c=${k}]`)?.value;
      const c = q.cores.find((x) => x.nome === v("cor")) || q.cores[0], ts = tamanhosDe(q, c), t = v("tamanho") || (ts.length === 1 ? ts[0] : null);
      const aviso = li.querySelector(".aviso");
      if (ts.length && !t) { aviso.innerHTML = '<span class="erro">Escolha um tamanho.</span>'; li.querySelector("[data-c=tamanho]")?.focus(); return; }
      adicionar(q, c, t, q.opcoes && (q.opcoes.find((o) => o.nome === v("opcao")) || q.opcoes[0]));
      aviso.innerHTML = feito;
    });
    $("opcoes")?.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { opcao = p.opcoes[b.dataset.i]; atualizar(); } });
    $("cores").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { cor = p.cores[b.dataset.i]; nFoto = 0; atualizar(); } });
    $("galeria").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { nFoto = +b.dataset.i; atualizar(); $("galeria").querySelector("[aria-pressed=true]").focus(); } });
    $("tamanhos").addEventListener("click", (e) => { const v = e.target.closest("button")?.dataset.t; if (v) { tamanho = v; $("erro").textContent = ""; atualizar(); [...$("tamanhos").children].find((x) => x.dataset.t === v).focus(); } });
    const pronto = () => {
      if (!tamanhosDe(peca, cor).length || tamanho) return true;
      $("erro").textContent = "Escolha um tamanho para continuar."; $("tamanhos").firstElementChild.focus();
    };
    $("adicionar").addEventListener("click", () => { if (pronto()) { adicionar(peca, cor, tamanho, opcao); $("feito").innerHTML = feito; } });
    // Encomendar leva direto ao pedido, sem repetir a peça que já foi adicionada
    $("pedir").addEventListener("click", () => { if (pronto()) { adicionar(peca, cor, tamanho, opcao, false); location.hash = "pedido"; } });
    atualizar();
  }
  function atualizar() {
    const fs = cor.fotos || [], ts = tamanhosDe(peca, cor);
    if (ts.length === 1) tamanho = ts[0]; else if (!ts.includes(tamanho)) tamanho = null;
    $("galeria").innerHTML = (fs.length ? foto(peca, cor, fs[nFoto], nFoto).replace("<img", '<img class="principal"') : `<img class="sem-foto" src="logo.svg" alt="Foto em breve">`) +
      (fs.length > 1 ? `<div class="minis">${fs.map((f, i) => `<button type="button" data-i="${i}" aria-label="Ver foto ${i + 1}" aria-pressed="${i === nFoto}"><img src="${esc(f)}" alt=""></button>`).join("")}</div>` : "");
    [...$("cores").children].forEach((b) => b.setAttribute("aria-pressed", peca.cores[b.dataset.i] === cor));
    if (opcao) [...$("opcoes").children].forEach((b) => b.setAttribute("aria-pressed", peca.opcoes[b.dataset.i] === opcao));
    $("preco").textContent = reais((opcao || peca).preco);
    $("bloco-tamanho").hidden = !ts.length;
    $("tamanhos").innerHTML = ts.map((t) => `<button type="button" data-t="${esc(t)}" aria-pressed="${t === tamanho}">${esc(t)}</button>`).join("");
    $("feito").textContent = "";
  }

  let passo = history.state?.n || 0, altura = 0;
  history.replaceState({ n: passo }, "");
  function rota(e) {
    // Entrada sem número é página nova; com número, a cliente voltou ou avançou no navegador
    const voltou = !!e && history.state?.n != null;
    if (e && !voltou) history.replaceState({ n: ++passo }, ""); else passo = history.state?.n || 0;
    if (e && !$("vitrine").hidden) altura = scrollY;
    const id = location.hash.slice(1), p = PECAS.find((x) => x.id === id), carrinho = id === "pedido";
    $("vitrine").hidden = !!p || carrinho; $("detalhe").hidden = !p; $("pedido-tela").hidden = !carrinho;
    if (p) abrir(p); else if (carrinho) verPedido();
    if (p || carrinho) { scrollTo({ top: 0, behavior: "instant" }); $(p ? "nome" : "titulo-pedido").focus({ preventScroll: true }); }
    else if (voltou) requestAnimationFrame(() => scrollTo({ top: altura, behavior: "instant" }));
    else if (id) $(id)?.scrollIntoView({ behavior: "instant" });
  }

  // Papéis rasgados da capa
  let s = 7;
  const acaso = () => (s = (s * 16807) % 2147483647) / 2147483647 - 0.5;
  function papel(x, y, w, h, cor, giro) {
    const borda = (m, a) => {
      const pts = [], n = 26, anda = (x0, y0, x1, y1) => { for (let i = 0; i < n; i++) pts.push([x0 + (x1 - x0) * i / n + acaso() * a, y0 + (y1 - y0) * i / n + acaso() * a]); };
      anda(-m, -m, w + m, -m); anda(w + m, -m, w + m, h + m); anda(w + m, h + m, -m, h + m); anda(-m, h + m, -m, -m);
      return "M" + pts.map((q) => q.map((v) => v.toFixed(1)).join(" ")).join("L") + "Z";
    };
    return `<g transform="translate(${x} ${y}) rotate(${giro} ${w / 2} ${h / 2})"><path d="${borda(6, 7)}" fill="#fffaf2"/><path d="${borda(0, 7)}" fill="${cor}"/></g>`;
  }
  $("papeis").innerHTML = papel(290, 24, 300, 250, "#74c6cf", 3) + papel(10, 190, 270, 330, "#ef8a5c", -3) + papel(330, 330, 240, 190, "#7d1f3a", -4) + papel(70, 40, 200, 180, "#d9c4a8", -6);

  document.querySelectorAll("[data-insta]").forEach((a) => { a.href = linkInsta(false); if (!novaAba) a.removeAttribute("target"); });
  // Fotos da capa: três sorteios que não repetem a foto anterior, nem entre uma visita e outra
  const colagem = document.querySelector(".colagem"), quadros = [...colagem.querySelectorAll("div")];
  const ehAcessorio = (p) => p.categoria === "Óculos" || p.categoria === "Acessórios";
  const tiragem = (acessorio, qual) => PECAS.filter((p) => ehAcessorio(p) === acessorio).flatMap((p) => p.cores.filter((c) => c.fotos?.length).map((c) => ({ p, c, f: c.fotos.at(qual) })));
  const meio = CAPA.meio.flatMap((f) => PECAS.flatMap((p) => p.cores.filter((c) => c.fotos?.includes(f)).map((c) => ({ p, c, f })))), acessorios = tiragem(true, 0), outras = tiragem(false, -1).filter((x) => [x.p.colecao].flat().includes(CAPA.colecao));
  let vistas = [];
  try { vistas = JSON.parse(localStorage.getItem("bellum-capa")) || []; } catch { /* sem armazenamento, sorteia igual */ }
  let atuais = vistas.slice(-3);
  function sortear() {
    // o meio passa por todas as blusas antes de repetir
    let livres = meio.filter((x) => !vistas.includes(x.f));
    if (!livres.length) { vistas = vistas.slice(-3); livres = meio.filter((x) => !vistas.includes(x.f)); }
    const um = (lista) => lista[Math.floor(Math.random() * lista.length)], a = um(livres.length ? livres : meio);
    // sorteia primeiro a peça e depois a cor, para peça com muitas cores não aparecer demais
    const peca = (lista) => { const p = um([...new Set(lista.map((x) => x.p))]); return um(lista.filter((x) => x.p === p)); };
    const novas = [a, peca(acessorios.filter((x) => !atuais.includes(x.f))), peca(outras.filter((x) => x.p !== a.p && !atuais.includes(x.f)))];
    atuais = novas.map((x) => x.f);
    vistas = [...vistas.filter((f) => meio.some((x) => x.f === f)), ...atuais.slice(1), a.f];
    try { localStorage.setItem("bellum-capa", JSON.stringify(vistas)); } catch { /* idem */ }
    return novas;
  }
  const parado = matchMedia("(prefers-reduced-motion: reduce)");
  function trocarCapa(primeira) {
    sortear().forEach(async (x, i) => {
      const img = new Image();
      img.alt = `${nome(x.p)}, ${x.c.nome}`; img.src = x.f;
      if (primeira) quadros[i].append(img);
      try { await img.decode(); } catch { if (!primeira) return; }
      const forma = img.naturalHeight / img.naturalWidth;
      img.classList.toggle("larga", i === 2 && (forma < 0.85 || forma > 1.36)); // foto comprida aparece inteira
      if (primeira) return;
      quadros[i].append(img);
      await img.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900, delay: i * 180, fill: "backwards", easing: "ease" }).finished.catch(() => {});
      while (quadros[i].firstChild !== img) quadros[i].firstChild.remove();
    });
  }
  trocarCapa(true);
  // Com o mouse em cima, a aba escondida ou movimento reduzido no aparelho, a capa fica parada
  setInterval(() => { if (!parado.matches && !document.hidden && !$("vitrine").hidden && !colagem.matches(":hover")) trocarCapa(); }, CAPA.segundos * 1000);

  vitrine();
  guardar();
  addEventListener("hashchange", rota);
  rota();
}
