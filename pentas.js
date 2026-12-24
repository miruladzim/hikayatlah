/* Pentas sinematik: lukisan sedia ada menjadi babak hidup dengan kedalaman, kabus, riak air dan peralihan pudar yang lembut. */
let PENTAS;
const mulaPentas = () => {
  const akar = document.getElementById('pentas'), c = document.getElementById('kanvas'), z = document.getElementById('zarah'), x2 = z.getContext('2d');
  const TENANG = matchMedia('(prefers-reduced-motion: reduce)').matches, kecil = Math.min(innerWidth, innerHeight) < 700;
  const VS = 'attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }';
  const FS = `precision highp float; uniform sampler2D A, B; uniform vec2 R, m; uniform vec4 fa, fb; uniform float p, t, lampu, marah, hujan;
  float h(vec2 q){ q = fract(q*vec2(123.34, 345.45)); q += dot(q, q + 34.345); return fract(q.x*q.y); }
  float n(vec2 q){ vec2 i = floor(q), f = fract(q); f = f*f*(3. - 2.*f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
  float fbm(vec2 q){ float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a*n(q); q = q*2.03 + 7.1; a *= .5; } return s; }
  vec3 babak(sampler2D s, vec4 f, vec2 q){
    if (f.w < .5) return vec3(0.);
    float as = R.x/R.y, ai = 16./9.; vec2 sz = as > ai ? vec2(1., ai/as) : vec2(as/ai, 1.); sz /= f.z;
    vec2 u = vec2(clamp(f.x, sz.x*.5, 1. - sz.x*.5) - f.y*sz.x, .5 + (as > ai ? -.04 : 0.)) + (q - .5)*sz;
    u += m*(.25 + q.y)*.016;
    float tepi = smoothstep(-.03, .2, u.x)*smoothstep(1.03, .92, u.x);
    u = clamp(u, .002, .998); vec3 k = texture2D(s, u).rgb;
    float air = smoothstep(.02, .16, k.b - k.r + .03)*smoothstep(.36, .56, u.y);
    if (air > .01) { u += vec2(sin(u.y*150. + t*2.1 + n(u*30.)*5.), cos(u.x*70. + t*1.6))*vec2(.0016, .0009)*air; k = texture2D(s, u).rgb; }
    return k*mix(.05, 1., f.y > .01 ? tepi : 1.); }
  void main(){
    vec2 q = gl_FragCoord.xy/R; q.y = 1. - q.y; float as = R.x/R.y; vec3 k = babak(A, fa, q);
    if (p > 0.) k = mix(k, babak(B, fb, q), p*p*(3. - 2.*p));   // pudar lembut
    k = pow(max(k, 0.), vec3(1.16));
    float kabus = fbm(q*vec2(2.2*as, 5.) + vec2(t*.05, t*.012))*smoothstep(.5, 1.05, q.y); k = mix(k, k*.6 + vec3(.13, .15, .17), kabus*.35);
    k *= 1. + lampu*1.1 + hujan*step(.985, n(vec2(t*2.3, 3.)))*.9*n(vec2(t*31., 1.)); k = mix(k, k*vec3(1.05, .3, .22), marah*.6);
     gl_FragColor = vec4(k, 1.); }`;
  let gl = c.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' }), U = {}, kosong;
  const bina = () => {
    const pr = gl.createProgram(); for (const [j, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const o = gl.createShader(j); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); gl.attachShader(pr, o); }
    gl.linkProgram(pr); gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.linkProgram(pr); gl.useProgram(pr); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    for (const s of ['A', 'B', 'R', 'm', 'fa', 'fb', 'p', 't', 'lampu', 'marah', 'hujan']) U[s] = gl.getUniformLocation(pr, s); gl.uniform1i(U.A, 0); gl.uniform1i(U.B, 1); kosong = tekstur(null);
  };
  const tekstur = g => { const o = gl.createTexture(); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, o); if (g) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, g); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array(3)); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); return o; };
  try { if (gl) bina(); } catch (e) { console.error(e); gl = null; }

  /* Gambar disimpan sekejap sahaja supaya memori peranti tidak penuh */
  const gambar = new Map(), muat = src => { if (!gambar.has(src)) { const g = new Image(); g.src = src; gambar.set(src, { g, sedia: g.decode().catch(() => { g.src = src.replace('.webp', '-kecil.webp'); return g.decode(); }).catch(() => { gambar.delete(src); }) }); } const o = gambar.get(src); gambar.delete(src); gambar.set(src, o); for (const [k, v] of gambar) { if (gambar.size <= 7) break; if (v.t && v.t === A.t || v.t && v.t === B?.t) continue; if (v.t) { gl?.deleteTexture(v.t); gambar.delete(k); } else if (v !== o) gambar.delete(k); } return o; };
  let A = { t: null }, B = null, p = 0, mulaP = 0, tempoh = 1600, hujan = 0, sasarHujan = 0, lampu = 0, marah = 0, giliran = 0, kini = null, mula = 0, mx = 0, my = 0, tx = 0, ty = 0, W = 1, H = 1, zoomA = 0, zoomB = 0, kesan = '', akhir = 0, skala = 1;
  const saiz = () => { const d = Math.min(devicePixelRatio || 1, kecil ? 1.5 : 1.35) * skala, w = akar.clientWidth, t = akar.clientHeight; W = w; H = t; c.width = w * d; c.height = t * d; const e = Math.min(devicePixelRatio || 1, 2); z.width = w * e; z.height = t * e; x2.setTransform(e, 0, 0, e, 0, 0); if (gl) gl.viewport(0, 0, c.width, c.height); if (TENANG) lukis(performance.now()); };
  const letak = (o, masa) => [o.b?.fx ?? .5, W > H * 1.15 ? o.b?.dx ?? 0 : 0, (TENANG ? 1.04 : 1.05 + Math.min(.09, masa * .0045)) , o.t ? 1 : 0];
  function lukis(ms) {
    const t = ms / 1000; tx += (mx - tx) * .05; ty += (my - ty) * .05; hujan += (sasarHujan - hujan) * .05; lampu *= .955; marah *= .965;
    if (B) { p = TENANG ? 1 : Math.min(1, (ms - mulaP) / tempoh); if (p >= 1) { A = B; zoomA = zoomB; B = null; p = 0; if (kini && kini !== A.b) mulaTukar(); } }
    if (gl) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, A.t || kosong); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, B?.t || kosong);
      gl.uniform2f(U.R, c.width, c.height); gl.uniform2f(U.m, tx, ty); gl.uniform4f(U.fa, ...letak(A, t - zoomA)); gl.uniform4f(U.fb, ...letak(B || {}, t - zoomB)); for (const [s, v] of [['p', p], ['t', TENANG ? 4 : t % 1000], ['lampu', lampu], ['marah', marah], ['hujan', hujan]]) gl.uniform1f(U[s], v); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  }
  async function mulaTukar() {
    const b = kini, ini = ++giliran, o = muat(b.src); await o.sedia; if (ini !== giliran || b !== kini) return; if (!o.g.naturalWidth) { setTimeout(() => { if (b === kini) mulaTukar(); }, 4000); return; }
    if (!gl) { let g = akar.querySelector('img:not(.ada)'); if (akar.querySelectorAll('#pentas > img').length < 2) { g = document.createElement('img'); g.alt = ''; akar.prepend(g); } g.src = b.src; g.style.objectPosition = `${(b.fx ?? .5) * 100}% 50%`; requestAnimationFrame(() => akar.querySelectorAll('#pentas > img').forEach(i => i.classList.toggle('ada', i === g))); A = { b, t: 1 }; return; }
    if (B) return;   // peralihan semasa disiapkan dahulu, kemudian babak terkini menyusul
    o.t = o.t || tekstur(o.g); o.b = b; B = { t: o.t, b }; mulaP = performance.now(); zoomB = mulaP / 1000; sasarHujan = b.kesan === 'hujan' ? 1 : 0; kesan = b.kesan || ''; if (TENANG) { lukis(mulaP); hujan = sasarHujan; lukis(mulaP); }
  }
  /* Zarah: bara, hujan, kunang-kunang dan percikan apabila jawapan betul */
  let zarah = []; const R = Math.random, tambah = () => {
    if (!kesan) return; const had = kecil ? 34 : 64; if (zarah.length >= (kesan === 'hujan' ? had * 2 : had)) return;
    if (kesan === 'hujan') for (let i = 0; i < 4; i++) zarah.push({ j: 'h', x: R() * W * 1.2, y: -30, u: -3.4, v: 17 + R() * 9, l: 1, s: 13 + R() * 16 });
    else if (kesan === 'kunang') { if (R() < .3) zarah.push({ j: 'k', x: R() * W, y: H * (.25 + R() * .7), u: R() - .5, v: (R() - .5) * .5, l: 1, d: .0035, s: 1.4 + R() * 1.8, f: R() * 6 }); }
    else if (R() < .4) zarah.push({ j: 'b', x: W * (.15 + R() * .9), y: H + 10, u: -.5 + R() * .5, v: -.7 - R() * 1.7, l: 1, d: .0022 + R() * .002, s: .8 + R() * 2, f: R() * 6 });
  };
  const letus = (x, y, banyak = 110) => { if (TENANG) return; for (let i = 0; i < banyak; i++) { const a = R() * 6.283, v = 2 + R() * 11; zarah.push({ j: 'p', x, y, u: Math.cos(a) * v * 1.5, v: Math.sin(a) * v - 3.5, l: 1, d: .009 + R() * .012, s: 1.2 + R() * 2.6, f: R() * 6 }); } lampu = 1; };
  const gerakZarah = () => {
    x2.clearRect(0, 0, W, H); tambah(); x2.globalCompositeOperation = 'lighter'; x2.lineCap = 'round';
    zarah = zarah.filter(o => { o.x += o.u; o.y += o.v; if (o.j === 'h') { x2.strokeStyle = 'rgb(176 200 224 / .24)'; x2.lineWidth = 1; x2.beginPath(); x2.moveTo(o.x, o.y); x2.lineTo(o.x + 3, o.y - o.s); x2.stroke(); return o.y < H + 40; }
      o.f += .06; o.l -= o.d; if (o.l <= 0) return false; if (o.j === 'p') { o.v += .17; o.u *= .975; } else o.x += Math.sin(o.f) * .5;
      const a = o.j === 'k' ? Math.sin(o.l * 3.14) * (.5 + .5 * Math.sin(o.f)) : Math.min(1, o.l * 1.6) * (.65 + .35 * Math.sin(o.f * 3)), w = o.j === 'k' ? '255 226 130' : o.l > .6 ? '255 206 122' : '255 134 48';
      x2.fillStyle = `rgb(${w} / ${a})`; x2.beginPath(); x2.arc(o.x, o.y, o.s, 0, 7); x2.fill(); return o.y > -20; });
    x2.globalCompositeOperation = 'source-over';
  };
  /* Kira-kira 40 bingkai sesaat sudah lancar dan menjimatkan bateri. Peranti perlahan mendapat kanvas yang lebih kecil. */
  let rehat = false, jumlah = 0, kira = 0;
  const gelung = ms => { requestAnimationFrame(gelung); if (rehat || document.hidden || document.documentElement.classList.contains('berbingkai') || ms - akhir < 22) return; const d = ms - akhir; akhir = ms; if (d < 200 && ms > 5000 && !B) { jumlah += d; if (++kira === 60) { if (jumlah / 60 > 46 && skala > .6) { skala *= .75; c.width = c.width * .75; c.height = c.height * .75; gl?.viewport(0, 0, c.width, c.height); } jumlah = kira = 0; } } lukis(ms); gerakZarah(); };
  new ResizeObserver(saiz).observe(akar); saiz();
  if (!TENANG) { requestAnimationFrame(gelung); addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; } }, { passive: true }); addEventListener('scroll', () => { if (kecil) my = Math.sin(scrollY / innerHeight * 1.6); }, { passive: true }); }
  c.addEventListener('webglcontextlost', e => { e.preventDefault(); }); c.addEventListener('webglcontextrestored', () => { try { gambar.forEach(o => { o.t = null; }); bina(); A = { t: null }; B = null; saiz(); if (kini) mulaTukar(); } catch { gl = null; if (kini) mulaTukar(); } });
  return { tukar(b, cepat) { if (!b || kini === b || kini?.src === b.src) return; kini = b; tempoh = cepat ? 900 : 1500; mulaTukar(); }, muat: s => { if (!navigator.connection?.saveData) muat(s); }, letus, marah() { marah = 1; }, set rehat(v) { rehat = v; }, get keadaan() { return { gl: !!gl, babak: A.b?.src, p, skala, zarah: zarah.length, w: c.width }; } };
};
