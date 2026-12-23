require('./socgen.js');
const fs = require('fs'), cr = require('crypto'); const M1 = require('./gen_m1');
const strip = f => fs.readFileSync(__dirname + '/' + f, 'utf8').replace(/\nif \(typeof module[^\n]*\n?$/, '\n');
const code = `/* 메이트 수학 1학기 문제(단원 11~16)와 단계별 풀이. 만드는 원본: dotworld/tools/m1 */\nwindow.__MP=(()=>{\n${strip('sol.js')}${strip('en.js')}${strip('soc_easy.js')}${strip('soc_book.js')}const M1=${JSON.stringify(M1)};
const HARD=new Set(),COQ=new Map();
/* 문제 은행에 1학기 문제를 넣고, 풀이를 한 단계씩으로 바꿈 (모르는 문제는 원래 풀이 그대로) */
function enrich(B){if(!B||B.__mp)return B;B.math=Object.assign({},M1,B.math);let n=0;try{socFix(B);socBook(B);if(B.soc){const keep=new Set();for(const k in B.soc)for(const r of B.soc[k])if(!r.hd)keep.add(r[0]);for(const k in B.soc)for(const r of B.soc[k]){if(r.hd&&!keep.has(r[0]))HARD.add(r[0]);if(r.co)COQ.set(r[0],r.co);}}}catch(e){console.warn('사회',e);}
 for(const k in B.math)if(+k<11)for(const r of B.math[k]){const i=r.length-1,w=MP_SOL.sol(r[0],r[1],r[i]);if(w){r.w0=String(r[i]==null?'':r[i]);r[i]=w;n++;}}
 if(B.eng){MP_EN.feed(B);for(const k in B.eng)for(const r of B.eng[k]){if(r.length===5&&/배열한/.test(r[0])&&!/[가-힣]/.test(r[4]))r.push('');const i=r.length-1;let w=null;try{w=MP_EN.why(r);}catch(e){}if(w){r.w0=String(r[i]==null?'':r[i]);r[i]=w;n++;}}}
 B.__mp=n;return B;}
return {enrich,gl:MP_EN.gl,sol:MP_SOL.sol,hard:HARD,coq:COQ,core:new Set([...SOC_CORE,...SOC_CORE2])};})();\n`;
const h = cr.createHash('sha1').update(code).digest('hex').slice(0, 10), D = '/tmp/rp/grimchingu/dotworld/'; for (const f of fs.readdirSync(D)) if (/^qb-/.test(f) && fs.readFileSync(D + f, 'utf8').startsWith('/* 메이트 수학 1학기')) fs.unlinkSync(D + f);
fs.writeFileSync(D + `qb-${h}.js`, code); let p = fs.readFileSync(D + 'packs.js', 'utf8'); const i = p.indexOf('\n/* 2026-12-23 수학 1학기 여섯 단원'); if (i >= 0) p = p.slice(0, i); fs.writeFileSync(D + 'packs.js', p.trimEnd() + '\n' + fs.readFileSync(__dirname + '/front.js', 'utf8').replace(/@HASH@/g, h));
fs.mkdirSync(D + 'tools/m1', { recursive: true }); for (const f of ['lib.js', 'gen_m1.js', 'sol.js', 'en.js', 'front.js', 'build.js', 'soc_easy.js', 'soc_book.js', 'soc_book1.txt', 'soc_book2.txt', 'soc_bookfn.js', 'soc_why.txt', 'socgen.js']) fs.copyFileSync(__dirname + '/' + f, D + 'tools/m1/' + f);
console.log('qb-' + h + '.js', code.length, require('zlib').gzipSync(code).length);
