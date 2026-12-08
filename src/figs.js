
/* ---------- キャラクター（コードで描いた仮の絵。ART に画像を入れると差し替わる） ---------- */
function chara(w, m) {
  if (ART[w]) return `<img class="art" src="${ART[w].replace("{m}", m)}" alt="${CHARS[w].jp}">`;
  if (w === "gen") {
    const eyes = {
      happy: `<path d="M38 52 q4 -5 8 0 M56 52 q4 -5 8 0" stroke="#2b2b2b" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
      oops: `<circle cx="42" cy="52" r="3.6" fill="#fff" stroke="#2b2b2b" stroke-width="1.6"/><circle cx="60" cy="52" r="3.6" fill="#fff" stroke="#2b2b2b" stroke-width="1.6"/><circle cx="42" cy="52" r="1.4" fill="#2b2b2b"/><circle cx="60" cy="52" r="1.4" fill="#2b2b2b"/>`,
      think: `<circle cx="43" cy="50" r="2.4" fill="#2b2b2b"/><circle cx="61" cy="50" r="2.4" fill="#2b2b2b"/>`
    }[m] || `<circle cx="42" cy="52" r="2.6" fill="#2b2b2b"/><circle cx="60" cy="52" r="2.6" fill="#2b2b2b"/>`;
    const mouth = { happy: `<path d="M43 61 q8 9 16 0 z" fill="#c2413b"/>`, oops: `<path d="M43 64 q4 -4 8 0 q4 4 8 0" stroke="#2b2b2b" stroke-width="2" fill="none"/>`, think: `<path d="M45 63 h11" stroke="#2b2b2b" stroke-width="2.2" stroke-linecap="round"/>` }[m] || `<path d="M45 61 q6 5 12 0" stroke="#2b2b2b" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
    const fx = { happy: `<path d="M84 18 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#f2b134"/>`, oops: `<path d="M80 34 q5 8 0 12 q-5 -4 0 -12z" fill="#7cc4ff"/>`, think: `<text x="80" y="30" font-size="22" font-weight="900" fill="#1453b0">?</text>` }[m] || "";
    return `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M18 100 q2 -22 33 -24 q31 2 33 24z" fill="#1453b0"/><path d="M44 78 l7 9 7 -9z" fill="#fff"/><circle cx="51" cy="54" r="21" fill="#f6d7b0"/><path d="M27 50 q-1 -30 24 -31 q25 1 24 31 q-12 -8 -24 -8 q-12 0 -24 8z" fill="#f2b134" stroke="#7a4b00" stroke-width="1.5"/><path d="M33 31 q18 -10 36 0" stroke="#1453b0" stroke-width="5" fill="none"/><path d="M30 49 h42" stroke="#7a4b00" stroke-width="2"/>${eyes}${mouth}<circle cx="35" cy="60" r="3.2" fill="#f4a3a3" opacity=".7"/><circle cx="67" cy="60" r="3.2" fill="#f4a3a3" opacity=".7"/>${fx}</svg>`;
  }
  const hand = m === "stop" ? `<path d="M80 52 v-22" stroke="#e9eef6" stroke-width="7" stroke-linecap="round"/><circle cx="80" cy="26" r="7" fill="#fff" stroke="#14213a" stroke-width="1.5"/>` : `<path d="M80 56 q8 8 4 18" stroke="#e9eef6" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  const face = m === "stop"
    ? `<path d="M35 38 l10 4 M65 38 l-10 4" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><circle cx="41" cy="48" r="3" fill="#fff"/><circle cx="59" cy="48" r="3" fill="#fff"/><path d="M42 60 h16" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`
    : m === "ok"
    ? `<path d="M36 48 q5 -6 10 0 M54 48 q5 -6 10 0" stroke="#fff" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M41 57 q9 9 18 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`
    : `<circle cx="41" cy="47" r="3" fill="#fff"/><circle cx="59" cy="47" r="3" fill="#fff"/><path d="M43 58 q7 5 14 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const fx = m === "ok" ? `<circle cx="17" cy="20" r="9" fill="none" stroke="#24935a" stroke-width="4"/>` : m === "stop" ? `<path d="M10 14 l14 14 M24 14 l-14 14" stroke="#d23c3c" stroke-width="4" stroke-linecap="round"/>` : "";
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="46" y="76" width="8" height="24" fill="#8a94a6"/><circle cx="50" cy="48" r="31" fill="#fff"/><circle cx="50" cy="48" r="27" fill="#1453b0"/><rect x="31" y="43" width="16" height="10" rx="4" fill="none" stroke="#fff" stroke-width="1.6"/><rect x="53" y="43" width="16" height="10" rx="4" fill="none" stroke="#fff" stroke-width="1.6"/>${face}${hand}${fx}</svg>`;
}

/* ---------- 動く図のしくみ ---------- */
const reduce = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };
const lerp = (a, b, f) => a + (b - a) * f;
function anim(svg, actors, events, dur, reset) {
  let raf = 0, t0 = 0, fired = 0;
  const els = actors.map(a => svg.querySelector(a.sel));
  const pose = t => actors.forEach((a, i) => {
    const k = a.k; let j = 0;
    while (j < k.length - 1 && k[j + 1][0] <= t) j++;
    const p = k[j], q = k[Math.min(j + 1, k.length - 1)];
    const f = q[0] > p[0] ? Math.min(1, Math.max(0, (t - p[0]) / (q[0] - p[0]))) : 0;
    const e = f < .5 ? 2 * f * f : 1 - (-2 * f + 2) ** 2 / 2;
    const g = a.lin ? f : e;
    if (els[i]) els[i].setAttribute("transform", `translate(${lerp(p[1], q[1], g).toFixed(1)} ${lerp(p[2], q[2], g).toFixed(1)}) rotate(${lerp(p[3] || 0, q[3] || 0, g).toFixed(1)})`);
  });
  const frame = now => {
    const t = (now - t0) / 1000;
    while (fired < events.length && events[fired][0] <= t) events[fired++][1]();
    pose(Math.min(t, dur));
    if (t < dur) raf = requestAnimationFrame(frame);
  };
  return {
    play() { cancelAnimationFrame(raf); if (reset) reset(); fired = 0; t0 = performance.now(); raf = requestAnimationFrame(frame); },
    stop() { cancelAnimationFrame(raf); },
    show(t) { cancelAnimationFrame(raf); if (reset) reset(); fired = 0; while (fired < events.length && events[fired][0] <= t) events[fired++][1](); pose(t); }
  };
}
function autoplay(el, a) {
  if (reduce()) { a.show(0); return; }
  a.show(0);
  try {
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); a.play(); } }, { threshold: .45 });
    io.observe(el);
  } catch (e) { a.play(); }
}

/* ---------- 絵の部品（上から見た図、上向きが進行方向） ---------- */
const S = {
  mop: (id, c = "#1453b0") => `<g id="${id}"><rect x="-4.5" y="-12" width="9" height="24" rx="4.5" fill="${c}" stroke="#fff" stroke-width="1"/><rect x="-7" y="-9" width="14" height="2.6" rx="1.3" fill="#222"/><circle cy="2" r="4.8" fill="#f2b134" stroke="#7a4b00" stroke-width="1"/><circle class="ind" cx="5.5" cy="-11" r="2.4" fill="#ffb000"/></g>`,
  car: (id, c = "#e8edf5") => `<g id="${id}"><rect x="-10" y="-19" width="20" height="38" rx="5" fill="${c}" stroke="#1b2333" stroke-width="1"/><rect x="-8" y="-12" width="16" height="8" rx="2" fill="#8fb8e6"/><rect x="-8" y="8" width="16" height="6" rx="2" fill="#8fb8e6"/></g>`,
  truck: (id) => `<g id="${id}"><rect x="-12" y="-30" width="24" height="15" rx="3" fill="#e1e5ec" stroke="#1b2333"/><rect x="-10" y="-28" width="20" height="5" rx="1.5" fill="#8fb8e6"/><rect x="-13" y="-14" width="26" height="44" rx="2" fill="#b7c2d3" stroke="#1b2333"/></g>`,
  amb: (id) => `<g id="${id}"><rect x="-10" y="-20" width="20" height="40" rx="4" fill="#fff" stroke="#1b2333"/><rect x="-10" y="-2" width="20" height="5" fill="#d23c3c"/><rect class="siren" x="-7" y="-14" width="14" height="4" rx="2" fill="#ff3b3b"/></g>`,
  ped: (id, c = "#24935a") => `<g id="${id}"><ellipse rx="6.5" ry="3.8" fill="${c}"/><circle r="3.6" fill="#3a2a1a"/></g>`,
  bike: (id) => `<g id="${id}"><rect x="-1.4" y="-11" width="2.8" height="22" rx="1.4" fill="#333"/><rect x="-6" y="-7" width="12" height="2" fill="#333"/><ellipse rx="5.5" ry="3.4" fill="#e07b00"/><circle r="3.2" fill="#3a2a1a"/></g>`
};
const lbl = (x, y, t, o = {}) => `<text x="${x}" y="${y}" class="fl${o.c ? " " + o.c : ""}" text-anchor="${o.a || "middle"}"${o.s ? ` font-size="${o.s}"` : ""}>${t}</text>`;
const zebra = (x, y, w, h, vertical) => { let s = ""; const n = Math.floor((vertical ? h : w) / 7); for (let i = 0; i < n; i++) s += vertical ? `<rect x="${x}" y="${y + i * 7 + 1}" width="${w}" height="4" fill="#fff"/>` : `<rect x="${x + i * 7 + 1}" y="${y}" width="4" height="${h}" fill="#fff"/>`; return s; };
const btns = (list, cur) => `<div class="fbtns">${list.map(([v, l]) => `<button type="button" data-m="${v}" aria-pressed="${v === cur}">${l}</button>`).join("")}</div>`;

/* 各図：{ cap, html(tr, j), init(el, tr, j) }  tr(o)=選んだ訳, j(o)=日本語 */
const FIGS = {
basic: {
  cap: T("原付のきまりを6つのマークで", "The basics on six signs", "Aturan dasar dalam enam rambu"),
  html: (tr) => {
    const items = [
      [`<circle cx="40" cy="40" r="34" fill="#fff" stroke="#d23c3c" stroke-width="8"/><text x="40" y="51" text-anchor="middle" font-size="31" font-weight="900" fill="#1453b0">30</text>`, T("最高速度は30km/h", "Top speed 30 km/h", "Maks 30 km/jam")],
      [`<rect x="8" y="8" width="64" height="64" rx="10" fill="#1453b0"/><circle cx="40" cy="30" r="9" fill="#fff"/><path d="M24 62 q16 -22 32 0z" fill="#fff"/><text x="40" y="78" text-anchor="middle" font-size="0">1</text>`, T("乗れるのは1人", "One person only", "Hanya satu orang")],
      [`<rect x="8" y="8" width="64" height="64" rx="10" fill="#24935a"/><text x="40" y="38" text-anchor="middle" font-size="15" font-weight="900" fill="#fff">高速</text><path d="M20 20 l40 40 M60 20 l-40 40" stroke="#ff5050" stroke-width="7" stroke-linecap="round"/>`, T("高速道路は走れない", "No expressways", "Tidak boleh ke jalan tol")],
      [`<circle cx="40" cy="40" r="34" fill="#f2b134"/><text x="40" y="38" text-anchor="middle" font-size="22" font-weight="900" fill="#14213a">16</text><text x="40" y="58" text-anchor="middle" font-size="13" font-weight="900" fill="#14213a">歳から</text>`, T("免許は16歳から", "Licence from 16", "SIM mulai 16 tahun")],
      [`<path d="M40 8 l28 10 v20 q0 22 -28 34 q-28 -12 -28 -34 v-20z" fill="#0e8a8a"/><text x="40" y="46" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">自賠責</text>`, T("自賠責保険は必ず", "Compulsory insurance", "Asuransi wajib")],
      [`<rect x="8" y="8" width="64" height="64" rx="10" fill="#fff" stroke="#1453b0" stroke-width="4"/><circle cx="30" cy="24" r="6" fill="#14213a"/><path d="M30 31 l-4 16 l-6 14 M26 47 l8 14 M30 35 l14 6" stroke="#14213a" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="52" cy="60" r="6" fill="none" stroke="#14213a" stroke-width="3"/><path d="M44 41 l10 0 l-2 19" stroke="#1453b0" stroke-width="4" fill="none"/>`, T("押して歩くと歩行者", "Pushed = pedestrian", "Didorong = pejalan kaki")]
    ];
    return `<div class="plaques">${items.map(([s, t]) => `<div class="plq"><svg viewBox="0 0 80 80" aria-hidden="true">${s}</svg><b>${t.jp}</b>${tr(t) ? `<small>${tr(t)}</small>` : ""}</div>`).join("")}</div>`;
  }
},
inspect: {
  cap: T("点をタップすると、見るところが出ます", "Tap a dot to see what to check", "Ketuk titik untuk melihat yang diperiksa"),
  spots: [
    [86, 152, T("前のタイヤ：空気圧、ひび、くぎ、すり減り", "Front tyre: pressure, cracks, nails, wear", "Ban depan: tekanan, retak, paku, aus")],
    [276, 152, T("後ろのタイヤ：空気圧と溝の深さ", "Rear tyre: pressure and tread depth", "Ban belakang: tekanan dan kedalaman alur")],
    [112, 56, T("ハンドル：左右に切って、重さ・がたつき・引っかかり", "Handlebar: turn both ways; heavy, loose or catching?", "Setang: putar kiri-kanan; berat, goyang, atau tersangkut?")],
    [140, 46, T("ブレーキレバー：遊びと効き具合（前後とも）", "Brake levers: play and stopping power, front and rear", "Tuas rem: main bebas dan daya rem, depan dan belakang")],
    [232, 150, T("チェーン：たるみすぎていないか", "Chain: not too slack", "Rantai: tidak terlalu kendur")],
    [70, 92, T("前照灯・ウインカー・ホーン：毎回つくか、鳴るか", "Headlight, indicators, horn: work every time?", "Lampu depan, sein, klakson: berfungsi setiap kali?")],
    [312, 104, T("尾灯・ブレーキ灯：つくか。荷物でかくさない", "Tail and brake light: working, not covered by loads", "Lampu belakang dan rem: menyala, tidak tertutup muatan")],
    [150, 28, T("ミラー：走る前に、後ろが見えるように合わせる", "Mirrors: adjust before riding", "Spion: atur sebelum berangkat")]
  ],
  html(tr) {
    return `<svg viewBox="0 0 360 200" class="side" role="img" aria-label="原付を横から見た図">
      <rect x="0" y="176" width="360" height="24" fill="#c9d2df"/>
      <circle cx="86" cy="152" r="26" fill="#222"/><circle cx="86" cy="152" r="11" fill="#9aa5b5"/>
      <circle cx="276" cy="152" r="26" fill="#222"/><circle cx="276" cy="152" r="11" fill="#9aa5b5"/>
      <path d="M86 152 L118 62" stroke="#666" stroke-width="7" stroke-linecap="round"/>
      <path d="M110 70 q40 40 100 48 l76 -8 q20 -2 24 -18 l-8 -10 l-110 0 q-30 -2 -50 -30z" fill="#1453b0"/>
      <path d="M196 92 q40 -14 96 -6 l6 10 l-102 4z" fill="#1d2433"/>
      <path d="M252 96 h56 v8 h-56z" fill="#5b6b86"/>
      <rect x="306" y="98" width="10" height="10" rx="2" fill="#d23c3c"/>
      <path d="M206 152 L276 152" stroke="#888" stroke-width="3" stroke-dasharray="4 3"/>
      <path d="M100 52 h36" stroke="#333" stroke-width="6" stroke-linecap="round"/>
      <path d="M134 50 l12 -18" stroke="#333" stroke-width="2.5"/><rect x="142" y="22" width="14" height="10" rx="3" fill="#cfe3ff" stroke="#333"/>
      <path d="M60 84 l18 -6 v16z" fill="#fff4b8" stroke="#333"/>
      ${this.spots.map(([x, y], i) => `<g class="hot" tabindex="0" role="button" data-i="${i}" aria-label="${this.spots[i][2].jp}"><circle cx="${x}" cy="${y}" r="13" class="halo"/><circle cx="${x}" cy="${y}" r="9" class="dot"/><text x="${x}" y="${y + 4}" text-anchor="middle" class="dn">${i + 1}</text></g>`).join("")}
    </svg><p class="ftext" aria-live="polite"></p>`;
  },
  init(el, tr) {
    const out = el.querySelector(".ftext");
    const pick = i => { el.querySelectorAll(".hot").forEach(h => h.classList.toggle("on", +h.dataset.i === i)); const s = this.spots[i][2]; out.innerHTML = `<b>${i + 1}.</b> ${s.jp}${tr(s) ? `<span class="tr2">${tr(s)}</span>` : ""}`; };
    el.querySelectorAll(".hot").forEach(h => { h.onclick = () => pick(+h.dataset.i); h.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(+h.dataset.i); } }; });
    pick(0);
  }
},
load: {
  cap: T("ボタンで、それぞれの数字の場所を見ます", "Use the buttons to see each limit", "Pakai tombol untuk melihat tiap batas"),
  tx: {
    w: T("重さ：積載装置に30kgまで（リヤカーは120kg）", "Weight: 30 kg on the carrier (120 kg on a rear cart)", "Berat: 30 kg di tempat muatan (120 kg di gerobak)"),
    l: T("長さ：積載装置＋0.3m。前後それぞれ0.3mまで", "Length: carrier + 0.3 m, up to 0.3 m front and back", "Panjang: tempat muatan + 0,3 m, maks 0,3 m depan dan belakang"),
    b: T("幅：積載装置＋0.3m。左右それぞれ0.15mまで", "Width: carrier + 0.3 m, 0.15 m each side", "Lebar: tempat muatan + 0,3 m, 0,15 m tiap sisi"),
    h: T("高さ：地面から2mまで", "Height: up to 2 m from the ground", "Tinggi: maks 2 m dari tanah")
  },
  html(tr) {
    return `${btns([["w", "重さ"], ["l", "長さ"], ["b", "幅"], ["h", "高さ"]], "w")}
    <svg viewBox="0 0 360 230" class="side" role="img" aria-label="荷物を積んだ原付の図">
      <rect x="0" y="206" width="360" height="24" fill="#c9d2df"/>
      <g class="dim" data-d="h"><path d="M28 206 V36" stroke="#d23c3c" stroke-width="2.5" marker-start="url(#ar)" marker-end="url(#ar)"/>${lbl(34, 120, "2m", { a: "start", c: "xl" })}${lbl(34, 140, "地面から", { a: "start" })}<path d="M20 36 h300" stroke="#d23c3c" stroke-dasharray="5 4"/></g>
      <circle cx="96" cy="182" r="24" fill="#222"/><circle cx="268" cy="182" r="24" fill="#222"/>
      <path d="M96 182 L124 98" stroke="#666" stroke-width="7" stroke-linecap="round"/>
      <path d="M116 106 q38 36 96 42 l66 -6 q16 -2 20 -14 l-6 -8 l-104 0 q-26 -2 -44 -26z" fill="#1453b0"/>
      <rect x="196" y="118" width="96" height="7" fill="#5b6b86"/>
      <rect class="box" x="178" y="58" width="128" height="60" rx="3" fill="#d9a35b" stroke="#7a4b00" stroke-width="2"/>
      <path d="M178 88 h128" stroke="#7a4b00" stroke-dasharray="4 3"/>
      <g class="dim" data-d="w"><rect x="208" y="70" width="68" height="34" rx="6" fill="#fff" stroke="#14213a" stroke-width="2"/>${lbl(242, 94, "30kg", { c: "xl ink" })}</g>
      <g class="dim" data-d="l"><path d="M196 140 h96" stroke="#14213a" stroke-width="2"/>${lbl(244, 154, "積載装置", { s: 11 })}<path d="M178 46 h18 M292 46 h14" stroke="#d23c3c" stroke-width="3"/><path d="M196 40 v22 M292 40 v22 M178 40 v22 M306 40 v22" stroke="#d23c3c" stroke-width="1.5"/>${lbl(187, 36, "0.3m", { s: 11, c: "red" })}${lbl(299, 36, "0.3m", { s: 11, c: "red" })}</g>
      <g class="dim" data-d="b" transform="translate(0 0)"><rect x="120" y="14" width="0" height="0"/></g>
      <defs><marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="#d23c3c"/></marker></defs>
    </svg>
    <svg viewBox="0 0 360 110" class="side dimwrap" role="img" aria-label="上から見た荷物の幅">
      <g class="dim" data-d="b">
        ${lbl(70, 58, "上から見ると", { s: 12, a: "middle" })}
        <rect x="150" y="22" width="120" height="66" rx="3" fill="#d9a35b" stroke="#7a4b00" stroke-width="2"/>
        <rect x="168" y="30" width="84" height="50" fill="none" stroke="#14213a" stroke-width="2" stroke-dasharray="5 3"/>
        <path d="M150 98 h18 M252 98 h18" stroke="#d23c3c" stroke-width="3"/>
        ${lbl(159, 108, "0.15m", { s: 10, c: "red" })}${lbl(261, 108, "0.15m", { s: 10, c: "red" })}${lbl(210, 60, "積載装置", { s: 11, c: "ink" })}
      </g>
    </svg>
    <p class="ftext" aria-live="polite"></p>`;
  },
  init(el, tr) {
    const out = el.querySelector(".ftext");
    const set = d => {
      el.querySelectorAll(".fbtns button").forEach(b => b.setAttribute("aria-pressed", b.dataset.m === d));
      el.querySelectorAll(".dim").forEach(g => g.classList.toggle("dimoff", g.dataset.d !== d));
      el.querySelector(".dimwrap").classList.toggle("hide", d !== "b");
      const s = this.tx[d]; out.innerHTML = `${s.jp}${tr(s) ? `<span class="tr2">${tr(s)}</span>` : ""}`;
    };
    el.querySelectorAll(".fbtns button").forEach(b => b.onclick = () => set(b.dataset.m));
    set("w");
  }
},
signal: {
  cap: T("信号をえらぶと、原付の動きが変わります", "Pick a light to see what the moped does", "Pilih lampu untuk melihat gerak gentsuki"),
  modes: {
    g: [T("青：進める", "Green: go", "Hijau: jalan"), "go"],
    y: [T("黄：停止位置で止まる（近すぎるときだけ進む）", "Yellow: stop at the line (go only if too close)", "Kuning: berhenti di garis (terus hanya jika terlalu dekat)"), "stop"],
    r: [T("赤：停止位置で止まる", "Red: stop at the line", "Merah: berhenti di garis"), "stop"],
    a: [T("赤＋青の左矢印：左折できる。右向き矢印は、二段階右折の原付は進めない", "Red + green left arrow: you may turn left. A right arrow doesn't apply to mopeds making a two-stage turn", "Merah + panah hijau kiri: boleh belok kiri. Panah kanan tidak berlaku untuk gentsuki dua tahap"), "left"],
    yf: [T("黄の点滅：まわりに注意して進める", "Flashing yellow: go with care", "Kuning berkedip: jalan dengan hati-hati"), "slow"],
    rf: [T("赤の点滅：一時停止してから進む", "Flashing red: stop, then go", "Merah berkedip: berhenti dulu, lalu jalan"), "stopgo"]
  },
  html() {
    return `${btns([["g", "青"], ["y", "黄"], ["r", "赤"], ["a", "赤＋矢印"], ["yf", "黄の点滅"], ["rf", "赤の点滅"]], "g")}
    <svg viewBox="0 0 360 200" role="img" aria-label="信号と原付の図">
      <rect width="360" height="200" fill="#9fb98a"/>
      <rect x="0" y="96" width="360" height="56" fill="#3b4252"/><rect x="216" y="0" width="56" height="96" fill="#3b4252"/>
      <rect x="216" y="96" width="56" height="56" fill="#434b5c"/>
      <path d="M0 124 h216 M272 124 h88" stroke="#fff" stroke-width="2" stroke-dasharray="10 8"/>
      <rect x="206" y="98" width="4" height="26" fill="#fff"/>
      <g transform="translate(140 18)"><rect width="70" height="26" rx="13" fill="#1b2333"/><circle class="lg" cx="15" cy="13" r="8"/><circle class="ly" cx="35" cy="13" r="8"/><circle class="lr" cx="55" cy="13" r="8"/></g>
      <g class="arrow" transform="translate(140 48)"><rect width="70" height="20" rx="6" fill="#1b2333"/><path d="M48 10 h-26 m8 -6 l-8 6 l8 6" stroke="#35d07f" stroke-width="3.5" fill="none"/></g>
      ${S.mop("m")}
    </svg><p class="ftext" aria-live="polite"></p>`;
  },
  init(el, tr) {
    const svg = el.querySelector("svg"), out = el.querySelector(".ftext");
    let a = null;
    const set = mode => {
      el.querySelectorAll(".fbtns button").forEach(b => b.setAttribute("aria-pressed", b.dataset.m === mode));
      const [txt, mv] = this.modes[mode];
      const on = { g: "lg", y: "ly", r: "lr", a: "lr", yf: "ly", rf: "lr" }[mode];
      svg.querySelectorAll(".lg,.ly,.lr").forEach(c => { c.classList.toggle("on", c.classList.contains(on)); c.classList.toggle("flash", c.classList.contains(on) && (mode === "yf" || mode === "rf")); });
      svg.querySelector(".arrow").style.display = mode === "a" ? "" : "none";
      out.innerHTML = `${txt.jp}${tr(txt) ? `<span class="tr2">${tr(txt)}</span>` : ""}`;
      const K = { go: [[0, 20, 110, 90], [3, 380, 110, 90]], slow: [[0, 20, 110, 90], [5, 380, 110, 90]], stop: [[0, 20, 110, 90], [2.2, 196, 110, 90], [4, 196, 110, 90]],
        stopgo: [[0, 20, 110, 90], [2, 196, 110, 90], [3.2, 196, 110, 90], [5, 380, 110, 90]],
        left: [[0, 20, 110, 90], [1.8, 196, 110, 90], [2.4, 222, 104, 45], [2.9, 232, 84, 0], [4.2, 232, -20, 0]] }[mv];
      if (a) a.stop();
      a = anim(svg, [{ sel: "#m", k: K }], [], K[K.length - 1][0]);
      if (reduce()) a.show(K[K.length - 1][0]); else a.play();
    };
    el.querySelectorAll(".fbtns button").forEach(b => b.onclick = () => set(b.dataset.m));
    set("g");
  }
},
hands: {
  cap: T("手による合図（後ろから見た形）", "Arm signals, seen from behind", "Isyarat tangan, dilihat dari belakang"),
  html(tr) {
    const fig = (arm, t, alt) => `<div class="hand"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="30" r="14" fill="#f2b134" stroke="#7a4b00" stroke-width="1.5"/><rect x="44" y="44" width="32" height="40" rx="10" fill="#1453b0"/><rect x="40" y="84" width="40" height="10" rx="4" fill="#5b6b86"/><circle cx="60" cy="104" r="12" fill="#222"/>${arm}</svg><b>${t.jp}</b>${tr(t) ? `<small>${tr(t)}</small>` : ""}${alt ? `<small class="alt">${alt.jp}${tr(alt) ? " / " + tr(alt) : ""}</small>` : ""}</div>`;
    return `<div class="hands">
      ${fig(`<path d="M76 52 h38" stroke="#1453b0" stroke-width="9" stroke-linecap="round"/><path d="M44 54 l-8 24" stroke="#1453b0" stroke-width="9" stroke-linecap="round"/>`, T("右折・転回", "Right turn / U-turn", "Belok kanan / putar balik"), T("右腕を水平に（左腕のひじを上でも）", "Right arm straight out (or left elbow up)", "Lengan kanan lurus (atau siku kiri ke atas)"))}
      ${fig(`<path d="M44 52 h-38" stroke="#1453b0" stroke-width="9" stroke-linecap="round"/><path d="M76 54 l8 24" stroke="#1453b0" stroke-width="9" stroke-linecap="round"/>`, T("左折", "Left turn", "Belok kiri"), T("左腕を水平に（右腕のひじを上でも）", "Left arm straight out (or right elbow up)", "Lengan kiri lurus (atau siku kanan ke atas)"))}
      ${fig(`<path d="M76 54 l28 26" stroke="#1453b0" stroke-width="9" stroke-linecap="round"/><path d="M44 54 l-8 24" stroke="#1453b0" stroke-width="9" stroke-linecap="round"/>`, T("徐行・停止", "Slow down / stop", "Pelan / berhenti"), T("腕を斜め下に", "Arm angled down", "Lengan miring ke bawah"))}
    </div>`;
  }
},
lanes: {
  cap: T("原付が走れるのは青い○の場所だけ", "A moped may only use the places marked with a blue circle", "Gentsuki hanya boleh di tempat bertanda lingkaran biru"),
  html() {
    const cols = [[0, 50, "#cfd6e2", "歩道", "×"], [50, 30, "#b7c7a2", "自転車道", "×"], [80, 52, "#3b4252", "第1通行帯", "○"], [132, 52, "#3b4252", "第2", "×"], [184, 52, "#3b4252", "第3", "×"], [236, 124, "#4a5263", "反対車線", ""]];
    return `<svg viewBox="0 0 360 260" role="img" aria-label="車線の図">
      ${cols.map(([x, w, c]) => `<rect x="${x}" y="0" width="${w}" height="260" fill="${c}"/>`).join("")}
      <path d="M132 0 V260 M184 0 V260" stroke="#fff" stroke-width="2" stroke-dasharray="14 10"/><path d="M236 0 V260" stroke="#f2b134" stroke-width="3"/><path d="M50 0 V260 M80 0 V260" stroke="#fff" stroke-width="2"/>
      ${cols.map(([x, w, c, n, ok]) => n ? `${lbl(x + w / 2, 22, n, { s: 11, c: x >= 80 ? "w" : "ink" })}${ok ? `<g transform="translate(${x + w / 2} 44)"><circle r="11" fill="${ok === "○" ? "#1d6fd8" : "#d23c3c"}"/>${lbl(0, 5, ok, { s: 14, c: "w" })}</g>` : ""}` : "").join("")}
      ${S.mop("m1")}${S.mop("m2", "#8a94a6")}${S.car("c1")}${S.car("c2", "#f2b134")}
      <g id="xm" opacity="0"><circle r="14" fill="#d23c3c"/>${lbl(0, 5, "×", { s: 16, c: "w" })}</g>
    </svg>`;
  },
  init(el) {
    const svg = el.querySelector("svg");
    const a = anim(svg, [
      { sel: "#m1", k: [[0, 106, 280, 0], [5, 106, -30, 0]], lin: 1 },
      { sel: "#c1", k: [[0, 158, 300, 0], [5, 158, -60, 0]], lin: 1 },
      { sel: "#c2", k: [[0, 300, -40, 180], [5, 300, 320, 180]], lin: 1 },
      { sel: "#m2", k: [[0, 25, 280, 0], [1.6, 25, 170, 0], [5, 25, 170, 0]] },
      { sel: "#xm", k: [[0, 25, 140, 0], [5, 25, 140, 0]] }
    ], [[1.6, () => svg.querySelector("#xm").setAttribute("opacity", 1)]], 5, () => svg.querySelector("#xm").setAttribute("opacity", 0));
    el.querySelector(".replay").onclick = () => a.play();
    autoplay(el, a);
  },
  replay: true
},
brake: {
  cap: T("速さを変えて、止まるまでの距離をくらべます（だいたいの数字）", "Change the speed and compare stopping distances (rough estimate)", "Ubah kecepatan dan bandingkan jarak henti (perkiraan)"),
  html() {
    return `<div class="brake">
      <label class="rng"><span>速さ <b class="kv">30</b> km/h</span><input type="range" min="10" max="60" step="5" value="30" aria-label="速さ"></label>
      ${btns([["d", "かわいた道"], ["w", "ぬれた道"]], "d")}
      <div class="bars"></div>
      <svg viewBox="0 0 360 70" class="road1" aria-hidden="true"><rect width="360" height="70" fill="#3b4252"/><path d="M0 35 h360" stroke="#fff" stroke-dasharray="12 10"/>${S.mop("bm")}<g id="bang" opacity="0">${lbl(0, -16, "!", { s: 18, c: "red xl" })}</g></svg>
      <p class="fnote"></p>
    </div>`;
  },
  init(el, tr) {
    const r = el.querySelector("input"), bars = el.querySelector(".bars"), svg = el.querySelector("svg"), note = el.querySelector(".fnote");
    let wet = false, a = null;
    const calc = v => [v / 3.6 * 0.75, v * v / (254 * (wet ? 0.45 : 0.7))];
    const max = (() => { const s = wet; wet = true; const [x, y] = calc(60); wet = s; return x + y; })();
    const draw = () => {
      const v = +r.value; el.querySelector(".kv").textContent = v;
      const [k, b] = calc(v), s = 300 / max;
      bars.innerHTML = `<div class="bbar"><i class="k" style="width:${k / max * 100}%"></i><i class="b" style="width:${b / max * 100}%"></i></div>
        <div class="legend"><span><i class="k"></i>空走 ${k.toFixed(1)}m</span><span><i class="b"></i>制動 ${b.toFixed(1)}m</span><span><b>合計 ${(k + b).toFixed(1)}m</b></span></div>`;
      const half = calc(v / 2)[1];
      const t1 = T(`時速${v / 2}kmの制動距離 ${half.toFixed(1)}m → 時速${v}kmでは ${b.toFixed(1)}m（約4倍）。${v > 30 ? "原付は30km/hまでです。" : ""}`,
        `Braking at ${v / 2} km/h: ${half.toFixed(1)} m → at ${v} km/h: ${b.toFixed(1)} m (about 4×).${v > 30 ? " Mopeds may not exceed 30 km/h." : ""}`,
        `Jarak rem pada ${v / 2} km/jam: ${half.toFixed(1)} m → pada ${v} km/jam: ${b.toFixed(1)} m (sekitar 4×).${v > 30 ? " Gentsuki maksimal 30 km/jam." : ""}`);
      note.innerHTML = `${t1.jp}${tr(t1) ? `<span class="tr2">${tr(t1)}</span>` : ""}`;
      const x0 = 30, xk = x0 + k * s, xs = xk + b * s, tk = .75, tb = Math.max(.6, Math.sqrt(b) * .35);
      if (a) a.stop();
      a = anim(svg, [{ sel: "#bm", k: [[0, x0 - 20, 35, 90], [.3, x0, 35, 90], [.3 + tk, xk, 35, 90], [.3 + tk + tb, xs, 35, 90]], lin: 1 }, { sel: "#bang", k: [[0, x0, 30, 0], [5, x0, 30, 0]] }],
        [[.3, () => svg.querySelector("#bang").setAttribute("opacity", 1)], [1.2, () => svg.querySelector("#bang").setAttribute("opacity", 0)]], .3 + tk + tb + .2, () => svg.querySelector("#bang").setAttribute("opacity", 0));
      if (reduce()) a.show(9); else a.play();
    };
    r.oninput = draw;
    el.querySelectorAll(".fbtns button").forEach(b => b.onclick = () => { wet = b.dataset.m === "w"; el.querySelectorAll(".fbtns button").forEach(x => x.setAttribute("aria-pressed", x === b)); draw(); });
    draw();
  }
},
rail: {
  cap: T("踏切の前で一時停止→左右を見る→やや中央寄りを通る", "Stop before the crossing → look both ways → cross a little toward the middle", "Berhenti sebelum perlintasan → lihat kiri-kanan → lewat agak ke tengah"),
  html() {
    return `${btns([["n", "ふつうに渡る"], ["al", "途中で警報が鳴ったら"]], "n")}
    <svg viewBox="0 0 360 260" role="img" aria-label="踏切の図">
      <rect width="360" height="260" fill="#9fb98a"/><rect x="140" y="0" width="80" height="260" fill="#3b4252"/>
      <rect x="0" y="104" width="360" height="52" fill="#8b7b68"/>
      <path d="M0 116 h360 M0 144 h360" stroke="#c9ced6" stroke-width="4"/>
      ${Array.from({ length: 24 }, (_, i) => `<rect x="${i * 15 + 2}" y="108" width="6" height="44" fill="#5d4b3a"/>`).join("")}
      <path d="M0 116 h360 M0 144 h360" stroke="#c9ced6" stroke-width="4"/>
      <rect x="140" y="172" width="40" height="4" fill="#fff"/>
      <g class="xing" transform="translate(126 176)"><rect x="-3" y="-28" width="6" height="30" fill="#333"/><path d="M-12 -30 l24 -12 M-12 -42 l24 12" stroke="#f2b134" stroke-width="5"/><circle class="al1" cx="-7" cy="-16" r="5"/><circle class="al2" cx="7" cy="-16" r="5"/></g>
      <path d="M144 98 h32 M184 162 h32" stroke="#e9eef6" stroke-width="5" stroke-dasharray="6 4"/>
      ${S.mop("m")}
      <g id="ey" opacity="0"><path d="M-26 0 h-14 m6 -5 l-6 5 l6 5 M26 0 h14 m-6 -5 l6 5 l-6 5" stroke="#fff" stroke-width="3" fill="none"/>${lbl(0, -18, "見る・聞く", { s: 11, c: "w" })}</g>
      <g id="xx" opacity="0">${lbl(0, 0, "そのまま外へ！", { s: 12, c: "w" })}</g>
    </svg><p class="ftext" aria-live="polite"></p>`;
  },
  tx: { n: T("一時停止して左右を見て、音を聞いてから。線路の外に落ちないよう、やや中央寄りを通ります。", "Stop, look both ways and listen. Cross a little toward the middle so you don't drop off the edge.", "Berhenti, lihat kiri-kanan dan dengarkan. Lewat agak ke tengah agar tidak terperosok."),
        al: T("渡っている途中で警報機が鳴ったら、もどらずに、あわてず外へ出ます。", "If the alarm starts while you're crossing, don't turn back; calmly get out.", "Jika alarm berbunyi saat menyeberang, jangan mundur; tenang dan keluar.") },
  init(el, tr) {
    const svg = el.querySelector("svg"), out = el.querySelector(".ftext");
    let a = null;
    const al = on => svg.querySelectorAll(".al1,.al2").forEach(c => c.classList.toggle("ring", on));
    const vis = (id, v) => svg.querySelector(id).setAttribute("opacity", v);
    const set = mode => {
      el.querySelectorAll(".fbtns button").forEach(b => b.setAttribute("aria-pressed", b.dataset.m === mode));
      const s = this.tx[mode]; out.innerHTML = `${s.jp}${tr(s) ? `<span class="tr2">${tr(s)}</span>` : ""}`;
      if (a) a.stop();
      a = anim(svg, [
        { sel: "#m", k: [[0, 160, 280, 0], [1.6, 160, 190, 0], [3.6, 160, 190, 0], [4.2, 172, 150, 0], [5.4, 176, 60, 0], [6.4, 176, -20, 0]] },
        { sel: "#ey", k: [[0, 160, 214, 0], [9, 160, 214, 0]] },
        { sel: "#xx", k: [[0, 176, 90, 0], [9, 176, 90, 0]] }
      ], mode === "al"
        ? [[1.7, () => vis("#ey", 1)], [3.4, () => vis("#ey", 0)], [4.4, () => { al(true); vis("#xx", 1); }], [6.6, () => { al(false); vis("#xx", 0); }]]
        : [[1.7, () => vis("#ey", 1)], [3.4, () => vis("#ey", 0)]], 6.8, () => { al(false); vis("#ey", 0); vis("#xx", 0); });
      autoplay(el, a); if (el.dataset.seen) a.play(); el.dataset.seen = 1;
    };
    el.querySelectorAll(".fbtns button").forEach(b => b.onclick = () => set(b.dataset.m));
    el.querySelector(".replay").onclick = () => a.play();
    set("n");
  },
  replay: true
},
cross: {
  cap: T("止まっている車の横から前に出る前に、一時停止", "Stop before passing a car stopped at a crosswalk", "Berhenti sebelum melewati mobil yang berhenti di zebra cross"),
  html() {
    return `<svg viewBox="0 0 360 260" role="img" aria-label="横断歩道の図">
      <rect width="360" height="260" fill="#cfd6e2"/><rect x="90" y="0" width="180" height="260" fill="#3b4252"/>
      <path d="M135 0 V260" stroke="#fff" stroke-width="2" stroke-dasharray="14 10"/><path d="M180 0 V260" stroke="#f2b134" stroke-width="3"/><path d="M225 0 V260" stroke="#fff" stroke-width="2" stroke-dasharray="14 10"/>
      ${zebra(90, 92, 90, 30, false)}${zebra(180, 92, 90, 30, false)}
      <rect x="90" y="132" width="90" height="3" fill="#fff"/>
      ${lbl(45, 110, "歩道", { s: 12, c: "ink" })}${lbl(315, 110, "歩道", { s: 12, c: "ink" })}
      ${S.car("c")}${S.mop("m")}${S.ped("p", "#d23c3c")}
      <g id="st" opacity="0"><rect x="-30" y="-12" width="60" height="22" rx="6" fill="#d23c3c"/>${lbl(0, 4, "一時停止", { s: 11, c: "w" })}</g>
    </svg>`;
  },
  init(el) {
    const svg = el.querySelector("svg");
    const vis = v => svg.querySelector("#st").setAttribute("opacity", v);
    const a = anim(svg, [
      { sel: "#c", k: [[0, 158, 160, 0], [9, 158, 160, 0]] },
      { sel: "#m", k: [[0, 112, 280, 0], [2, 112, 146, 0], [5.6, 112, 146, 0], [7.4, 112, -20, 0]] },
      { sel: "#p", k: [[0, 260, 107, -90], [2.4, 230, 107, -90], [5.2, 76, 107, -90], [7.4, 30, 107, -90]], lin: 1 },
      { sel: "#st", k: [[0, 60, 150, 0], [9, 60, 150, 0]] }
    ], [[2, () => vis(1)], [5.4, () => vis(0)]], 7.4, () => vis(0));
    el.querySelector(".replay").onclick = () => a.play();
    autoplay(el, a);
  },
  replay: true
},
turn: {
  cap: T("右折のしかたをえらぶと、動きが見られます", "Pick a way to turn and watch it", "Pilih cara belok dan lihat"),
  steps: {
    two: [T("30m手前で右の合図を出し、左端に寄る", "Signal right 30 m before and keep left", "Isyarat kanan 30 m sebelumnya dan menepi kiri"),
          T("青で、まっすぐ向こう側まで進む", "On green, go straight to the far side", "Saat hijau, lurus sampai seberang"),
          T("そこで止まって右に向きを変え、合図をやめる", "Stop there, face right, stop signalling", "Berhenti, hadap kanan, matikan isyarat"),
          T("前の信号が青になったら進む", "Go when the light in front turns green", "Jalan saat lampu di depan hijau")],
    small: [T("前もって道路の中央に寄る", "Move to the centre of the road in advance", "Ke tengah jalan lebih dulu"),
            T("交差点の中心のすぐ内側を徐行して曲がる", "Turn slowly just inside the centre", "Belok pelan tepat di dalam titik tengah")],
    left: [T("前もって道路の左端に寄る", "Keep to the left edge in advance", "Menepi ke kiri lebih dulu"),
           T("左の角に沿って徐行。左後ろの自転車に注意", "Turn slowly along the corner; watch for cyclists behind on the left", "Belok pelan menyusuri sudut; awas sepeda di kiri belakang")]
  },
  html() {
    return `${btns([["two", "二段階右折"], ["small", "小回り右折"], ["left", "左折"]], "two")}<div class="tbox"></div><ol class="steps"></ol>`;
  },
  draw(mode) {
    const n = mode === "two" ? 3 : 1, w = mode === "two" ? 18 : 24, h = n * w, c = 180;
    let s = `<svg viewBox="0 0 360 360" role="img" aria-label="交差点の図"><rect width="360" height="360" fill="#9fb98a"/>`;
    s += `<rect x="${c - h - 10}" y="0" width="${2 * h + 20}" height="360" fill="#cfd6e2"/><rect x="0" y="${c - h - 10}" width="360" height="${2 * h + 20}" fill="#cfd6e2"/>`;
    s += `<rect x="${c - h}" y="0" width="${2 * h}" height="360" fill="#3b4252"/><rect x="0" y="${c - h}" width="360" height="${2 * h}" fill="#3b4252"/>`;
    const e1 = c - h, e2 = c + h;
    for (let i = 1; i < n; i++) { const d = i * w; s += `<path d="M${c - d} ${e2 + 22} V360 M${c + d} 0 V${e1 - 22} M0 ${c - d} H${e1 - 22} M360 ${c + d} H${e2 + 22}" stroke="#fff" stroke-width="1.5" stroke-dasharray="10 8"/>`; }
    s += `<path d="M${c} 0 V${e1 - 22} M${c} ${e2 + 22} V360 M0 ${c} H${e1 - 22} M${e2 + 22} ${c} H360" stroke="#f2b134" stroke-width="2.5"/>`;
    s += zebra(e1, e2 + 6, 2 * h, 14, false) + zebra(e1, e1 - 20, 2 * h, 14, false) + zebra(e1 - 20, e1, 14, 2 * h, true) + zebra(e2 + 6, e1, 14, 2 * h, true);
    s += `<rect x="${e1}" y="${e2 + 24}" width="${h}" height="3" fill="#fff"/><rect x="${e1 - 27}" y="${e1}" width="3" height="${h}" fill="#fff"/>`;
    s += `<g transform="translate(${e2 + 26} ${e2 + 26})"><rect width="58" height="20" rx="10" fill="#1b2333"/><circle class="sg nsg" cx="13" cy="10" r="6"/><circle class="sg nsy" cx="29" cy="10" r="6"/><circle class="sg nsr" cx="45" cy="10" r="6"/></g>${lbl(e2 + 55, e2 + 60, "↑の信号", { s: 11, c: "ink" })}`;
    s += `<g transform="translate(${e1 - 86} ${e1 - 42})"><rect width="58" height="20" rx="10" fill="#1b2333"/><circle class="sg ewg" cx="13" cy="10" r="6"/><circle class="sg ewy" cx="29" cy="10" r="6"/><circle class="sg ewr" cx="45" cy="10" r="6"/></g>${lbl(e1 - 57, e1 - 48, "→の信号", { s: 11, c: "ink" })}`;
    if (mode === "two") s += `<rect x="${e1 + 2}" y="${e1 - 2}" width="26" height="22" rx="4" fill="none" stroke="#f2b134" stroke-width="2" stroke-dasharray="4 3"/>`;
    s += S.car("car1", "#e8edf5") + S.mop("m") + `</svg>`;
    return { s, c, h, w, e1, e2 };
  },
  init(el, tr) {
    const box = el.querySelector(".tbox"), ol = el.querySelector(".steps");
    let a = null;
    const set = mode => {
      el.querySelectorAll(".fbtns button").forEach(b => b.setAttribute("aria-pressed", b.dataset.m === mode));
      const g = this.draw(mode); box.innerHTML = g.s;
      const svg = box.querySelector("svg"), st = this.steps[mode];
      ol.innerHTML = st.map(x => `<li>${x.jp}${tr(x) ? `<span class="tr2">${tr(x)}</span>` : ""}</li>`).join("");
      const on = i => ol.querySelectorAll("li").forEach((li, k) => li.classList.toggle("cur", k === i));
      const sig = (ns, ew) => svg.querySelectorAll(".sg").forEach(c => { const cl = c.getAttribute("class"); c.classList.toggle("on", cl.includes("ns" + ns) || cl.includes("ew" + ew)); });
      const blink = v => svg.querySelector("#m .ind").classList.toggle("blink", v);
      const { c, h, w, e1, e2 } = g;
      let K, ev, dur, car;
      if (mode === "two") {
        const x = e1 + w / 2, y = e1 + 10;
        K = [[0, x, 360, 0], [1.6, x, e2 + 34, 0], [2.4, x, e2 + 34, 0], [4.2, x, y, 0], [4.9, x, y, 90], [7.4, x, y, 90], [9.2, 380, y, 90]];
        car = [[0, e2 - w / 2, -40, 180], [2.6, e2 - w / 2, -40, 180], [4.6, e2 - w / 2, 400, 180], [9.2, e2 - w / 2, 400, 180]];
        ev = [[0, () => { sig("g", "r"); blink(true); on(0); }], [2.4, () => on(1)], [4.2, () => on(2)], [4.9, () => blink(false)], [5.6, () => sig("y", "r")], [6.4, () => sig("r", "r")], [7, () => { sig("r", "g"); on(3); }]];
        dur = 9.4;
      } else if (mode === "small") {
        K = [[0, c - w / 2, 360, 0], [1.4, c - w / 2, e2 + 40, 0], [2.2, c - 5, e2 + 24, 0], [3.2, c - 5, e2 + 2, 0], [3.9, c - 2, c + 4, 30], [4.5, c + 8, c - w / 2, 75], [5, c + 22, c - w / 2, 90], [6.6, 380, c - w / 2, 90]];
        car = [[0, 400, 0, -90], [7, 400, 0, -90]];
        ev = [[0, () => { sig("g", "r"); blink(true); on(0); }], [3.2, () => on(1)], [5.2, () => blink(false)]];
        dur = 6.8;
      } else {
        K = [[0, c - w + 5, 360, 0], [1.6, c - w + 5, e2 + 26, 0], [2.6, c - w + 3, e2 - 2, 0], [3.3, e1 - 4, e2 - 9, -45], [3.9, e1 - 16, c + w - 6, -90], [5.6, -30, c + w - 6, -90]];
        car = [[0, 400, 0, -90], [6, 400, 0, -90]];
        svg.insertAdjacentHTML("beforeend", S.bike("bk"));
        ev = [[0, () => { sig("g", "r"); svg.querySelector("#m .ind").setAttribute("cx", "-5.5"); blink(true); on(0); }], [2.6, () => on(1)], [4.2, () => blink(false)]];
        dur = 5.8;
      }
      const actors = [{ sel: "#m", k: K }, { sel: "#car1", k: car }];
      if (mode === "left") actors.push({ sel: "#bk", k: [[0, c - w + 7, 420, 0], [2.6, c - w + 7, 420, 0], [5.8, c - w + 7, 300, 0]], lin: 1 });
      if (a) a.stop();
      a = anim(svg, actors, ev, dur);
      if (reduce()) a.show(dur); else a.play();
    };
    el.querySelectorAll(".fbtns button").forEach(b => b.onclick = () => set(b.dataset.m));
    el.querySelector(".replay").onclick = () => a && a.play();
    set("two");
  },
  replay: true
},
pass: {
  cap: T("右から追い越す。手前30mは追い越さない。緊急自動車にはゆずる", "Overtake on the right, never in the 30 m zone, and give way to emergency vehicles", "Menyalip dari kanan, jangan di zona 30 m, dan beri jalan kendaraan darurat"),
  html() {
    return `${btns([["ok", "追い越す"], ["ng", "禁止区間では"], ["em", "緊急自動車"]], "ok")}
    <svg viewBox="0 0 360 200" role="img" aria-label="追い越しの図">
      <rect width="360" height="200" fill="#9fb98a"/><rect x="0" y="56" width="360" height="88" fill="#3b4252"/>
      <rect class="zone" x="222" y="58" width="72" height="84" fill="#d23c3c" opacity=".28"/>
      <path d="M0 100 H360" stroke="#f2b134" stroke-width="3"/>
      ${zebra(298, 56, 22, 88, true)}
      ${lbl(258, 50, "手前30m：追越し禁止", { s: 11, c: "ink zl" })}${lbl(309, 162, "横断歩道", { s: 11, c: "ink" })}
      ${S.truck("tk")}${S.mop("m")}${S.amb("am")}${S.car("oc", "#f2b134")}
      <g id="ngm" opacity="0"><circle r="12" fill="#d23c3c"/>${lbl(0, 5, "×", { s: 14, c: "w" })}</g>
    </svg><p class="ftext" aria-live="polite"></p>`;
  },
  tx: {
    ok: T("右の合図を出して前の車の右側を通り、十分に前に出てから左にもどる。禁止区間より前で終える。", "Signal right, pass on the right, and return left only when well clear, before the no-overtaking zone.", "Isyarat kanan, lewat di kanan, kembali ke kiri setelah cukup jauh, sebelum zona larangan."),
    ng: T("交差点・踏切・横断歩道・自転車横断帯の手前30mでは、遅い車がいても追い越さない。", "Within 30 m before junctions, railway crossings, crosswalks and bicycle crossings, don't overtake, even behind a slow vehicle.", "Dalam 30 m sebelum persimpangan, perlintasan, zebra cross, dan penyeberangan sepeda, jangan menyalip walau di belakang kendaraan lambat."),
    em: T("交差点の近くでなければ、左に寄って道をゆずる。交差点やその近くなら、交差点を避けて左に寄り一時停止。", "Away from junctions, keep left and give way. At or near a junction, clear it, keep left and stop.", "Jauh dari persimpangan, menepi kiri dan beri jalan. Di atau dekat persimpangan, keluar, menepi kiri, dan berhenti.")
  },
  init(el, tr) {
    const svg = el.querySelector("svg"), out = el.querySelector(".ftext");
    let a = null;
    const blink = v => svg.querySelector("#m .ind").classList.toggle("blink", v);
    const set = mode => {
      el.querySelectorAll(".fbtns button").forEach(b => b.setAttribute("aria-pressed", b.dataset.m === mode));
      const s = this.tx[mode]; out.innerHTML = `${s.jp}${tr(s) ? `<span class="tr2">${tr(s)}</span>` : ""}`;
      svg.querySelector(".zone").style.display = svg.querySelector(".zl").style.display = mode === "em" ? "none" : "";
      const ngm = v => svg.querySelector("#ngm").setAttribute("opacity", v);
      let act, ev, dur;
      if (mode === "ok") {
        act = [{ sel: "#tk", k: [[0, 70, 78, 90], [7, 196, 78, 90]], lin: 1 }, { sel: "#m", k: [[0, 10, 78, 90], [1.4, 32, 78, 90], [2.4, 70, 116, 90], [3.8, 150, 116, 90], [5, 200, 80, 90], [7, 270, 78, 90]] }, { sel: "#oc", k: [[0, 420, 120, -90], [7, 420, 120, -90]] }, { sel: "#am", k: [[0, -60, 78, 90], [7, -60, 78, 90]] }];
        ev = [[0, () => { blink(false); ngm(0); }], [1, () => blink(true)], [2.6, () => blink(false)], [4.2, () => { svg.querySelector("#m .ind").setAttribute("cx", "-5.5"); blink(true); }], [5.4, () => { blink(false); svg.querySelector("#m .ind").setAttribute("cx", "5.5"); }]]; dur = 7;
      } else if (mode === "ng") {
        act = [{ sel: "#tk", k: [[0, 170, 78, 90], [7, 300, 78, 90]], lin: 1 }, { sel: "#m", k: [[0, 90, 78, 90], [2, 150, 78, 90], [7, 255, 78, 90]] }, { sel: "#oc", k: [[0, 420, 120, -90], [7, 420, 120, -90]] }, { sel: "#am", k: [[0, -60, 78, 90], [7, -60, 78, 90]] }, { sel: "#ngm", k: [[0, 208, 116, 0], [7, 208, 116, 0]] }];
        ev = [[0, () => { blink(false); ngm(0); }], [2, () => ngm(1)], [6, () => ngm(0)]]; dur = 7;
      } else {
        act = [{ sel: "#tk", k: [[0, 420, 78, 90], [7, 420, 78, 90]] }, { sel: "#m", k: [[0, 60, 80, 90], [1.6, 130, 80, 90], [2.6, 168, 66, 90], [6.6, 168, 66, 90], [8, 260, 78, 90]] }, { sel: "#am", k: [[0, -60, 86, 90], [1.6, -10, 86, 90], [4.6, 420, 92, 90]], lin: 1 }, { sel: "#oc", k: [[0, 420, 120, -90], [8, 420, 120, -90]] }];
        ev = [[0, () => { svg.querySelector("#m .ind").setAttribute("cx", "-5.5"); blink(true); ngm(0); svg.querySelector("#am .siren").classList.add("blink"); }], [2.8, () => blink(false)], [6.6, () => svg.querySelector("#m .ind").setAttribute("cx", "5.5")]]; dur = 8;
      }
      if (a) a.stop();
      a = anim(svg, act, ev, dur);
      if (reduce()) a.show(dur); else a.play();
    };
    el.querySelectorAll(".fbtns button").forEach(b => b.onclick = () => set(b.dataset.m));
    el.querySelector(".replay").onclick = () => a && a.play();
    set("ok");
  },
  replay: true
},
park: {
  cap: T("場所をえらぶと、止めてはいけない範囲が光ります", "Pick a place to light up where you may not stop", "Pilih tempat untuk menyorot area larangan"),
  z: [
    ["x", "交差点", 30, 50, "r", T("交差点とその端から5m：駐車も停車もだめ", "Junction and 5 m from its edge: no parking or stopping", "Persimpangan dan 5 m dari tepinya: dilarang parkir dan berhenti")],
    ["c", "横断歩道", 80, 132, "r", T("横断歩道の前後5m：駐車も停車もだめ", "5 m before and after a crosswalk: no parking or stopping", "5 m sebelum dan sesudah zebra cross: dilarang parkir dan berhenti")],
    ["b", "バス停", 150, 230, "r", T("バス停の標示板から10m（運行時間中）：駐車も停車もだめ", "10 m from a bus stop sign (in service hours): no parking or stopping", "10 m dari papan halte (jam operasi): dilarang parkir dan berhenti")],
    ["g", "車庫", 232, 268, "o", T("車庫の出入口から3m：駐車はだめ、停車はできる", "3 m from a garage entrance: no parking, stopping OK", "3 m dari pintu garasi: dilarang parkir, berhenti boleh")],
    ["h", "消火栓", 300, 340, "o", T("消火栓から5m：駐車はだめ、停車はできる", "5 m from a hydrant: no parking, stopping OK", "5 m dari hidran: dilarang parkir, berhenti boleh")]
  ],
  html() {
    return `<div class="fbtns">${this.z.map(([k, n], i) => `<button type="button" data-m="${k}" aria-pressed="${i === 0}">${n}</button>`).join("")}</div>
    <svg viewBox="0 0 360 170" role="img" aria-label="駐停車禁止の場所の図">
      <rect width="360" height="170" fill="#cfd6e2"/><rect x="0" y="64" width="360" height="80" fill="#3b4252"/><rect x="0" y="0" width="30" height="170" fill="#3b4252"/>
      <path d="M30 104 H360" stroke="#fff" stroke-width="2" stroke-dasharray="14 10"/>
      ${zebra(100, 64, 12, 80, true)}
      ${this.z.map(([k, , x1, x2, t]) => `<rect class="pz" data-k="${k}" x="${x1}" y="64" width="${x2 - x1}" height="40" fill="${t === "r" ? "#d23c3c" : "#f2b134"}" opacity=".18"/>`).join("")}
      <g transform="translate(190 56)"><rect x="-2" y="-30" width="4" height="30" fill="#333"/><circle cy="-34" r="8" fill="#1d6fd8"/>${lbl(0, -30, "B", { s: 10, c: "w" })}</g>
      <rect x="244" y="40" width="12" height="24" fill="#8a94a6"/>${lbl(250, 34, "車庫", { s: 10, c: "ink" })}
      <g transform="translate(320 52)"><rect x="-5" y="-10" width="10" height="14" rx="3" fill="#d23c3c"/><rect x="-8" y="-4" width="16" height="4" fill="#d23c3c"/></g>
      ${lbl(350, 162, "赤＝駐車も停車もだめ　黄＝駐車だけだめ（距離は下の文で）", { s: 10, a: "end", c: "ink" })}
    </svg><p class="ftext" aria-live="polite"></p>`;
  },
  init(el, tr) {
    const out = el.querySelector(".ftext");
    const set = k => {
      el.querySelectorAll(".fbtns button").forEach(b => b.setAttribute("aria-pressed", b.dataset.m === k));
      el.querySelectorAll(".pz").forEach(r => r.setAttribute("opacity", r.dataset.k === k ? ".85" : ".18"));
      const z = this.z.find(x => x[0] === k)[5]; out.innerHTML = `${z.jp}${tr(z) ? `<span class="tr2">${tr(z)}</span>` : ""}`;
    };
    el.querySelectorAll(".fbtns button").forEach(b => b.onclick = () => set(b.dataset.m));
    set("x");
  }
},
hazard: {
  cap: T("同じ場面で、2つの走り方をくらべます", "The same scene, ridden two ways", "Situasi yang sama, dua cara berkendara"),
  html() {
    return `${btns([["fast", "速いまま横を通る"], ["safe", "速度を落として間をあける"]], "fast")}
    <svg viewBox="0 0 360 200" role="img" aria-label="駐車車両のかげから子どもが出てくる図">
      <rect width="360" height="200" fill="#cfd6e2"/><rect x="0" y="48" width="360" height="104" fill="#3b4252"/>
      <path d="M0 100 H360" stroke="#fff" stroke-width="2" stroke-dasharray="14 10"/>
      <rect x="250" y="0" width="40" height="48" fill="#3b4252"/><rect x="200" y="0" width="50" height="44" fill="#a3866a"/><rect x="290" y="0" width="70" height="44" fill="#a3866a"/>
      ${S.car("pk", "#e8edf5")}${S.ped("kid", "#d23c3c")}${S.mop("m")}${S.car("oc", "#f2b134")}
      <g id="hiya" opacity="0"><rect x="-38" y="-14" width="76" height="24" rx="12" fill="#d23c3c"/>${lbl(0, 3, "ヒヤリ！", { s: 13, c: "w" })}</g>
      <g id="safe" opacity="0"><rect x="-38" y="-14" width="76" height="24" rx="12" fill="#24935a"/>${lbl(0, 3, "止まれた", { s: 13, c: "w" })}</g>
    </svg><p class="ftext" aria-live="polite"></p>`;
  },
  tx: {
    fast: T("速いまま駐車車両のすぐ横を通ると、かげから出た子どもをよけられません。", "Passing fast and close to the parked car, you can't avoid a child who steps out.", "Lewat cepat dan dekat mobil parkir, Anda tak bisa menghindari anak yang muncul."),
    safe: T("速度を落とし、駐車車両との間をあけておけば、子どもが出てきても止まれます。", "Slow down and leave a gap, and you can stop if a child steps out.", "Pelankan dan beri jarak, sehingga Anda bisa berhenti jika anak muncul.")
  },
  init(el, tr) {
    const svg = el.querySelector("svg"), out = el.querySelector(".ftext");
    let a = null;
    const vis = (id, v) => svg.querySelector(id).setAttribute("opacity", v);
    const set = mode => {
      el.querySelectorAll(".fbtns button").forEach(b => b.setAttribute("aria-pressed", b.dataset.m === mode));
      const s = this.tx[mode]; out.innerHTML = `${s.jp}${tr(s) ? `<span class="tr2">${tr(s)}</span>` : ""}`;
      const fast = mode === "fast";
      const act = [
        { sel: "#pk", k: [[0, 180, 62, 90], [9, 180, 62, 90]] },
        { sel: "#oc", k: [[0, 400, 124, -90], [fast ? 3 : 5, 120, 124, -90], [fast ? 5 : 8, -40, 124, -90]], lin: 1 },
        { sel: "#kid", k: [[0, 210, 60, 90], [1.6, 210, 60, 90], [2.2, 210, 84, 180], [4, 210, 84, 180], [5, 210, 112, 180]] },
        fast ? { sel: "#m", k: [[0, -10, 80, 90], [1.9, 176, 80, 90], [2.15, 190, 82, 104], [2.4, 196, 88, 116], [5, 196, 88, 116]], lin: 1 }
             : { sel: "#m", k: [[0, -10, 86, 90], [1.7, 120, 90, 90], [2.4, 160, 90, 90], [2.9, 172, 90, 90], [4, 172, 90, 90], [5.4, 172, 90, 90]] },
        { sel: "#hiya", k: [[0, 196, 150, 0], [9, 196, 150, 0]] }, { sel: "#safe", k: [[0, 172, 150, 0], [9, 172, 150, 0]] }
      ];
      const ev = fast ? [[2.3, () => vis("#hiya", 1)]] : [[2.9, () => vis("#safe", 1)]];
      if (a) a.stop();
      a = anim(svg, act, ev, fast ? 5 : 5.6, () => { vis("#hiya", 0); vis("#safe", 0); });
      if (reduce()) a.show(9); else a.play();
    };
    el.querySelectorAll(".fbtns button").forEach(b => b.onclick = () => set(b.dataset.m));
    el.querySelector(".replay").onclick = () => a && a.play();
    set("fast");
  },
  replay: true
}
};

window.LEARN = { UNITS, NUMS, FIGS, CHARS, chara, T };
