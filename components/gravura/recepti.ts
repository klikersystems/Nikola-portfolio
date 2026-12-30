// Šta se na kojoj gravuri pomera. Bez uvoza, da spisak može da se učita i odvojeno od pokretača.
//
// `okvir` je deo slike preko kog se crta: levo, gore, desno, dole, u delovima slike (0 do 1).
// `kod` je telo funkcije vec4 slikaj(vec2 u): u je mesto na slici (0 do 1, y nadole), t vreme u
// sekundama, A odnos širine i visine. Vraća boju i providnost. Gde je providnost 0, vidi se mirna slika.
// Pomoćne funkcije su u pokretac.ts: S (boja sa slike), P (mesto u širinama slike), krug, sum, magla.

export type Recept = { okvir: [number, number, number, number]; kod: string }

/** Svetlo koje diše oko jedne tačke. */
const sjaj = (x: number, y: number, r: number, jacina: number) => `
  vec2 c = P(vec2(${x}, ${y}));
  float d = length(P(u) - c) / ${r};
  float m = krug(d, .35, 1.);
  float puls = 1. + ${jacina} * (.6 * sin(t * 1.3) + .4 * sin(t * 2.9 + 1.));`

/** Zraci oko tačke koji trepere svaki za sebe. */
const zraci = (x: number, y: number, r: number) => `${sjaj(x, y, r, 0.12)}
  vec2 v = P(u) - c;
  float ugao = atan(v.y, v.x);
  float z = 1. + .55 * sin(ugao * 9. + t * 1.1) * sin(ugao * 5. - t * .7) * smoothstep(.25, .5, d);`

