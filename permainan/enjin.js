/* Enjin 3D kecil (WebGL2, tanpa pustaka luar) yang dikongsi oleh Perahu Dagang dan Bina Negeri. Memerlukan gl dan model.js. */
/* ---------- Pelorek ---------- */
const VS = `#version 300 es
in vec3 p; in vec3 w; uniform mat4 V, B; uniform vec3 T, S; uniform float R, condong, lentur, masa, air; out vec3 k, d; out vec4 sh; out vec2 u;
void main(){ vec3 q = p*S; float cc = cos(condong), ss = sin(condong); q.xy = vec2(q.x*cc - q.y*ss, q.x*ss + q.y*cc); float cs = cos(R), sn = sin(R); q = vec3(q.x*cs + q.z*sn, q.y, -q.x*sn + q.z*cs) + T;
 u = q.xz; float z = min(q.z, 0.); q.x += lentur*z*z; q.y -= .0011*z*z; d = q; k = w; sh = B*vec4(q, 1.); gl_Position = V*vec4(q, 1.); }`;
const FS = `#version 300 es
precision highp float; precision highp sampler2DShadow; in vec3 k, d; in vec4 sh; in vec2 u; out vec4 o;
uniform float air, masa, jarak, px, lorong, nyala, kabut, lut, adaBayang, pelita; uniform vec3 mata, suria, cS, cL, cB, kabus, dalam, cetek; uniform vec4 C; uniform sampler2DShadow bayang;
float teduh(){ if (adaBayang < .5) return 1.; vec3 s = sh.xyz*.5 + .5; if (s.x < .01 || s.x > .99 || s.y < .01 || s.y > .99 || s.z > 1.) return 1.; float a = 0., e = 1./1536.;
 a += texture(bayang, vec3(s.xy + vec2(-e, -e), s.z - .0022)); a += texture(bayang, vec3(s.xy + vec2(e, -e), s.z - .0022)); a += texture(bayang, vec3(s.xy + vec2(-e, e), s.z - .0022)); a += texture(bayang, vec3(s.xy + vec2(e, e), s.z - .0022)); return a*.25; }
float ac(vec2 p){ p = fract(p*vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x*p.y); }
float hingar(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f); return mix(mix(ac(i), ac(i + vec2(1, 0)), f.x), mix(ac(i + vec2(0, 1)), ac(i + vec2(1, 1)), f.x), f.y); }
float ombak(vec2 a){ return hingar(a*vec2(.8, .5) + vec2(0., masa*.35)) + .5*hingar(a*vec2(1.9, 1.3) - vec2(masa*.3, masa*.2)) + .22*hingar(a*4.3 + masa*.5); }
void main(){ vec3 h; float b = teduh(); vec3 v = normalize(mata - d);
 if (air > 1.5) {   // air peta isometrik: k.r ialah jarak ke darat
  vec2 a = d.xz*2.4; float e = .12, h0 = ombak(a); vec3 n = normalize(vec3((h0 - ombak(a + vec2(e, 0.)))*1.5, 1., (h0 - ombak(a + vec2(0., e)))*1.5));
  h = mix(cetek, dalam, smoothstep(.02, .62, k.r + h0*.12)); h *= .82 + .1*smoothstep(.74, .78, h0) + .12*smoothstep(1.04, 1.08, h0); h *= mix(.68, 1., b); h = mix(h, kabus, .1 + .5*pow(1. - max(dot(n, v), 0.), 4.));
  h += cS*smoothstep(.55, .6, pow(max(dot(reflect(-suria, n), v), 0.), 40.))*.25*b;
  float buih = smoothstep(.1, .02, k.r - .035*sin(masa*1.4 + a.x + a.y) - .05*hingar(a*3.)); buih = max(buih, smoothstep(.03, .0, abs(k.r - .2 - .05*sin(masa + a.x*1.3)- .06*hingar(a*2.)))*.4); h = mix(h, vec3(1., .99, .95)*(cL*.55 + cS*.5), buih*.85);
  if (abs(normalize(cross(dFdx(d), dFdy(d))).y) < .5) h = mix(dalam*.62, dalam*.95, step(-.3, d.y))*(cL + cS*.4);
 } else if (air > .5) {
  vec2 a = vec2(u.x, mod(u.y - jarak, 800.)); float e = .14, h0 = ombak(a), jauh = clamp(-u.y/60., 0., 1.);
  vec3 n = normalize(vec3((h0 - ombak(a + vec2(e, 0.)))*mix(1.7, .5, jauh), 1., (h0 - ombak(a + vec2(0., e)))*mix(1.7, .5, jauh)));
  float sisi = sign(u.x), tepi = 5.62 + sin((u.y - jarak)*.3925 + sisi)*.4 - abs(u.x);
  h = mix(cetek, dalam, smoothstep(.2, 3.2, tepi + h0*.5)); h *= .84 + .13*smoothstep(.74, .78, h0) + .13*smoothstep(1.02, 1.06, h0); h *= mix(.66, 1., b);
  h = mix(h, kabus, clamp(.06 + .75*pow(1. - max(dot(n, v), 0.), 3.), 0., .8));
  vec3 r = reflect(-v, n); h += cS*pow(max(dot(r, normalize(vec3(-.3, .3, -1.))), 0.), 70.)*.12*b; h += cS*smoothstep(.3, .36, pow(max(dot(r, normalize(vec3(-.3, .3, -1.))), 0.), 60.))*.34*b; h += cS*step(.93, hingar(a*vec2(5., 9.) + masa*.7))*step(1.02, h0)*.22;
  float buih = smoothstep(.34, .0, tepi - .16*sin(masa*1.3 + a.y*.8) - .3*hingar(a*3.) + .05); buih = max(buih, smoothstep(.06, .0, abs(tepi - .85 - .2*sin(masa*.9 + a.y*.5) - .25*hingar(a*2.))) * .45);
  float L = u.y + 3.1; if (L > 0.) { float w = .35 + L*.2, x = abs(u.x - px); buih = max(buih, smoothstep(.3, .0, abs(x - w))*exp(-L*.2)*(.35 + .8*hingar(a*vec2(3.5, 2.5) + masa))); buih = max(buih, smoothstep(.8, .1, x)*smoothstep(4.6, 6., L)*exp(-(L - 5.)*.25)*step(.42, hingar(a*vec2(4., 2.) + masa*.8))*.7); }
  float jl = smoothstep(1.15, .95, abs(u.x - lorong))*smoothstep(-3.5, -6., u.y)*smoothstep(-34., -14., u.y); h += jl*.075*(.6 + .4*step(.5, fract((u.y + masa*5.)*.22)));
  h = mix(h, vec3(1., .99, .95)*(cL*.55 + cS*.5), buih*.82);
 } else {
  vec3 n = normalize(cross(dFdx(d), dFdy(d))); float l = max(dot(n, suria), 0.)*b; l = .5*smoothstep(.1, .15, l) + .5*smoothstep(.5, .55, l); vec3 w = mix(k, C.rgb, C.a);   // cel: teduh, separuh terang, terang
  h = w*(mix(cB, cL, smoothstep(-.2, .5, n.y)) + cS*l); h = h*(1. + h*.12)/(1. + h*.42); h = max(mix(vec3(dot(h, vec3(.3, .59, .11))), h, 1.22), 0.); h = mix(h, w*1.15, nyala);
 }
 vec3 pl = d - vec3(px, 1.6, -2.); h += (air > .5 ? vec3(.5, .34, .14) : k*vec3(.75, .48, .22))*pelita*exp(-dot(pl, pl)*.035)*(1. - nyala);
 float f = (1. - exp(-pow(max(-d.z, 0.)/70., 2.2)))*kabut; o = vec4(mix(h, kabus, f), lut); }`;
