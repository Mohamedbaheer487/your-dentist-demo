(() => {
const AR = S.AR, X = (e, a) => AR ? a : e, L = S.L;
const mk = h => { const s = document.createElement('section'); s.id = 'fx'; s.innerHTML = `<div class="wrap">${h}</div>`; document.getElementById('book').before(s); return s; };
const chips = (el, opts, cur) => el.innerHTML = opts.map(o => `<button type="button" data-v="${o[0]}" class="${o[0] === cur ? 'on' : ''}">${o[1]}</button>`).join('');
const st = { t: null, p: 'pain' };
const teeth = [];
[[1, -1, -1], [2, 1, -1], [3, 1, 1], [4, -1, 1]].forEach(([Q, sx, sy]) => { for (let i = 1; i <= 8; i++) { const a = (i - .5) / 8 * (Math.PI / 2 * .95); teeth.push({ id: '' + Q + i, x: 200 + sx * Math.sin(a) * 150, y: sy < 0 ? 180 - 130 * Math.cos(a) : 220 + 130 * Math.cos(a), r: i > 5 ? 16 : i > 3 ? 13 : 11 }); } });
const s = mk(`<div class="fxw"><div><span class="kick">${X('Smile map', 'خريطة الابتسامة')}</span><h2>${X('Tap the tooth <em>that bothers you.</em>', 'اضغط على السنة <em>اللي تعباك.</em>')}</h2><p class="sub">${X('Then tell us what you feel. We add it to your booking so the doctor is ready.', 'وقولنا بتحس بإيه. بنضيفه للحجز علشان الدكتور يكون جاهز.')}</p>
<div class="fq"><b>${X('What is wrong?', 'المشكلة إيه؟')}</b><div class="chips" id="ydp"></div></div><div class="res" id="ydres"></div>
<p class="fine">${X('A guide only. The doctor confirms the diagnosis.', 'دليل فقط. الطبيب يؤكد التشخيص.')}</p></div>
<div class="stage"><svg viewBox="30 20 340 360" width="380" id="ydsvg" role="img" aria-label="Teeth map"><text x="200" y="190" text-anchor="middle" font-size="13" fill="currentColor" opacity=".45">${X('UPPER', 'فوق')}</text><text x="200" y="222" text-anchor="middle" font-size="13" fill="currentColor" opacity=".45">${X('LOWER', 'تحت')}</text><text x="45" y="205" font-size="11" fill="currentColor" opacity=".45">${X('R', 'يمين')}</text><text x="355" y="205" text-anchor="end" font-size="11" fill="currentColor" opacity=".45">${X('L', 'شمال')}</text></svg></div></div>`);
const svg = document.getElementById('ydsvg');
teeth.forEach(t => svg.insertAdjacentHTML('beforeend', `<g class="hot" data-t="${t.id}"><ellipse cx="${t.x.toFixed(1)}" cy="${t.y.toFixed(1)}" rx="${t.r}" ry="${(t.r * 1.15).toFixed(1)}" fill="#fff" stroke="var(--acc)" stroke-opacity=".35" stroke-width="2.5"/><text x="${t.x.toFixed(1)}" y="${(t.y + 4).toFixed(1)}" text-anchor="middle" font-size="9" fill="var(--muted)" pointer-events="none">${t.id}</text></g>`));
const P = [['pain', X('Pain', 'ألم'), 'fill'], ['broken', X('Broken / chipped', 'مكسورة'), 'cosm'], ['missing', X('Missing', 'ناقصة'), 'implant'], ['look', X('Colour / shape', 'اللون / الشكل'), 'cosm'], ['check', X('Just a check', 'كشف بس'), 'check']];
const side = id => `${+id[0] < 3 ? X('Upper', 'فوق') : X('Lower', 'تحت')} ${id[0] === '1' || id[0] === '4' ? X('right', 'يمين') : X('left', 'شمال')}${X(', ', '، ')}${X('tooth', 'سنة')} ${id[1]}`;
function draw() {
  chips(ydp, P.map(p => [p[0], p[1]]), st.p);
  svg.querySelectorAll('g[data-t]').forEach(g => g.querySelector('ellipse').setAttribute('fill', g.dataset.t === st.t ? 'var(--acc)' : '#fff'));
  if (!st.t) { ydres.innerHTML = `<p>${X('Tap a tooth on the map.', 'اضغط على سنة في الخريطة.')}</p>`; return; }
  const p = P.find(x => x[0] === st.p); let tr = p[2]; if (st.p === 'pain' && st.t[1] === '8') tr = 'wisdom';
  const note = `${X('Smile map', 'خريطة الابتسامة')}: ${side(st.t)} (${st.t}) · ${p[1]}`;
  ydres.innerHTML = `<h3>${side(st.t)}</h3><p>${X('Likely visit:', 'الزيارة المتوقعة:')} <b>${L(S.item(tr))}</b>${tr === 'wisdom' ? X(' (tooth 8 is the wisdom tooth)', ' (السنة 8 هي ضرس العقل)') : ''}</p><button class="btn bp" id="ydgo">${X('Book with this note', 'احجز بالملاحظة دي')}</button>`;
  ydgo.onclick = () => window.BOOK.pick([tr], note, st.p === 'pain' ? 'pain' : 'first');
}
svg.onclick = e => { const g = e.target.closest('g[data-t]'); if (g) { st.t = g.dataset.t; draw(); } };
ydp.onclick = e => { const b = e.target.closest('button'); if (b) { st.p = b.dataset.v; draw(); } }; draw();
})();
