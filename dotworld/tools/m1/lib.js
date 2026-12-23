/* 메이트 수학 1학기 문제 만들기 — 공통 */
let seed = 20261223; const rnd = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const R = (a, b) => a + Math.floor(rnd() * (b - a + 1)), P = a => a[Math.floor(rnd() * a.length)], SH = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a), lcm = (a, b) => a / gcd(a, b) * b;
const divs = n => { const o = []; for (let i = 1; i <= n; i++) if (n % i === 0) o.push(i); return o; };
const bat = w => { w = String(w).replace(/<[^>]+>/g, '').trim(); const c = w.charCodeAt(w.length - 1); if (c >= 0xAC00 && c <= 0xD7A3) return (c - 0xAC00) % 28 > 0; return /[013678]$/.test(w); };
const J = (w, a, b) => w + (bat(w) ? a : b), RO = n => n + (/[036]$/.test(String(n)) ? '으로' : '로');
const bn = n => bat(n);   // 분수는 분자로 읽음
const FR = (n, d) => `<span class="frac"><span>${n}</span><span>${d}</span></span>`;
const FX = (n, d) => { const g = gcd(n, d); n /= g; d /= g; if (d === 1) return String(n); const w = Math.floor(n / d), r = n % d; return w ? `${w}${FR(r, d)}` : FR(n, d); };   // 간단하게
const FM = (n, d) => { const w = Math.floor(n / d), r = n % d; return !r ? String(w) : w ? `${w}${FR(r, d)}` : FR(n, d); };   // 약분하지 않은 대분수
const JF = (n, d, a, b) => FR(n, d) + (bn(n) ? a : b);
const H = t => `<i class="qh">${t}</i>`;
const W = S => S.map(([w, f]) => `${w}\t${f}`).join('\n');
const comma = n => n >= 10000 ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',') : String(n);
/* 오답 세 개 고르기: 후보에서 정답·겹침 빼고, 모자라면 가까운 수로 채움 */
const wr = (a, c, u = '', near = 1) => { const o = []; for (const x of c) if (Number.isFinite(x) && x > 0 && Number.isInteger(x) && x !== a && !o.includes(x)) o.push(x); for (let k = 1; o.length < 3 && k < 60; k++) for (const x of [a + k * near, a - k * near]) if (x > 0 && !o.includes(x) && o.length < 3) o.push(x); return o.slice(0, 3).map(x => comma(x) + u); };
const row = (q, a, w, s, hint) => { w = w.map(String); a = String(a); if (new Set([a, ...w]).size !== 4) return null; return [q + (hint ? H(hint) : ''), a, ...w, W(s)]; };
/* 식 계산: 한 번에 한 군데씩, 왜 거기부터인지와 함께 */
const tok = s => s.replace(/\s+/g, '').match(/\d+|[-+×÷()]/g).map(x => /\d/.test(x) ? +x : x), OPN = { '+': '덧셈', '-': '뺄셈', '×': '곱셈', '÷': '나눗셈' };
const show = T => T.join(' ').replace(/\( /g, '(').replace(/ \)/g, ')');
function calc(ex) {
  let T = tok(ex); const S = [];
  for (let g = 0; g < 12 && T.length > 1; g++) {
    let a = 0, b = T.length, inp = false; const c = T.indexOf(')'); if (c >= 0) { a = T.lastIndexOf('(', c) + 1; b = c; inp = true; }
    const seg = []; for (let i = a; i < b; i++) if (typeof T[i] === 'string') seg.push(i); const hi = seg.find(i => '×÷'.includes(T[i])), k = hi != null ? hi : seg[0];
    const x = T[k - 1], y = T[k + 1], o = T[k], v = o === '+' ? x + y : o === '-' ? x - y : o === '×' ? x * y : x / y; if (!Number.isInteger(v) || v < 0 || (v === 0)) return null;
    const lo = seg.some(i => '+-'.includes(T[i])), more = seg.length > 1; let w;
    if (inp) w = more && hi != null && lo ? `( ) 안에서 ${OPN[o]}부터 해요` : '( ) 안을 가장 먼저 계산해요';
    else if (!more) w = S.length ? `남은 ${OPN[o]}을 해요` : `${OPN[o]}을 해요`;
    else if (hi != null && lo) { const other = [...new Set(seg.map(i => T[i]).filter(z => '+-'.includes(z)).map(z => OPN[z]))].join(', '); w = S.length && S[S.length - 1][2] === 'm' ? `이어서 ${OPN[o]}을 해요` : `${other}보다 ${OPN[o]}을 먼저 해요`; }
    else w = '앞에서부터 차례로 계산해요';
    S.push([w, `${x} ${o} ${y} = ${v}`, hi != null ? 'm' : 'a']); T.splice(k - 1, 3, v); if (inp && T.length > k - 1 && T[k - 2] === '(' && T[k] === ')') { T.splice(k, 1); T.splice(k - 2, 1); }
  }
  return { v: T[0], S: S.map(x => [x[0], x[1]]) };
}
const ltr = ex => { const T = tok(ex.replace(/[()]/g, '')); let v = T[0]; for (let i = 1; i < T.length; i += 2) { const y = T[i + 1]; v = T[i] === '+' ? v + y : T[i] === '-' ? v - y : T[i] === '×' ? v * y : v / y; } return v; };   // 앞에서부터만 계산한 오답
const nopar = ex => { const r = calc(ex.replace(/[()]/g, '')); return r ? r.v : NaN; };
/* 그림 */
const SV = (w, h, b) => `<svg class="mf" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${b}</svg>`, TX = (x, y, t, a = 'middle') => `<text x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" text-anchor="${a}">${t}</text>`, PG = pts => `<polygon points="${pts.map(p => p.map(v => +v.toFixed(1)).join(',')).join(' ')}" class="sh"/>`, DL = (x1, y1, x2, y2) => `<line x1="${+x1.toFixed(1)}" y1="${+y1.toFixed(1)}" x2="${+x2.toFixed(1)}" y2="${+y2.toFixed(1)}" class="h"/>`;
const fit = (w, h, W0 = 150, H0 = 84) => Math.min(W0 / w, H0 / h);
const F = {
  rect(a, b) { const s = fit(a, b), w = a * s, h = b * s, x = 14, y = 8; return SV(Math.ceil(w + 78), Math.ceil(h + 34), PG([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]) + TX(x + w / 2, y + h + 18, a + ' cm') + TX(x + w + 8, y + h / 2 + 5, b + ' cm', 'start')); },
  para(a, h0) { const s = fit(a * 1.25, h0), w = Math.max(a * s, 84), h = h0 * s, k = w * .25, x = 14, y = 8; return SV(Math.ceil(w + k + 40), Math.ceil(h + 34), PG([[x + k, y], [x + k + w, y], [x + w, y + h], [x, y + h]]) + DL(x + k, y, x + k, y + h) + TX(x + w / 2, y + h + 18, a + ' cm') + TX(x + k + 6, y + h / 2 + 5, h0 + ' cm', 'start')); },
  tri(a, h0) { const s = fit(a, h0), w = Math.max(a * s, 112), h = h0 * s, x = 14, y = 8, t = x + w * .36; return SV(Math.ceil(w + 40), Math.ceil(h + 34), PG([[t, y], [x + w, y + h], [x, y + h]]) + DL(t, y, t, y + h) + TX(x + w / 2, y + h + 18, a + ' cm') + TX(t + 5, y + h * .74 + 5, h0 + ' cm', 'start')); },
  trap(a, b, h0) { const m = Math.max(a, b), s = fit(m, h0, 150, 78), z = Math.max(1, 116 / (m * s)), A = a * s * z, B = b * s * z, w = m * s * z, h = h0 * s, x = 14, y = 24, o1 = x + (w - A) * .4, o2 = x + (w - B) * .4, hx = Math.max(o1, o2) + 4; return SV(Math.ceil(w + 40), Math.ceil(h + 50), PG([[o1, y], [o1 + A, y], [o2 + B, y + h], [o2, y + h]]) + DL(hx, y, hx, y + h) + TX(o1 + A / 2, y - 7, a + ' cm') + TX(o2 + B / 2, y + h + 18, b + ' cm') + TX(hx + 5, y + h / 2 + 5, h0 + ' cm', 'start')); },
  rhom(p, q) { const s = fit(p, q, 150, 100), w = p * s, h = q * s, cx = 14 + w / 2, cy = 8 + h / 2; return SV(Math.ceil(w + 78), Math.ceil(h + 34), PG([[cx - w / 2, cy], [cx, cy - h / 2], [cx + w / 2, cy], [cx, cy + h / 2]]) + DL(cx - w / 2, cy, cx + w / 2, cy) + DL(cx, cy - h / 2, cx, cy + h / 2) + TX(cx, 8 + h + 18, '가로 ' + p + ' cm') + TX(cx + w / 2 + 6, cy + 5, '세로 ' + q + ' cm', 'start')); }
};
F.rhom = (p, q) => { const s = fit(p, q, 140, 100), w = p * s, h = q * s, cx = 14 + w / 2, cy = 8 + h / 2; return SV(Math.ceil(Math.max(w + 28, 150)), Math.ceil(h + 40), PG([[cx - w / 2, cy], [cx, cy - h / 2], [cx + w / 2, cy], [cx, cy + h / 2]]) + DL(cx - w / 2, cy, cx + w / 2, cy) + DL(cx, cy - h / 2, cx, cy + h / 2) + TX(14, 8 + h + 24, `대각선 ${p} cm, ${q} cm`, 'start')); };
module.exports = { R, P, SH, gcd, lcm, divs, bat, J, RO, FR, FX, FM, JF, H, W, comma, wr, row, calc, ltr, nopar, tok, show, F, rnd };