const RECEPTI = {
  // Traka u kugli se talasa, a cela kugla lagano lebdi.
  kugla: {
    okvir: [0.56, 0.0, 0.93, 0.7],
    kod: `
      vec2 c = P(vec2(.745, .35));
      vec2 v = P(u) - c;
      float r = length(v) / .137;
      float drzi = krug(r, 1.02, 1.3);
      float unutra = krug(r, .55, .9);
      vec2 s = u;
      s.y += drzi * .010 * sin(t * .8);
      s.x += unutra * (.0060 * sin(v.y * 34. - t * 1.5) + .0025 * sin(v.y * 71. + t * 2.1));
      s.y += unutra * .0050 * sin(v.x * 40. + t * 1.2);
      float sj = 1. + .10 * sin(t * .8 + 1.) * krug(r, .9, 1.25);
      return vec4(S(s) * sj, krug(r, 1.12, 1.32));`,
  },
  // Klikeri izlaze iz telefona, rastu, šire se i gube u mraku. Nacrtani klikeri se sakriju, a novi
  // se crtaju od šest najlepših sa same slike.
  telefon: {
    okvir: [0.14, 0.02, 0.92, 0.6],
    kod: `
      vec3 uzor[6] = vec3[6](vec3(.5800, .2537, .0145), vec3(.4971, .3120, .0140), vec3(.6057, .3931, .0135),
        vec3(.6457, .4057, .0135), vec3(.5871, .4469, .0135), vec3(.4757, .3783, .0125));
      float mrak = max(smoothstep(.412, .404, u.y), smoothstep(.562, .570, u.x) * smoothstep(.548, .538, u.y));
      vec3 b = vec3(0.);
      for (int i = 0; i < 60; i++) {
        float n = float(i);
        float h1 = sum(vec2(n, 1.3)), h2 = sum(vec2(n, 7.7)), h3 = sum(vec2(n, 4.1));
        float f = fract(t / (9. + 5. * h3) + h1);
        vec2 c = vec2(.612 + (h2 - .56) * .62 * pow(f, 1.15) + .010 * f * sin(t * (.6 + h1) + n), .552 - .50 * pow(f, .92));
        float r = (.006 + .013 * h3 * h3) * smoothstep(-.12, .40, f);
        vec2 v = (P(u) - P(c)) / r;
        float d = dot(v, v);
        if (d > 1.2) continue;
        vec3 o = uzor[i % 6];
        vec3 k = textureLod(slika, o.xy + vec2(v.x, v.y * A) * o.z, 0.).rgb;
        b = max(b, k * krug(sqrt(d), .98, 1.08) * smoothstep(0., .05, f) * smoothstep(1., .62, f) * 1.45);
      }
      float ekran = krug(length(P(u) - P(vec2(.605, .57))) / .06, .3, 1.);
      vec3 mirno = S(u) * (1. + .14 * ekran * sin(t * 2.3));
      return vec4(mix(mirno, b, mrak), max(mrak, ekran));`,
  },
  // Krugovi zvuka putuju od mikrofona ka spolja.
  mikrofon: {
    okvir: [0.0, 0.0, 1.0, 1.0],
    kod: `
      vec2 v = P(u) - vec2(.5, .262);
      float r = length(vec2(v.x, v.y / .46));
      float mik = length((u - vec2(.503, .33)) / vec2(.062, .115));
      float stalak = smoothstep(.022, .05, abs(u.x - .497)) + step(u.y, .36);
      float m = smoothstep(1., 1.35, mik) * min(1., stalak) * smoothstep(.5, .4, r);
      float w = sin(r * 62. - t * 3.2);
      vec2 s = u - normalize(v + 1e-4) * vec2(1., A) * .0045 * w * m;
      return vec4(S(s) * (1. + .75 * w), m);`,
  },
  // Dim iz kofera se uvija, a zvezde trepere.
  kofer: {
    okvir: [0.2, 0.0, 0.82, 0.74],
    kod: `
      float dim = krug(length((u - vec2(.605, .48)) / vec2(.115, .21)), .5, 1.);
      float nebo = smoothstep(.30, .20, u.y) * smoothstep(.22, .32, u.x) * smoothstep(.80, .70, u.x);
      float unutra = krug(length((u - vec2(.515, .655)) / vec2(.13, .07)), .3, 1.);
      vec2 s = u;
      s.x += dim * (.0085 * sin(u.y * 24. + t * 1.5) + .003 * sin(u.y * 55. + t * 2.4));
      s.y += dim * .004 * sin(u.x * 40. + t);
      float zv = .5 + .5 * sin(t * 2.1 + 12.6 * magla(u * 30.));
      vec3 b = S(s);
      float sj = 1. + max(nebo, dim * .7) * (1.1 * zv - .55) * smoothstep(.25, .6, b.r) + unutra * .16 * sin(t * 1.7);
      return vec4(b * sj, max(max(dim, nebo), unutra));`,
  },
  // Biljka se njiše, a svetlo iza nje treperi.
  biljka: {
    okvir: [0.28, 0.12, 0.72, 0.58],
    kod: `${zraci(0.5, 0.36, 0.2)}
      float visina = clamp((.50 - u.y) / .22, 0., 1.);
      float blizu = smoothstep(.115, .065, abs(u.x - .503)) * smoothstep(.17, .24, u.y);
      vec2 s = u;
      s.x += blizu * visina * visina * (.014 * sin(t * 1.1) + .004 * sin(t * 2.7 + u.y * 18.));
      s.y += blizu * visina * .003 * sin(t * 1.6 + u.x * 30.);
      float dole = smoothstep(.57, .50, u.y);
      return vec4(S(s) * mix(z * puls, 1., max(blizu * .8, smoothstep(.36, .46, u.y))), m * dole);`,
  },
  // Plamen sveće treperi, dim ide uvis, a svetlo se preliva po stolu.
  sveca: {
    okvir: [0.36, 0.0, 0.96, 0.6],
    kod: `
      float tre = .6 * sin(t * 5.1) + .4 * sin(t * 8.7 + 1.3);
      float plamen = smoothstep(.055, .03, abs(u.x - .657)) * smoothstep(.232, .215, u.y);
      float h = clamp((.225 - u.y) / .13, 0., 1.6);
      vec2 s = u;
      s.x += plamen * h * (.0050 * sin(t * 3.1 - u.y * 26.) + .0025 * tre);
      s.y += plamen * h * .006 * tre;
      float d = length(P(u) - P(vec2(.657, .17))) / .30;
      float m = krug(d, .5, 1.);
      return vec4(S(s) * (1. + .13 * tre * m), max(m, plamen));`,
  },
  // Kliker na raskrsnici svetli i vrti se, a magla iza mosta diše.
  raskrsnica: {
    okvir: [0.4, 0.08, 0.86, 1.0],
    kod: `
      vec2 v = P(u) - P(vec2(.501, .806));
      float r = length(v) / .041;
      float a = .55 * sin(t * .7) * krug(r, .45, .85);
      vec2 w = mat2(cos(a), -sin(a), sin(a), cos(a)) * v;
      vec2 s = P(vec2(.501, .806)) + w; s.y *= A;
      float kug = krug(r, 1.1, 2.2);
      float magla = krug(length((u - vec2(.737, .34)) / vec2(.10, .26)), .2, 1.);
      float voda = krug(length((u - vec2(.745, .68)) / vec2(.055, .07)), .4, 1.);
      s.x += voda * .0025 * sin(u.y * 150. + t * 2.);
      float sj = 1. + kug * .20 * sin(t * 1.4) + magla * .30 * sin(t * .8 + u.x * 22.) + voda * .25 * sin(t * 1.7 + u.y * 90.);
      return vec4(S(s) * sj, max(max(kug, magla), voda));`,
  },
  // Klikeri idu kroz cev, kazaljke se pomeraju, a oni ispali padaju sa stola.
  masina: {
    okvir: [0.02, 0.4, 1.0, 0.95],
    kod: `
      float cev = smoothstep(.535, .550, u.y) * smoothstep(.645, .630, u.y);
      vec2 o[5] = vec2[5](vec2(.045, .140), vec2(.270, .342), vec2(.463, .528), vec2(.640, .680), vec2(.765, .812));
      float m = 0.;
      for (int i = 0; i < 5; i++) m = max(m, smoothstep(o[i].x, o[i].x + .012, u.x) * smoothstep(o[i].y, o[i].y - .012, u.x));
      m *= cev;
      vec2 osa = vec2(.645, .75);
      float pad = krug(length((u - osa) / vec2(.042, .16)), .55, 1.) * smoothstep(.585, .625, u.x - (u.y - .60) * .02);
      float f1 = fract(t * .42), f2 = fract(t * .42 + .5);
      vec2 smer = m > .001 ? vec2(-.026, 0.) * m : vec2(-.010, -.075) * pad;
      vec3 b = S(u + smer * (f1 - .5)) * (1. - abs(2. * f1 - 1.)) + S(u + smer * (f2 - .5)) * (1. - abs(2. * f2 - 1.));
      float mm = max(m, pad);
      vec4 k[5] = vec4[5](vec4(.2155, .577, .024, 0.), vec4(.4145, .567, .020, 1.3), vec4(.5895, .556, .017, 2.9),
        vec4(.7395, .545, .015, 4.1), vec4(.8730, .540, .013, 5.3));
      for (int i = 0; i < 5; i++) {
        vec2 c = P(k[i].xy); vec2 v = P(u) - c;
        float r = length(v) / k[i].z;
        float a = krug(r, .72, 1.) * (.42 * sin(t * .9 + k[i].w) + .10 * sin(t * 3.7 + k[i].w));
        vec2 s = c + mat2(cos(a), -sin(a), sin(a), cos(a)) * v; s.y *= A;
        float n = krug(r, .9, 1.1);
        b = mix(b, S(s), n); mm = max(mm, n);
      }
      return vec4(b, mm);`,
  },
  // Svetlo ispod vrata treperi, katanac se njiše, a kliker se jedva ljulja.
  vrata: {
    okvir: [0.2, 0.48, 0.8, 0.98],
    kod: `
      vec2 osa = P(vec2(.5, .535));
      vec2 v = P(u) - osa;
      float kat = krug(length((P(u) - P(vec2(.5, .575))) / vec2(.062, .062)), .75, 1.);
      float a = kat * .075 * sin(t * 1.5);
      vec2 s = osa + mat2(cos(a), -sin(a), sin(a), cos(a)) * v; s.y *= A;
      float kug = krug(length(P(u) - P(vec2(.605, .906))) / .028, 1.05, 1.8);
      s.x += kug * .006 * sin(t * 1.2);
      float sv = krug(length((u - vec2(.5, .835)) / vec2(.27, .085)), .1, 1.);
      float tre = .7 * sin(t * 1.1) + .3 * sin(t * 4.3);
      return vec4(S(s) * (1. + .32 * sv * tre + .15 * kug * sin(t * 1.2)), max(max(kat, kug), sv));`,
  },
  // Svetlo iz dvoja vrata se preliva po zidu i podu.
  dvojaVrata: {
    okvir: [0.18, 0.2, 0.82, 1.0],
    kod: `
      vec2 l = P(u) - P(vec2(.335, .50)), d = P(u) - P(vec2(.665, .50));
      float al = atan(l.y, l.x), ad = atan(d.y, -d.x);
      float ml = krug(length(l) / .24, .45, 1.) * smoothstep(.05, .13, length(l)), md = krug(length(d) / .24, .45, 1.) * smoothstep(.05, .13, length(d));
      float zl = sin(al * 9. + t * .7) * sin(al * 5. - t * .45), zd = sin(ad * 9. + t * .6 + 2.) * sin(ad * 5. - t * .5);
      return vec4(S(u) * (1. + .38 * (ml * zl + md * zd) + .07 * sin(t * .9)), max(ml, md));`,
  },
  // Kliker u fioci svetli i vrti se.
  fioka: {
    okvir: [0.28, 0.24, 0.74, 0.62],
    kod: `${zraci(0.5, 0.485, 0.2)}
      float r = length(v) / .062;
      float a = .6 * sin(t * .8) * krug(r, .45, .82);
      vec2 s = c + mat2(cos(a), -sin(a), sin(a), cos(a)) * v; s.y *= A;
      float drvo = smoothstep(.0, .02, u.y - (.478 + (u.x - .38) * .27));
      return vec4(S(s) * z * puls, m * (1. - .85 * drvo));`,
  },
  // Snop svetla nad praznim postoljem se preliva, a prašina pada.
  postolje: {
    okvir: [0.34, 0.0, 0.66, 0.42],
    kod: `
      float sirina = .045 + u.y * .20;
      float x = (u.x - .5) / sirina;
      float m = smoothstep(1.25, .8, abs(x)) * smoothstep(.385, .33, u.y);
      float traka = sin(x * 11. + t * .9) * sin(x * 6. - t * .6);
      vec2 cel = vec2(floor(x * 9.), floor(u.y * 46. - t * (1.2 + sum(vec2(floor(x * 9.), 3.)))));
      float mrva = step(.93, sum(cel)) * smoothstep(.02, .12, u.y);
      vec3 b = S(u);
      return vec4(b * (1. + .42 * traka) + mrva * .22 * b.r, m);`,
  },
  // Svetlo u izlogu i njegov odsjaj na ulici.
  izlog: {
    okvir: [0.3, 0.46, 0.82, 0.94],
    kod: `
      float iz = smoothstep(.485, .50, u.x) * smoothstep(.665, .65, u.x) * smoothstep(.525, .54, u.y) * smoothstep(.675, .66, u.y);
      vec2 c = P(vec2(.576, .608)); vec2 v = P(u) - c;
      float r = length(v) / .020;
      float a = .8 * sin(t * .9) * krug(r, .5, .9);
      vec2 s = c + mat2(cos(a), -sin(a), sin(a), cos(a)) * v; s.y *= A;
      float ulica = krug(length((u - vec2(.55, .80)) / vec2(.24, .12)), .1, 1.);
      float tre = .65 * sin(t * 1.3) + .35 * sin(t * 3.9 + .8);
      return vec4(S(s) * (1. + .07 * iz * (tre - 1.) + .30 * ulica * tre), max(iz, ulica));`,
  },
  // Klikeri na koncima se njišu.
  ruka: {
    okvir: [0.18, 0.56, 0.82, 0.96],
    kod: `
      float dole = clamp((u.y - .60) / .30, 0., 1.);
      float m = smoothstep(.565, .605, u.y) * smoothstep(.96, .93, u.y) * smoothstep(.18, .21, u.x) * smoothstep(.82, .79, u.x);
      vec2 s = u;
      s.x += .016 * dole * dole * sin(t * 1.25 - u.x * 3.4);
      s.y += .004 * dole * sin(t * 2.5 - u.x * 6.);
      return vec4(S(s), m);`,
  },
} satisfies Record<string, Recept>

export type ImeRecepta = keyof typeof RECEPTI
export const recepti: Record<ImeRecepta, Recept> = RECEPTI