const FB = `#version 300 es
precision mediump float; void main(){}`;
const atur = fs => { const pr = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); gl.attachShader(pr, x); }
  gl.bindAttribLocation(pr, 0, 'p'); gl.bindAttribLocation(pr, 1, 'w'); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) console.error(gl.getProgramInfoLog(pr)); const U = {}; for (let i = gl.getProgramParameter(pr, gl.ACTIVE_UNIFORMS) - 1; i >= 0; i--) { const n = gl.getActiveUniform(pr, i).name; U[n] = gl.getUniformLocation(pr, n); } return { pr, U }; };
const utama = atur(FS), bayang = atur(FB); let P = utama;
gl.enable(gl.DEPTH_TEST); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
const texB = gl.createTexture(), fbo = gl.createFramebuffer(), SAIZ = 1536;
gl.bindTexture(gl.TEXTURE_2D, texB); gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, SAIZ, SAIZ, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, texB, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
/* ---------- Matriks ---------- */
const kali = (a, b) => { const r = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) r[i * 4 + j] += b[i * 4 + k] * a[k * 4 + j]; return r; };
const unit = v => { const l = Math.hypot(...v); return v.map(x => x / l); }, silang = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], titik = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const pandang = (e, t, atas = [0, 1, 0]) => { const z = unit(e.map((v, i) => v - t[i])), x = unit(silang(atas, z)), y = silang(z, x); return [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -titik(x, e), -titik(y, e), -titik(z, e), 1]; };
const perspektif = (sudut, a, n, j) => { const f = 1 / Math.tan(sudut * Math.PI / 360); return [f / a, 0, 0, 0, 0, f, 0, 0, 0, 0, (j + n) / (n - j), -1, 0, 0, 2 * j * n / (n - j), 0]; };
const selari = (r, n, j) => [1 / r, 0, 0, 0, 0, 1 / r, 0, 0, 0, 0, -2 / (j - n), 0, 0, 0, -(j + n) / (j - n), 1];
const s1 = (n, v) => P.U[n] && gl.uniform1f(P.U[n], v), s3 = (n, v) => P.U[n] && gl.uniform3f(P.U[n], ...v), m4 = (n, v) => P.U[n] && gl.uniformMatrix4fv(P.U[n], false, v);
const lukis = (m, x, y, z, r = 0, s = 1, o = 0) => { gl.uniform3f(P.U.T, x, y, z); typeof s === 'number' ? gl.uniform3f(P.U.S, s, s, s) : gl.uniform3f(P.U.S, ...s); gl.uniform1f(P.U.R, r); gl.uniform1f(P.U.condong, o); gl.bindVertexArray(m.vao); gl.drawArrays(gl.TRIANGLES, 0, m.n); };
const warna = (h, a = 1) => P.U.C && gl.uniform4f(P.U.C, ...(h === undefined ? [0, 0, 0, 0] : [...rgb(h), a]));
/* ---------- Suasana: setiap tempat pada waktu yang berbeza ---------- */
const WAKTU = {
  pagi: { langit: 'radial-gradient(circle at 34% 24%, #fffbe6 0 3.4%, rgb(255 246 205 / .6) 3.8%, transparent 26%), linear-gradient(#6fb0dc, #bfe0e6 17%, #f7e3bd 31%)', kabus: 0xf5e2bd, suria: [-.55, .62, -.4], cS: [.88, .74, .5], cL: [.62, .68, .74], cB: [.36, .34, .34], dalam: 0x1f7f8c, cetek: 0x6cc4b4, awan: 0xffffff, malam: 0 },
  tengah: { langit: 'radial-gradient(circle at 36% 8%, #fff 0 3%, rgb(255 255 255 / .5) 3.5%, transparent 20%), linear-gradient(#3d93d4, #8fcbe8 18%, #dff1ea 31%)', kabus: 0xdcefe8, suria: [-.4, .85, -.15], cS: [.82, .78, .64], cL: [.62, .72, .8], cB: [.4, .4, .38], dalam: 0x14799a, cetek: 0x63cfc0, awan: 0xffffff, malam: 0 },
  senja: { langit: 'radial-gradient(circle at 34% 21%, #fff3cf 0 3.8%, rgb(255 220 150 / .65) 4.2%, transparent 26%), linear-gradient(#5f6fa8, #d98a92 15%, #fbc083 30%)', kabus: 0xf9bf84, suria: [-.62, .48, -.42], cS: [1.02, .66, .36], cL: [.56, .52, .66], cB: [.38, .3, .34], dalam: 0x2a6a80, cetek: 0x7fb5a0, awan: 0xffc9b0, malam: .25 },
  malam: { langit: 'radial-gradient(circle at 34% 15%, #fdf8e2 0 3%, rgb(210 224 255 / .35) 3.4%, transparent 17%), radial-gradient(1.6px 1.6px at 12% 9%, #fff, transparent), radial-gradient(1.6px 1.6px at 56% 6%, #fff, transparent), radial-gradient(2px 2px at 71% 13%, #fff, transparent), radial-gradient(1.6px 1.6px at 86% 7%, #fff, transparent), radial-gradient(1.6px 1.6px at 24% 17%, #fff, transparent), radial-gradient(2px 2px at 93% 19%, #fff, transparent), linear-gradient(#0f1a3f, #2e4576 19%, #6a80a8 31%)', kabus: 0x62789f, suria: [-.45, .7, -.4], cS: [.42, .5, .72], cL: [.42, .48, .7], cB: [.24, .26, .4], dalam: 0x14395f, cetek: 0x3a7a90, awan: 0x8794bd, malam: 1 } };
