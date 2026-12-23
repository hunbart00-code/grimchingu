/* 개념에 들지 않는 예전 문제는 새로 뽑지 않음(r.hd). 줄 번호는 학생 기록에 쓰이니 지우거나 옮기지 않고 끝에만 더함.
   r.co 개념 번호, r.w0 원래 풀이(팁에 씀), 풀이 앞에 ⟦핵심 개념⟧ 을 붙임 */
function socBook(B) {
  if (!B.soc) return; const S = B.soc, EZ = {}, base = {}; let c = null, n = 0; for (const k in S) base[k] = S[k].slice();
  for (const l of SOC_EASY.split('\n')) { const [k, q] = l.split('|'); (EZ[k] = EZ[k] || []).push(q); }
  const pure = q => String(q).replace(/^맞으면 O, 틀리면 X<br><b>|<\/b>$/g, ''), tag = (r, c) => { if (r.co) return; const i = r.length - 1; r.co = c.id; r.cn = c.nm; r.hd = 0; r.w0 = String(r[i] == null ? '' : r[i]); r[i] = '⟦' + c.nm + '⟧' + r.w0.replace(/^정답:[^—]*—\s*/, ''); };
  for (const l of SOC_WHY.split('\n')) { const [k, y] = l.split('|'), [u, i] = k.split(':'), r = base[u] && base[u][+i]; if (r) r[r.length - 1] = y; }
  for (const l of SOC_BOOK.split('\n')) {
    if (l[0] === '@') { const [u, h, nm, o, e] = l.slice(1).split('|'); c = { id: u + '.' + (++n), u, nm }; for (const i of o ? o.split(',') : []) if (base[u] && base[u][+i]) tag(base[u][+i], c); for (const i of e ? e.split(',') : []) { const q = EZ[u][+i], r = (base[u] || []).find(r => pure(r[0]) === q); if (r) tag(r, c); } continue; }
    const [q, a, w, y] = l.split('|'); if (!S[c.u]) continue; const r = w ? [q, a, ...w.split(';'), y] : ['맞으면 O, 틀리면 X<br><b>' + q + '</b>', a, a === 'O' ? 'X' : 'O', y]; r.ez = 1; tag(r, c); S[c.u].push(r);
  }
  for (const k in S) for (const r of S[k]) if (!r.co) r.hd = 1;
}
/* 직접 써도 되는 핵심 낱말 더하기 */
const SOC_CORE2 = '지형,산지,하천,해안,섬,염전,다도해,울릉도,날씨,기후,봄,가을,강수량,자연재해,한파,기후변화,수도권,도덕,국민,인권 침해,움집,가야,철,천민,천인,과거제,벽란도,조선,호패,실학,풍속화,민화,김홍도,개항,양복,김구,대한민국,국회의원,판소리,탈놀이,의병'.split(',');
if (typeof module !== 'undefined') module.exports = { SOC_BOOK, socBook, SOC_CORE2 };
