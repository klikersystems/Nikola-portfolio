import type { Recept } from './recepti'

// Oživljava gravure. Jedan WebGL kontekst crta sve slike redom, a rezultat se prepisuje na
// platno iznad svake slike. Crta se samo ono što se vidi, najviše 30 puta u sekundi.
// Ako WebGL ne postoji ili je spor, ostaje mirna slika.

const TEMENA = `#version 300 es
in vec2 p; uniform vec4 okvir; out vec2 u;
void main() { u = mix(okvir.xy, okvir.zw, vec2(p.x, 1. - p.y)); gl_Position = vec4(p * 2. - 1., 0., 1.); }`

const boje = (kod: string) => `#version 300 es
precision highp float;
in vec2 u; out vec4 boja;
uniform sampler2D slika; uniform float t; uniform float A;
vec3 S(vec2 m) { return texture(slika, m).rgb; }
vec2 P(vec2 m) { return vec2(m.x, m.y / A); }
float krug(float d, float od, float ka) { return 1. - smoothstep(od, ka, d); }
float sum(vec2 m) { return fract(sin(dot(m, vec2(127.1, 311.7))) * 43758.5453); }
float magla(vec2 m) {
  vec2 c = floor(m), f = smoothstep(0., 1., fract(m));
  return mix(mix(sum(c), sum(c + vec2(1., 0.)), f.x), mix(sum(c + vec2(0., 1.)), sum(c + 1.), f.x), f.y);
}
vec4 slikaj(vec2 u) {${kod}}
void main() { vec4 b = slikaj(u); float m = clamp(b.a, 0., 1.); boja = vec4(clamp(b.rgb, 0., 1.) * m, m); }`

type Program = { id: WebGLProgram; okvir: WebGLUniformLocation | null; t: WebGLUniformLocation | null; A: WebGLUniformLocation | null }
type Slika = {
  platno: HTMLCanvasElement
  img: HTMLImageElement
  recept: Recept
  vidi: boolean
  /** Adresa slike koja je trenutno u teksturi. */
  adresa: string
  tekstura: WebGLTexture | null
  program: Program | null
}

const RAZMAK = 1000 / 31

let gl: WebGL2RenderingContext | null | undefined
let radno: HTMLCanvasElement
const programi = new Map<Recept, Program | null>()
const slike = new Set<Slika>()
let posmatrac: IntersectionObserver | null = null
let kadar = 0
let poslednji = 0

function pripremi() {
  if (gl !== undefined) return gl
  radno = document.createElement('canvas')
  gl = radno.getContext('webgl2', { alpha: true, antialias: false, depth: false, failIfMajorPerformanceCaveat: true })
  if (!gl) return gl
  radno.addEventListener('webglcontextlost', () => {
    // Pregledač je oduzeo kontekst: vraćaju se mirne slike.
    slike.forEach((s) => (s.platno.style.opacity = '0'))
    gl = null
  })
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  return gl
}

function napraviProgram(g: WebGL2RenderingContext, recept: Recept): Program | null {
  const gotov = programi.get(recept)
  if (gotov !== undefined) return gotov
  const id = g.createProgram()
  for (const [vrsta, kod] of [
    [g.VERTEX_SHADER, TEMENA],
    [g.FRAGMENT_SHADER, boje(recept.kod)],
  ] as const) {
    const s = g.createShader(vrsta)!
    g.shaderSource(s, kod)
    g.compileShader(s)
    g.attachShader(id, s)
    if (process.env.NODE_ENV === 'development' && !g.getShaderParameter(s, g.COMPILE_STATUS)) {
      console.error('[gravura]', g.getShaderInfoLog(s))
    }
  }
  g.bindAttribLocation(id, 0, 'p')
  g.linkProgram(id)
  const program = g.getProgramParameter(id, g.LINK_STATUS)
    ? { id, okvir: g.getUniformLocation(id, 'okvir'), t: g.getUniformLocation(id, 't'), A: g.getUniformLocation(id, 'A') }
    : null
  programi.set(recept, program)
  return program
}

function ucitajTeksturu(g: WebGL2RenderingContext, s: Slika) {
  s.adresa = s.img.currentSrc
  s.tekstura ??= g.createTexture()
  g.bindTexture(g.TEXTURE_2D, s.tekstura)
  g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, s.img)
  g.generateMipmap(g.TEXTURE_2D)
  g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR)
  g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE)
  g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE)
}

function nacrtaj(g: WebGL2RenderingContext, s: Slika, t: number) {
  if (!s.img.complete || !s.img.naturalWidth || !s.platno.clientWidth) return
  s.program ??= napraviProgram(g, s.recept)
  if (!s.program) return
  if (s.adresa !== s.img.currentSrc) ucitajTeksturu(g, s)

  const gustina = Math.min(2, window.devicePixelRatio || 1)
  const w = Math.round(s.platno.clientWidth * gustina)
  const h = Math.round(s.platno.clientHeight * gustina)
  if (s.platno.width !== w || s.platno.height !== h) {
    s.platno.width = w
    s.platno.height = h
  }
  // Radno platno samo raste, jer je promena veličine skupa.
  if (radno.width < w) radno.width = w
  if (radno.height < h) radno.height = h

  g.viewport(0, radno.height - h, w, h)
  g.clear(g.COLOR_BUFFER_BIT)
  g.useProgram(s.program.id)
  g.bindTexture(g.TEXTURE_2D, s.tekstura)
  g.uniform4f(s.program.okvir, ...s.recept.okvir)
  g.uniform1f(s.program.t, t)
  g.uniform1f(s.program.A, s.img.naturalWidth / s.img.naturalHeight)
  g.drawArrays(g.TRIANGLE_STRIP, 0, 4)

  const c = s.platno.getContext('2d')
  if (!c) return
  c.clearRect(0, 0, w, h)
  c.drawImage(radno, 0, 0, w, h, 0, 0, w, h)
  s.platno.style.opacity = '1'
}

function crtaj(sada: number) {
  kadar = 0
  if (!gl) return
  if (sada - poslednji >= RAZMAK) {
    poslednji = sada
    for (const s of slike) if (s.vidi) nacrtaj(gl, s, sada / 1000)
  }
  zakazi()
}

function zakazi() {
  if (!kadar && gl && [...slike].some((s) => s.vidi)) kadar = requestAnimationFrame(crtaj)
}

/** Dodaje sliku u spisak živih. Vraća funkciju koja je skida. */
export function ozivi(platno: HTMLCanvasElement, img: HTMLImageElement, recept: Recept) {
  if (!pripremi()) return () => {}
  posmatrac ??= new IntersectionObserver((e) => {
    for (const { target, isIntersecting } of e) {
      for (const s of slike) if (s.platno === target) s.vidi = isIntersecting
    }
    zakazi()
  })
  const s: Slika = { platno, img, recept, vidi: false, adresa: '', tekstura: null, program: null }
  slike.add(s)
  posmatrac.observe(platno)
  return () => {
    slike.delete(s)
    posmatrac?.unobserve(platno)
    if (s.tekstura) gl?.deleteTexture(s.tekstura)
  }
}