let A = WAKTU.pagi, B;
const cahaya = () => { s3('suria', unit(A.suria)); for (const n of ['cS', 'cL', 'cB']) s3(n, A[n]); for (const n of ['kabus', 'dalam', 'cetek']) s3(n, rgb(A[n])); s1('kabut', 1); s1('lut', 1); s1('nyala', 0); s1('pelita', A.malam); s1('air', 0); warna(); };
/* ---------- Garis dakwat: babak dilukis ke tekstur, kemudian tepi dikesan daripada kedalaman ---------- */
const DAKWAT = (() => {
  let w = 0, h = 0, halus = 4, ms, warnaR, dalamR, fb, warnaT, dalamT, hidup = true;
  const pr = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, `#version 300 es
void main(){ gl_Position = vec4(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1., 0., 1.); }`], [gl.FRAGMENT_SHADER, `#version 300 es
precision highp float; uniform highp sampler2D W, D; uniform vec4 L; uniform vec2 px; uniform vec3 dakwat; out vec4 o;
float z(float d){ return L.x < .5 ? L.y*L.z/(L.z - d*(L.z - L.y)) : L.y + d*(L.z - L.y); }
void main(){ vec2 u = gl_FragCoord.xy*px, q = px*L.w; vec4 c = texture(W, u); float a = texture(D, u).r, l = texture(D, u - vec2(q.x, 0.)).r, r = texture(D, u + vec2(q.x, 0.)).r, t = texture(D, u + vec2(0., q.y)).r, b = texture(D, u - vec2(0., q.y)).r;
 float m = min(a, min(min(l, r), min(t, b))), Z = z(m), g; if (L.x < .5) g = max(abs(l + r - 2.*a), abs(t + b - 2.*a))*Z*Z*(L.z - L.y)/(L.y*L.z)/(.035 + Z*.022); else g = max(abs(l + r - 2.*a), abs(t + b - 2.*a))*(L.z - L.y)/.3;
 float e = smoothstep(.55, 1.15, g)*(L.x < .5 ? smoothstep(66., 16., Z) : 1.)*.86; o = vec4(mix(c.rgb, mix(dakwat, c.rgb*.28, .45), e), max(c.a, e)); }`]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); gl.attachShader(pr, x); } gl.linkProgram(pr);
  const U = Object.fromEntries(['W', 'D', 'L', 'px', 'dakwat'].map(n => [n, gl.getUniformLocation(pr, n)])), vao = gl.createVertexArray();
  const bina = () => {
    for (const x of [warnaT, dalamT]) if (x) gl.deleteTexture(x); for (const x of [warnaR, dalamR]) if (x) gl.deleteRenderbuffer(x); for (const x of [ms, fb]) if (x) gl.deleteFramebuffer(x); gl.activeTexture(gl.TEXTURE1);
    const tek = (f, k, j) => { const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, f, w, h, 0, k, j, null); for (const p of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, p, gl.NEAREST); for (const p of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, p, gl.CLAMP_TO_EDGE); return x; };
    warnaT = tek(gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE); dalamT = tek(gl.DEPTH_COMPONENT24, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT); gl.activeTexture(gl.TEXTURE0);
    fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, warnaT, 0); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, dalamT, 0); if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) { hidup = false; return; }
    ms = null; if (!halus) return; const rb = f => { const x = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, x); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, Math.min(halus, gl.getParameter(gl.MAX_SAMPLES)), f, w, h); return x; };
    warnaR = rb(gl.RGBA8); dalamR = rb(gl.DEPTH_COMPONENT24); ms = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, ms); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, warnaR); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, dalamR);
    while (gl.getError()); salin(); if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE || gl.getError()) { halus = 0; bina(); }   // peranti yang tidak menyokong salinan kedalaman berbilang sampel
  };
  const salin = () => { gl.bindFramebuffer(gl.READ_FRAMEBUFFER, ms); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, fb); gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT, gl.NEAREST); };
  return { get hidup() { return hidup; }, set hidup(v) { hidup = v; }, get halus() { return halus; },
    mula() { if (hidup && (w !== c.width || h !== c.height)) { w = c.width; h = c.height; bina(); } gl.bindFramebuffer(gl.FRAMEBUFFER, hidup ? ms || fb : null); gl.viewport(0, 0, c.width, c.height); },
    siap(orto, n, j, tebal) { if (!hidup) return; if (ms) salin(); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.useProgram(pr); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, warnaT); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, dalamT); gl.activeTexture(gl.TEXTURE0); gl.uniform1i(U.W, 1); gl.uniform1i(U.D, 2); gl.uniform4f(U.L, orto, n, j, Math.max(1, tebal * w / Math.max(1, c.clientWidth))); gl.uniform2f(U.px, 1 / w, 1 / h); gl.uniform3f(U.dakwat, .13, .06, .08);
      gl.disable(gl.DEPTH_TEST); gl.bindVertexArray(vao); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.DEPTH_TEST); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, null); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, null); gl.activeTexture(gl.TEXTURE0); } };
})();
