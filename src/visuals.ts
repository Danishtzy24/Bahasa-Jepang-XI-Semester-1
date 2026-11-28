/* Visual premium — scene SVG murni, tanpa gambar eksternal.
   Desain: ilustrasi padat + diagram jelas, warna palet live. */
import type { Block } from './types';

const INK = '#293e35';
const GREEN = '#52745e';
const ORANGE = '#e67940';
const DEEP = '#b9572c';
const SAGE = '#edf1e6';
const PAPER = '#fffefa';
const LINE = '#e6e8dd';
const MUTED = '#7d8777';
const CREAM = '#f6f5ef';

function wrap(caption: string, body: string, tag = 'VISUAL'): string {
  return `<div class="vlab">
    <div class="vlab-cap"><span>${caption}</span><b>${tag}</b></div>
    <div class="vlab-stage">${body}</div>
  </div>`;
}

/* ══════════ 1 · KOMpas Arah Mata Angin ══════════ */
function compass(): string {
  return wrap(
    'Arah mata angin — letakkan setiap wilayah pada kompas.',
    `<div class="scene scene-compass">
      <svg class="cmp-bg" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#e8efe4"/><stop offset="1" stop-color="#f6f3ea"/>
          </linearGradient>
          <radialGradient id="glow" cx="50%" cy="45%" r="50%">
            <stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="640" height="360" fill="url(#sky)"/>
        <!-- islands silhouette -->
        <path d="M40 260 Q90 230 140 255 T240 250 T340 265 T450 245 T560 260 T640 250 L640 360 L0 360 Z" fill="#dfe8d8"/>
        <path d="M80 300 Q160 280 240 300 T400 295 T560 305 L640 300 L640 360 L0 360 Z" fill="#cfdcc8"/>
        <circle cx="320" cy="150" r="130" fill="url(#glow)"/>
        <!-- decorative clouds -->
        <g fill="#fff" opacity=".7">
          <ellipse cx="120" cy="70" rx="36" ry="14"/><ellipse cx="150" cy="64" rx="24" ry="12"/>
          <ellipse cx="520" cy="90" rx="40" ry="15"/><ellipse cx="555" cy="84" rx="22" ry="11"/>
        </g>
      </svg>
      <div class="cmp-core">
        <svg class="cmp-dial" viewBox="0 0 280 280" aria-hidden="true">
          <circle cx="140" cy="140" r="118" fill="${PAPER}" stroke="${LINE}" stroke-width="3"/>
          <circle cx="140" cy="140" r="100" fill="none" stroke="${SAGE}" stroke-width="18"/>
          <circle cx="140" cy="140" r="74" fill="none" stroke="${GREEN}" stroke-width="1.5" stroke-dasharray="3 5" opacity=".55"/>
          <!-- ticks -->
          ${Array.from({length:36},(_,i)=>{
            const a=i*10*Math.PI/180, r1=i%9===0?88:94, r2=100;
            const x1=140+Math.cos(a)*r1, y1=140+Math.sin(a)*r1;
            const x2=140+Math.cos(a)*r2, y2=140+Math.sin(a)*r2;
            return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${i%9===0?INK:MUTED}" stroke-width="${i%9===0?2.5:1}" opacity="${i%9===0?.85:.4}"/>`;
          }).join('')}
          <!-- needle -->
          <g class="cmp-needle">
            <path d="M140 42 L152 140 L140 128 L128 140 Z" fill="${DEEP}"/>
            <path d="M140 238 L128 140 L140 152 L152 140 Z" fill="${GREEN}"/>
            <path d="M238 140 L140 128 L152 140 L140 152 Z" fill="${ORANGE}"/>
            <path d="M42 140 L140 152 L128 140 L140 128 Z" fill="${INK}" opacity=".75"/>
          </g>
          <circle cx="140" cy="140" r="10" fill="${PAPER}" stroke="${GREEN}" stroke-width="3"/>
          <circle cx="140" cy="140" r="3.5" fill="${DEEP}"/>
          <text x="140" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="${DEEP}" font-family="DM Sans,sans-serif">N</text>
          <text x="140" y="262" text-anchor="middle" font-size="11" font-weight="700" fill="${GREEN}" font-family="DM Sans,sans-serif">S</text>
          <text x="262" y="145" text-anchor="middle" font-size="11" font-weight="700" fill="${ORANGE}" font-family="DM Sans,sans-serif">E</text>
          <text x="18" y="145" text-anchor="middle" font-size="11" font-weight="700" fill="${INK}" font-family="DM Sans,sans-serif">W</text>
        </svg>
        <div class="cmp-pin cmp-n"><b lang="ja">きた</b><i>kita</i><s>utara</s></div>
        <div class="cmp-pin cmp-s"><b lang="ja">みなみ</b><i>minami</i><s>selatan</s></div>
        <div class="cmp-pin cmp-e"><b lang="ja">ひがし</b><i>higashi</i><s>timur</s></div>
        <div class="cmp-pin cmp-w"><b lang="ja">にし</b><i>nishi</i><s>barat</s></div>
      </div>
      <ul class="cmp-legend">
        <li><b lang="ja">きたスマトラ</b><i>kita-Sumatera</i><span>utara Sumatera</span></li>
        <li><b lang="ja">にしジャワ</b><i>nishi-Jawa</i><span>barat Jawa</span></li>
        <li><b lang="ja">みなみスラウェシ</b><i>minami-Sulawesi</i><span>selatan Sulawesi</span></li>
        <li><b lang="ja">ひがしカリマンタン</b><i>higashi-Kalimantan</i><span>timur Kalimantan</span></li>
      </ul>
    </div>`,
    'ARAH'
  );
}

/* ══════════ 2 · KOTA KATAKANA (peta) ══════════ */
function citymap(): string {
  // Longitude / latitude, projected identically to public/maps/indonesia.svg.
  const project = (lon: number, lat: number) => ({
    x: ((25 + (lon - 94) * 19.3) / 1000 * 100).toFixed(3),
    y: ((30 + (7 - lat) * 19.3) / 440 * 100).toFixed(3),
  });
  const cities = [
    { j: 'ジャカルタ', r: 'Jakarta', m: 'DKI Jakarta', lon: 106.8456, lat: -6.2088, hot: true },
    { j: 'メダン', r: 'Medan', m: 'Sumatera Utara', lon: 98.6722, lat: 3.5952 },
    { j: 'パダン', r: 'Padang', m: 'Sumatera Barat', lon: 100.3543, lat: -0.9471 },
    { j: 'バンドン', r: 'Bandung', m: 'Jawa Barat', lon: 107.6191, lat: -6.9175 },
    { j: 'スラバヤ', r: 'Surabaya', m: 'Jawa Timur', lon: 112.7521, lat: -7.2575 },
    { j: 'ジョグジャカルタ', r: 'Yogyakarta', m: 'DI Yogyakarta', lon: 110.3695, lat: -7.7956 },
    { j: 'デンパサール', r: 'Denpasar', m: 'Bali', lon: 115.2167, lat: -8.65 },
    { j: 'マカッサル', r: 'Makassar', m: 'Sulawesi Selatan', lon: 119.4327, lat: -5.1477 },
    { j: 'バリックパパン', r: 'Balikpapan', m: 'Kalimantan Timur', lon: 116.8529, lat: -1.2379 },
    { j: 'マナド', r: 'Manado', m: 'Sulawesi Utara', lon: 124.8455, lat: 1.4748 },
    { j: 'ジャヤプラ', r: 'Jayapura', m: 'Papua', lon: 140.7181, lat: -2.5916 },
    { j: 'スマラン', r: 'Semarang', m: 'Jawa Tengah', lon: 110.4203, lat: -6.9667 },
  ].map(c => ({ ...c, ...project(c.lon, c.lat) }));
  return wrap(
    'Peta Indonesia — 12 kota dalam katakana.',
    `<div class="scene scene-city">
      <p class="map-mobile-hint">Geser peta untuk melihat seluruh Indonesia <span aria-hidden="true">↔</span></p>
      <div class="city-map-viewport" tabindex="0" role="region" aria-label="Peta Indonesia; geser horizontal pada layar kecil">
      <div class="city-map">
        <img src="./maps/indonesia.svg" class="archipelago" width="1000" height="440"
          alt="Peta geografis kepulauan Indonesia: Sumatera, Jawa, Kalimantan, Sulawesi, Maluku, Nusa Tenggara, dan Papua." loading="lazy">
        ${cities.map((c,i)=>`
          <button class="city-pin ${c.hot?'hot':''} ${c.lon>135?'pin-west':''}" style="--x:${c.x}%;--y:${c.y}%;--d:${i*50}ms" type="button" aria-label="${c.r} — ${c.j}, ${c.m}" title="${c.r} · ${c.m}">
            <span class="cp-dot"></span>
            <span class="cp-card"><b lang="ja">${c.j}</b><i>${c.r}</i><s>${c.m}</s></span>
          </button>`).join('')}
      </div>
      </div>
      <div class="city-strip">
        ${cities.map(c=>`<span class="cs-item"><b lang="ja">${c.j}</b><i>${c.r}</i></span>`).join('')}
      </div>
    </div>`,
    'PETA'
  );
}

/* ══════════ 3 · POLA SUnde ══════════ */
function patternFlow(): string {
  return wrap(
    'Susun kalimat tinggal: tempat → に → すんでいます.',
    `<div class="scene scene-build">
      <div class="build-track">
        <div class="bld-slot obj">
          <span class="bld-tag">TEMPAT</span>
          <b lang="ja">ジャカルタ</b><i>Jakarta</i>
        </div>
        <span class="bld-op">＋</span>
        <div class="bld-slot particle">
          <span class="bld-tag">PARTIKEL</span>
          <b lang="ja">に</b><i>ni · di</i>
        </div>
        <span class="bld-op">＋</span>
        <div class="bld-slot verb">
          <span class="bld-tag">KATA KERJA</span>
          <b lang="ja">すんでいます</b><i>sunde imasu · tinggal</i>
        </div>
        <span class="bld-op eq">＝</span>
        <div class="bld-result">
          <b lang="ja">ジャカルタに すんでいます。</b>
          <i>Jakarta ni sunde imasu.</i>
          <s>Saya tinggal di Jakarta.</s>
        </div>
      </div>
      <div class="build-ask">
        <div class="ask-q">
          <span class="ask-badge">TANYA</span>
          <b lang="ja">どこに すんでいますか。</b>
          <i>doko ni sunde imasu ka?</i>
        </div>
        <div class="ask-a">
          <span class="ask-badge alt">JAWAB</span>
          <b lang="ja">メダンに すんでいます。</b>
          <i>Medan ni sunde imasu. · Saya tinggal di Medan.</i>
        </div>
      </div>
    </div>`,
    'POLA'
  );
}

/* ══════════ 4 · LETAK (arimasu) ══════════ */
function locate(): string {
  return wrap(
    'Letak kota — arahkan panah dari kota ke wilayahnya.',
    `<div class="scene scene-locate">
      <div class="loc-route">
        <div class="loc-node city">
          <span class="ln-tag">KOTA</span>
          <div class="ln-flag" aria-hidden="true">
            <svg viewBox="0 0 48 48"><rect x="10" y="8" width="4" height="34" rx="2" fill="${INK}"/><path d="M14 10h24l-6 8 6 8H14Z" fill="${ORANGE}"/></svg>
          </div>
          <b lang="ja">パダン</b><i>Padang</i>
        </div>
        <div class="loc-connector">
          <span class="lc-part" lang="ja">は</span>
          <span class="lc-line"></span>
          <span class="lc-part alt" lang="ja">に あります</span>
        </div>
        <div class="loc-node region">
          <span class="ln-tag">WILAYAH</span>
          <div class="ln-map" aria-hidden="true">
            <svg viewBox="0 0 48 48"><ellipse cx="24" cy="24" rx="16" ry="20" fill="#b8cfb0"/><path d="M18 14 Q24 10 30 16 L28 36 Q24 40 18 34Z" fill="#9dbb94"/></svg>
          </div>
          <b lang="ja">にしスマトラ</b><i>nishi-Sumatera · barat</i>
        </div>
      </div>
      <div class="loc-out">
        <b lang="ja">パダンは にしスマトラに あります。</b>
        <s>Padang berada di barat Sumatera.</s>
      </div>
      <div class="loc-pair">
        <div class="lp yes">
          <span class="lp-icon" aria-hidden="true">🏢</span>
          <b lang="ja">あります</b><i>arimasu</i>
          <s>benda mati · kota · bangunan</s>
        </div>
        <div class="lp no">
          <span class="lp-icon" aria-hidden="true">🐾</span>
          <b lang="ja">います</b><i>imasu</i>
          <s>makhluk hidup · orang · hewan</s>
        </div>
      </div>
    </div>`,
    'LETAK'
  );
}

/* ══════════ 5 · FREKUENSI ══════════ */
function freq(): string {
  const rows = [
    { j: 'よく', r: 'yoku', m: 'sering', pct: 90, pos: true, form: '～ します' },
    { j: 'ときどき', r: 'tokidoki', m: 'kadang-kadang', pct: 55, pos: true, form: '～ します' },
    { j: 'あまり', r: 'amari', m: 'jarang', pct: 22, pos: false, form: '～ しません' },
    { j: 'ぜんぜん', r: 'zenzen', m: 'sama sekali tidak', pct: 5, pos: false, form: '～ しません' },
  ];
  return wrap(
    'Skala frekuensi — dari paling sering hingga tidak sama sekali.',
    `<div class="scene scene-freq">
      <div class="freq-meter">
        ${rows.map((f,i)=>`
          <div class="fm-row ${f.pos?'pos':'neg'}" style="--w:${f.pct}%;--d:${i*120}ms">
            <div class="fm-label"><b lang="ja">${f.j}</b><i>${f.r}</i></div>
            <div class="fm-bar"><span></span><em style="left:${f.pct}%"></em></div>
            <div class="fm-meta"><s>${f.m}</s><strong lang="ja">${f.form}</strong></div>
          </div>`).join('')}
        <div class="fm-scale"><span>セレ</span><span>·</span><span>ゼロ</span></div>
      </div>
      <div class="freq-rules">
        <div class="fr ok"><b lang="ja">よく · ときどき</b><span>bentuk positif ～します</span></div>
        <div class="fr no"><b lang="ja">あまり · ぜんぜん</b><span>wajib negatif ～しません</span></div>
      </div>
    </div>`,
    'FREKUENSI'
  );
}

/* ══════════ 6 · PELAKU (keluarga) ══════════ */
function family(): string {
  const mem = [
    { j: 'ちち', r: 'chichi', m: 'ayah', icon: '👨' },
    { j: 'はは', r: 'haha', m: 'ibu', icon: '👩' },
    { j: 'あに', r: 'ani', m: 'kakak laki-laki', icon: '👦' },
    { j: 'あね', r: 'ane', m: 'kakak perempuan', icon: '👧' },
    { j: 'おとうと', r: 'otouto', m: 'adik laki-laki', icon: '🧒' },
    { j: 'いもうと', r: 'imouto', m: 'adik perempuan', icon: '👶' },
    { j: 'そふ', r: 'sofu', m: 'kakek', icon: '👴' },
    { j: 'そぼ', r: 'sobo', m: 'nenek', icon: '👵' },
  ];
  return wrap(
    'Siapa yang mengerjakan? Pelaku + が + kegiatan.',
    `<div class="scene scene-family">
      <div class="fam-cast">
        ${mem.map((x,i)=>`
          <div class="fam-face" style="--d:${i*60}ms">
            <span class="ff-emoji" aria-hidden="true">${x.icon}</span>
            <b lang="ja">${x.j}</b><i>${x.r}</i><s>${x.m}</s>
          </div>`).join('')}
      </div>
      <div class="fam-sentence">
        <span class="fs-chip who" lang="ja">はは</span>
        <span class="fs-chip part" lang="ja">が</span>
        <span class="fs-chip what" lang="ja">そうじを</span>
        <span class="fs-chip act" lang="ja">します</span>
      </div>
      <div class="fam-out">
        <b lang="ja">ははが そうじを します。</b>
        <s>Ibu membersihkan rumah.</s>
      </div>
      <div class="fam-ask">
        <b lang="ja">だれが りょうりを しますか。</b>
        <i>Siapa yang memasak? → <strong lang="ja">ははです。</strong> / <strong lang="ja">ははが します。</strong></i>
      </div>
    </div>`,
    'PELAKU'
  );
}

/* ══════════ 7 · PEKERJAAN RUMAH ══════════ */
function chores(): string {
  const list = [
    { j: 'そうじ', r: 'souji', m: 'membersihkan', ic: '🧹' },
    { j: 'せんたく', r: 'sentaku', m: 'mencuci baju', ic: '👕' },
    { j: 'りょうり', r: 'ryouri', m: 'memasak', ic: '🍳' },
    { j: 'さらを あらう', r: 'sara o arau', m: 'cuci piring', ic: '🍽️' },
    { j: 'アイロン', r: 'airon', m: 'menyetrika', ic: '🧺' },
    { j: 'かいもの', r: 'kaimono', m: 'berbelanja', ic: '🛒' },
  ];
  return wrap(
    'Kegiatan + を + します — pola pekerjaan rumah.',
    `<div class="scene scene-chores">
      <div class="ch-tiles">
        ${list.map((c,i)=>`
          <div class="ch-tile" style="--d:${i*70}ms">
            <span class="cht-ic" aria-hidden="true">${c.ic}</span>
            <span class="cht-o">を</span>
            <b lang="ja">${c.j}</b><i>${c.r}</i><s>${c.m}</s>
          </div>`).join('')}
      </div>
      <div class="ch-machine">
        <div class="cm-slot"><small>KEGIATAN</small><b lang="ja">そうじ</b></div>
        <span class="cm-plus">＋</span>
        <div class="cm-slot o"><small>OBJEK</small><b lang="ja">を</b></div>
        <span class="cm-plus">＋</span>
        <div class="cm-slot v"><small>KERJA</small><b lang="ja">します</b></div>
        <span class="cm-eq">＝</span>
        <div class="cm-out"><b lang="ja">そうじを します。</b><i>Saya membersihkan.</i></div>
      </div>
    </div>`,
    'POLA'
  );
}

/* ══════════ 8 · DENAH RUMAH ══════════ */
function floorplan(): string {
  return wrap(
    'Denah rumah — cocokkan setiap ruangan.',
    `<div class="scene scene-floor">
      <div class="fp-board">
        <svg class="fp-walls" viewBox="0 0 560 320" aria-hidden="true">
          <rect x="8" y="8" width="544" height="304" rx="18" fill="${PAPER}" stroke="${GREEN}" stroke-width="5"/>
          <line x1="230" y1="8" x2="230" y2="200" stroke="${GREEN}" stroke-width="3.5"/>
          <line x1="390" y1="8" x2="390" y2="312" stroke="${GREEN}" stroke-width="3.5"/>
          <line x1="8" y1="200" x2="230" y2="200" stroke="${GREEN}" stroke-width="3.5"/>
          <line x1="230" y1="150" x2="390" y2="150" stroke="${GREEN}" stroke-width="3.5"/>
          <line x1="230" y1="230" x2="390" y2="230" stroke="${GREEN}" stroke-width="3.5"/>
          <line x1="8" y1="240" x2="140" y2="240" stroke="${GREEN}" stroke-width="3.5"/>
          <line x1="140" y1="240" x2="140" y2="312" stroke="${GREEN}" stroke-width="3.5"/>
          <!-- door swings -->
          <path d="M230 200 A30 30 0 0 1 200 230" fill="none" stroke="${ORANGE}" stroke-width="2" stroke-dasharray="3 3"/>
          <path d="M390 150 A26 26 0 0 0 416 176" fill="none" stroke="${ORANGE}" stroke-width="2" stroke-dasharray="3 3"/>
          <!-- furniture hints -->
          <rect x="40" y="40" width="70" height="40" rx="8" fill="${SAGE}" stroke="${LINE}"/>
          <rect x="50" y="250" width="60" height="40" rx="8" fill="#f3e6d8" stroke="${LINE}"/>
          <circle cx="300" cy="70" r="22" fill="${SAGE}" stroke="${LINE}"/>
          <rect x="430" y="40" width="80" height="50" rx="8" fill="#e8efe4" stroke="${LINE}"/>
        </svg>
        <div class="fp-tag fp-ima"><b lang="ja">いま</b><i>ima</i><s>ruang keluarga</s></div>
        <div class="fp-tag fp-kyaku"><b lang="ja">きゃくま</b><i>kyakuma</i><s>ruang tamu</s></div>
        <div class="fp-tag fp-dai"><b lang="ja">だいどころ</b><i>daidokoro</i><s>dapur</s></div>
        <div class="fp-tag fp-heya"><b lang="ja">へや</b><i>heya</i><s>kamar</s></div>
        <div class="fp-tag fp-niwa"><b lang="ja">にわ</b><i>niwa</i><s>halaman</s></div>
        <div class="fp-tag fp-basu"><b lang="ja">バスルーム</b><i>basuruumu</i><s>kamar mandi</s></div>
      </div>
      <div class="fp-uses">
        <div class="fu"><b lang="ja">～に があります</b><i>ni ga arimasu · ada benda di …</i></div>
        <div class="fu"><b lang="ja">～で します</b><i>de shimasu · melakukan di …</i></div>
      </div>
    </div>`,
    'DENAH'
  );
}

/* ══════════ 9 · PARTIKEL DE ══════════ */
function place(): string {
  return wrap(
    'で = tempat kegiatan · に = lokasi benda.',
    `<div class="scene scene-place">
      <div class="pl-stage">
        <div class="pl-room" aria-hidden="true">
          <svg viewBox="0 0 200 140">
            <rect x="4" y="4" width="192" height="132" rx="12" fill="${SAGE}" stroke="${GREEN}" stroke-width="3"/>
            <rect x="20" y="70" width="70" height="40" rx="8" fill="#d8c4a8"/>
            <rect x="110" y="30" width="50" height="70" rx="6" fill="${PAPER}" stroke="${LINE}"/>
            <circle cx="140" cy="55" r="12" fill="#9ec4d8"/>
            <rect x="30" y="20" width="40" height="28" rx="6" fill="${PAPER}" stroke="${ORANGE}" stroke-width="2"/>
            <text x="50" y="39" text-anchor="middle" font-size="11" fill="${DEEP}" font-weight="700">PR</text>
          </svg>
        </div>
        <div class="pl-flow">
          <div class="plf-node">
            <small>TEMPAT</small><b lang="ja">いま</b><i>ima · ruang keluarga</i>
          </div>
          <div class="plf-part big"><b lang="ja">で</b><i>de · di</i></div>
          <div class="plf-node alt">
            <small>KEGIATAN</small><b lang="ja">しゅくだいを します</b><i>shukudai o shimasu · mengerjakan PR</i>
          </div>
        </div>
      </div>
      <div class="pl-out"><b lang="ja">いまで しゅくだいを します。</b><s>Saya mengerjakan PR di ruang keluarga.</s></div>
      <div class="pl-vs">
        <div class="plv de"><b lang="ja">で · de</b><span>tempat <em>kegiatan</em> berlangsung</span></div>
        <div class="plv ni"><b lang="ja">に · ni</b><span>lokasi <em>benda</em> berada</span></div>
      </div>
    </div>`,
    'PARTIKEL'
  );
}

/* ══════════ 10 · ALASAN KARA ══════════ */
function reason(): string {
  return wrap(
    'Alasan di akhir kalimat dengan から.',
    `<div class="scene scene-reason">
      <div class="rs-chain">
        <div class="rs-box"><b lang="ja">あかるい</b><i>akarui · terang</i></div>
        <span class="rs-op">＋</span>
        <div class="rs-box"><b lang="ja">です</b><i>desu · sopan</i></div>
        <span class="rs-op">＋</span>
        <div class="rs-box hi"><b lang="ja">から</b><i>kara · karena</i></div>
        <span class="rs-op">＝</span>
        <div class="rs-out"><b lang="ja">あかるいですから。</b><s>Karena terang.</s></div>
      </div>
      <div class="rs-chat">
        <div class="rc-bubble a">
          <span>A</span>
          <div><b lang="ja">どうして いまで しますか。</b><i>Mengapa di ruang keluarga?</i></div>
        </div>
        <div class="rc-bubble b">
          <span>B</span>
          <div><b lang="ja">あかるいですから。</b><i>Karena terang.</i></div>
        </div>
        <div class="rc-bubble a">
          <span>A</span>
          <div><b lang="ja">そうですか。</b><i>Begitu.</i></div>
        </div>
      </div>
    </div>`,
    'ALASAN'
  );
}

/* ══════════ 11 · SIFAT (warna & ukuran) ══════════ */
function attrs(): string {
  const colors = [
    { j: 'しろい', r: 'shiroi', m: 'putih', hex: '#f7f4ec' },
    { j: 'くろい', r: 'kuroi', m: 'hitam', hex: '#2c2c2c' },
    { j: 'あかい', r: 'akai', m: 'merah', hex: '#c45c4a' },
    { j: 'あおい', r: 'aoi', m: 'biru', hex: '#5b7fa6' },
    { j: 'きいろい', r: 'kiiroi', m: 'kuning', hex: '#e0b64a' },
    { j: 'みどり', r: 'midori', m: 'hijau', hex: '#5a8f6a' },
  ];
  return wrap(
    'Warna & ukuran mendeskripsikan hewan.',
    `<div class="scene scene-attrs">
      <div class="at-preview">
        <svg class="at-cat" viewBox="0 0 200 160" aria-hidden="true">
          <ellipse cx="100" cy="120" rx="55" ry="30" fill="#3a3a3a"/>
          <circle cx="100" cy="70" r="40" fill="#3a3a3a"/>
          <path d="M70 45 L62 18 L88 36Z" fill="#3a3a3a"/>
          <path d="M130 45 L138 18 L112 36Z" fill="#3a3a3a"/>
          <circle cx="86" cy="68" r="6" fill="#e0b64a"/><circle cx="114" cy="68" r="6" fill="#e0b64a"/>
          <circle cx="86" cy="68" r="2.5" fill="${INK}"/><circle cx="114" cy="68" r="2.5" fill="${INK}"/>
          <path d="M96 80 Q100 86 104 80" stroke="${PAPER}" stroke-width="2" fill="none"/>
          <path d="M60 75 L30 70 M60 82 L30 86 M140 75 L170 70 M140 82 L170 86" stroke="#555" stroke-width="1.5"/>
          <path d="M155 120 Q180 100 175 130" stroke="#3a3a3a" stroke-width="10" fill="none" stroke-linecap="round"/>
        </svg>
        <div class="at-caption"><b lang="ja">くろい ねこ</b><i>kuroi neko · kucing hitam</i></div>
      </div>
      <div class="at-grid">
        <div class="at-label">色 · WARNA</div>
        <div class="at-colors">
          ${colors.map(c=>`
            <div class="atc" style="--sw:${c.hex}">
              <span class="atc-swatch"></span>
              <b lang="ja">${c.j}</b><i>${c.r}</i><s>${c.m}</s>
            </div>`).join('')}
        </div>
        <div class="at-label">大きさ · UKURAN</div>
        <div class="at-sizes">
          <div class="ats sm"><b lang="ja">ちいさい</b><i>chiisai</i><s>kecil</s></div>
          <div class="ats lg"><b lang="ja">おおきい</b><i>ookii</i><s>besar</s></div>
          <div class="ats md"><b lang="ja">ながい</b><i>nagai</i><s>panjang</s></div>
          <div class="ats md"><b lang="ja">みじかい</b><i>mijikai</i><s>pendek</s></div>
        </div>
      </div>
    </div>`,
    'SIFAT'
  );
}

/* ══════════ 12 · KEINGINAN ══════════ */
function want(): string {
  return wrap(
    'Keinginan memelihara: ～たい vs ～たくない.',
    `<div class="scene scene-want">
      <div class="wn-col yes">
        <div class="wn-ic" aria-hidden="true">😻</div>
        <span class="wn-tag">INGIN</span>
        <b lang="ja">かいたいです</b><i>kaitai desu</i>
        <s>Saya ingin memelihara.</s>
        <div class="wn-ex"><b lang="ja">ねこが かいたいです。</b><i>neko ga kaitai desu.</i></div>
        <div class="wn-formula"><span>かう</span><em>＋</em><b>たいです</b></div>
      </div>
      <div class="wn-vs" aria-hidden="true"><span>⇄</span></div>
      <div class="wn-col no">
        <div class="wn-ic" aria-hidden="true">😿</div>
        <span class="wn-tag">TIDAK INGIN</span>
        <b lang="ja">かいたくないです</b><i>kaitaku nai desu</i>
        <s>Saya tidak ingin memelihara.</s>
        <div class="wn-ex"><b lang="ja">いぬは かいたくないです。</b><i>inu wa kaitaku nai desu.</i></div>
        <div class="wn-formula"><span>かう</span><em>＋</em><b>たくないです</b></div>
      </div>
      <div class="wn-note">
        <b>ん</b> Bentuk keadaan <span lang="ja">かっています</span> (sudah memelihara) berbeda dari keinginan <span lang="ja">かいたい</span>.
      </div>
    </div>`,
    'BENTUK'
  );
}

/* ══════════ 13 · -MASU ══════════ */
function masu(): string {
  return wrap(
    'Mesin konjugasi: ます → ません.',
    `<div class="scene scene-masu">
      <div class="ms-machine">
        <div class="ms-in">
          <small>BENTUK POSITIF</small>
          <div class="ms-chips">
            <span lang="ja">たべます</span><span lang="ja">のみます</span><span lang="ja">します</span><span lang="ja">みます</span>
          </div>
        </div>
        <div class="ms-gear" aria-hidden="true">
          <svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="22" fill="${SAGE}" stroke="${GREEN}" stroke-width="3"/><path d="M32 14v10M32 40v10M14 32h10M40 32h10M19 19l7 7M38 38l7 7M45 19l-7 7M26 38l-7 7" stroke="${GREEN}" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="32" r="7" fill="${ORANGE}"/></svg>
          <em>hapus ます · tambah ません</em>
        </div>
        <div class="ms-out">
          <small>BENTUK NEGATIF</small>
          <div class="ms-chips neg">
            <span lang="ja">たべません</span><span lang="ja">のみません</span><span lang="ja">しません</span><span lang="ja">みません</span>
          </div>
        </div>
      </div>
      <div class="ms-ex">
        <div class="mse"><b lang="ja">わたしは よく りょうりを します。</b><i>Saya sering memasak.</i></div>
        <div class="mse neg"><b lang="ja">わたしは あまり りょうりを しません.</b><i>Saya jarang memasak.</i></div>
      </div>
    </div>`,
    'KONJUGASI'
  );
}

/* ══════════ 14 · SUKA ══════════ */
function like(): string {
  return wrap(
    'Kesukaan: すきです vs すきじゃないです.',
    `<div class="scene scene-like">
      <div class="lk-card yes">
        <div class="lk-emo" aria-hidden="true">😋</div>
        <span class="lk-tag">SUKA</span>
        <b lang="ja">すきです</b><i>suki desu</i>
        <div class="lk-ex"><b lang="ja">ラーメンが すきです。</b><i>Ramen ga suki desu. · Saya suka ramen.</i></div>
        <div class="lk-bar"><span style="--w:92%"></span></div>
      </div>
      <div class="lk-card no">
        <div class="lk-emo" aria-hidden="true">🤢</div>
        <span class="lk-tag">TIDAK SUKA</span>
        <b lang="ja">すきじゃないです</b><i>suki janai desu</i>
        <div class="lk-ex"><b lang="ja">やさいが すきじゃないです。</b><i>Yasai ga suki janai desu.</i></div>
        <div class="lk-bar"><span style="--w:22%"></span></div>
      </div>
      <div class="lk-formula">
        <b lang="ja">すき</b><span>＋</span><b class="hi">じゃないです</b><span>＝</span><b>tidak suka</b>
        <em>kata sifat-na · bukan kata kerja</em>
      </div>
    </div>`,
    'POLA'
  );
}

const REGISTRY: Record<string, () => string> = {
  compass, citymap, 'pattern-flow': patternFlow, locate, freq, family,
  chores, floorplan, place, reason, attrs, want, masu, like,
};

export function visualBlockHTML(name: string): string {
  return REGISTRY[name]?.() || '';
}

export function isVisualBlock(b: Block): b is { type: 'visual'; name: string } {
  return b.type === 'visual';
}
