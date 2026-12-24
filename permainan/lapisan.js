/* Kesan kedalaman bagi ilustrasi: gambar rata digerakkan mengikut peta kedalaman ringkas, dengan cahaya pelita dan habuk halus.
   Jika WebGL tiada, gambar biasa kekal kelihatan. */
const lapisan = (bekas, img, [[atas, bawah], bentuk]) => {
  const c = document.createElement('canvas'), gl = c.getContext('webgl'); if (!gl) return null;
  c.className = 'kanvas'; c.setAttribute('aria-hidden', 'true');
  const p = document.createElement('canvas'); p.width = 192; p.height = 108; const g = p.getContext('2d'), kelabu = v => { v = Math.round(v * 255); return `rgb(${v},${v},${v})`; };
  const l = g.createLinearGradient(0, 0, 0, 108); l.addColorStop(.25, kelabu(atas)); l.addColorStop(1, kelabu(bawah)); g.fillStyle = l; g.fillRect(0, 0, 192, 108);
  for (const [x, y, w, h, d] of bentuk) { g.save(); g.translate(x * 1.92, y * 1.08); g.scale(w * 1.92, h * 1.08); const r = g.createRadialGradient(0, 0, 0, 0, 0, 1.25), k = Math.round(d * 255); r.addColorStop(0, `rgba(${k},${k},${k},1)`); r.addColorStop(.55, `rgba(${k},${k},${k},.95)`); r.addColorStop(1, `rgba(${k},${k},${k},0)`); g.fillStyle = r; g.beginPath(); g.arc(0, 0, 1.25, 0, 7); g.fill(); g.restore(); }
  const pr = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, 'attribute vec2 a; varying vec2 u; void main(){ u = a*.5 + .5; u.y = 1. - u.y; gl_Position = vec4(a, 0., 1.); }'], [gl.FRAGMENT_SHADER, `precision highp float; varying vec2 u; uniform sampler2D G, D; uniform vec2 s, pelita; uniform float t, terang;
float dl(vec2 p){ return texture2D(D, clamp(p, .003, .997)).r; }
void main(){ vec2 v = (u - .5)*.955 + .5, q = v; for (int i = 0; i < 4; i++) q = v + s*(dl(q) - .45)*.03; vec3 c = texture2D(G, q).rgb; float d = dl(q);
 vec2 e = vec2(.012, .02), gr = vec2(dl(q + vec2(e.x, 0.)) - dl(q - vec2(e.x, 0.)), dl(q + vec2(0., e.y)) - dl(q - vec2(0., e.y))), ke = (u - pelita)*vec2(1.78, 1.); float j = length(ke);
 c *= 1. + clamp(dot(gr, normalize(ke + 1e-4))*.9, -.22, .35)*exp(-j*j*6.)*(1. - terang*.6);
 for (int i = 0; i < 16; i++) { float f = float(i), z = fract(f*.37 + .1); vec2 m = vec2(fract(f*.618 + t*(.006 + z*.008) + sin(t*.4 + f)*.012), fract(f*.317 - t*(.01 + z*.012))) + s*(z - .3)*.05; vec2 b = (u - m)*vec2(1.78, 1.); c += vec3(1., .82, .5)*smoothstep(.0016 + z*.0026, 0., length(b))*(.35 + .35*sin(t*1.3 + f*2.)); }
 gl_FragColor = vec4(c, 1.); }`]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(x)); return null; } gl.attachShader(pr, x); }
  gl.linkProgram(pr); gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const la = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(la); gl.vertexAttribPointer(la, 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(pr, n), us = U('s'), up = U('pelita'), ut = U('t'), ur = U('terang'); gl.uniform1i(U('G'), 0); gl.uniform1i(U('D'), 1);
  const tek = (i, s) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, s); };
  const data = g.getImageData(0, 0, 192, 108).data, tenang = matchMedia('(prefers-reduced-motion: reduce)').matches; tek(1, p);
  const o = { x: 0, y: 0, sx: 0, sy: 0, terang: 0, hidup: true, dalam: (x, y) => data[(Math.min(107, y * 1.08 | 0) * 192 + Math.min(191, x * 1.92 | 0)) * 4] / 255 };
  const bingkai = t => { if (!o.hidup || !c.isConnected) { gl.getExtension('WEBGL_lose_context')?.loseContext(); return; } t /= 1000;
    const r = c.getBoundingClientRect(), k = Math.min(devicePixelRatio, 2), w = Math.round(r.width * k), h = Math.round(r.height * k); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; gl.viewport(0, 0, w, h); }
    const gx = tenang ? 0 : o.x * .8 + Math.sin(t * .5) * .35, gy = tenang ? 0 : o.y * .8 + Math.cos(t * .37) * .3; o.sx += (gx - o.sx) * .06; o.sy += (gy - o.sy) * .06;
    gl.uniform2f(us, o.sx, o.sy * 1.3); gl.uniform2f(up, o.x / 2 + .5, o.y / 2 + .5); gl.uniform1f(ut, tenang ? 0 : t); gl.uniform1f(ur, o.terang); gl.drawArrays(gl.TRIANGLES, 0, 3); o.gerak?.(o); requestAnimationFrame(bingkai); };
  const mula = () => { if (!o.hidup) return; tek(0, img); img.after(c); requestAnimationFrame(bingkai); }; img.complete && img.naturalWidth ? mula() : img.addEventListener('load', mula, { once: true });
  return o;
};
