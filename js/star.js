/* star.js — the Mastered star, a burst of light on a round black stone. It never turns or sways: only the light itself moves.
     1  white: a five-point star of thin streaks
     2  violet: a full bloom of soft petals, like liquid light which parts round dark slits
     3  ember: the bloom as folds of glowing silk, from oxblood shadow through orange to a pale peach light
     0  empty: clear glass, no light
   life 0..1: in the last days the star draws in, dims and loses its colour.
   The stars of a list are drawn together on one canvas laid over it (LAYER), which scrolls with the page, so nothing is copied
   and the list stays smooth. A large star has a canvas of its own, drawn in a hidden one (HIDDEN) and copied. Only those on
   screen move; with motion off each is drawn once. The outline takes the text colour, so it fits any theme.
     STAR.html({level, life, size, stage, hero, from})   the markup      STAR.scan()   picks up new canvases after a render
     hero: 'won' puts out the star `from` and lights `level`; 'lost' lets the star close and go out. Once, then it rests */
(function (root) {
  'use strict';
  const VS = 'attribute vec2 p;varying vec2 u;void main(){u=p;gl_Position=vec4(p,0.,1.);}';
  const FS = `precision highp float;varying vec2 u;uniform float a,b,k,lit,open,life,px,line,small,cx,cy,T;uniform vec3 ink;uniform sampler2D N;
    const float PI=3.14159265;
    // noise round the circle (64 cells, so it closes), drifting in time; from a small picture made once, so it costs little
    vec2 ns(float x,float s,float t){vec2 q=vec2(x,s*41.+t),i=floor(q),f=q-i;return texture2D(N,(i+f*f*(3.-2.*f)+.5)/vec2(64.,256.)).ra;}
    // the light of one colour: thin streaks from the middle, drawn out into the five points of a star
    float burst(float r,float th){
     float sec=PI*.4,q=th/sec,arm=floor(q+.5),a=(q-arm)*2.;            // a: -1..1 across a plume
     float t=min(abs(a),1.)*PI*.2,L=.247/(sin(t)*.660+cos(t)*.247);      // the straight sides of a true star, its inner corners at .42
     a*=1.+.30*r;                                                      // streaks lean in to the plume's axis, like the barbs of a feather
     float x=(arm+a*.5)/5.;x=fract(x);
      float n1=ns(x*64.,1.,T*.30).x,n2=ns(x*128.,2.,T*.42).x,n3=ns(x*320.,3.,T*.36+r*1.2).x;
     L*=.84+.14*n1+.13*n2;                                             // every streak has its own reach
     float s=mix(.30+1.1*n2*n3+.55*n1*n1,.55+.6*n1,small*.6);
     s*=s;
     float y=r/L,end=smoothstep(1.10,.66,y);
     float bands=.80+.42*cos(PI*2.*(r*2.6+n1*1.7+n2*.8)-T*.55);            // the colours along a streak, slowly running outwards
     bands=mix(1.,bands,smoothstep(.22,.55,r));
     return s*end*bands*(.20+.62*smoothstep(.25,.9,y)*(1.+.35*r)+.9*exp(-y*3.2));
    }
    // which petal a direction falls in: x across it (-1..1), y its number, z half its width. The petals differ in width, and it changes slowly
    float edge(float i,float n,float s){return i+.84*(ns(mod(i,n),s,T*.10).x-.5);}
    vec3 petal(float th,float n,float s){float x=th/(2.*PI)*n,k=floor(x);if(x<edge(k,n,s))k-=1.;else if(x>=edge(k+1.,n,s))k+=1.;
     float lo=edge(k,n,s),hi=edge(k+1.,n,s);return vec3((x-lo)/(hi-lo)*2.-1.,mod(k,n),(hi-lo)*PI/n);}
    float sq(float x){return x*x;}
    // the bloom both share: broad soft petals, brightest near their ends
    float soft(float r,float th,float n,float s,float l0,float l1,float haze){
     vec3 q=petal(th,n,s);float x=fract(th/(2.*PI)),a=q.x,c=ns(x*64.,s+2.,T*.22).x,f=ns(x*192.,s+3.,T*.3).x;
     float L=mix(l0,l1,ns(q.y,s+1.,T*.17).x)*(1.+.13*a*(ns(q.y+20.,s,T*.12).x*2.-1.))*(.93+.10*c+.05*f),y=r/L;
     float side=smoothstep(1.,.55,abs(a)*1.10),end=smoothstep(1.06,.86,y),lit=ns(q.y+40.,s,T*.2).x,rays=(.25+1.1*c)*(.40+.75*f+.35*ns(x*448.,s+4.,T*.2).x);
     float spot=exp(-sq((a-(ns(q.y+10.,s+6.,T*.15).x-.5)*1.2)/.62))*smoothstep(.30,.92,y);
     return end*side*(haze*rays*(1.3-.5*y)+spot*(.40+2.2*lit*lit)*(.35+.80*rays));}
    float bloom(float r,float th){float g=soft(r,th,8.,1.,.70,.98,.26)+.9*soft(r,th,11.,2.,.34,.82,.24);return 1.-exp(-1.25*pow(g,1.25));}
    // how far a petal reaches in this direction; q: from petal()
    float reach(vec3 q,float th,float s,float l0,float l1){float x=fract(th/(2.*PI))*64.;
     return mix(l0,l1,ns(q.y,s+1.,T*.17).x)*(1.+.12*q.x*(ns(q.y+20.,s,T*.12).x*2.-1.))*(1.-.10*q.x*q.x)*(.95+.07*ns(x,s+2.,T*.22).x);}
    // Mastered 2: petals of violet light, drawn out like liquid: bright bands which part round dark slits
    vec2 flow(float r,float th,float n,float s,float l0,float l1){
     vec3 q=petal(th,n,s);float y=r/reach(q,th,s,l0,l1),x=fract(th/(2.*PI)),a=q.x;
     float warp=(ns(q.y*3.+r*2.2,s+3.,T*.16).y-.5)*.9,w=ns(q.y+40.,s,T*.14).x;
     float b=a+warp*smoothstep(.1,.8,r),band=.5+.499*cos(b*PI*(1.6+w)+w*5.+T*.22);                       // the bands of one petal
     float slit=exp(-sq((b-(w-.5)*.9)/(.05+.11*sin(PI*clamp((y-.42)*2.1,0.,1.)))))*smoothstep(.40,.52,y)*smoothstep(.97,.80,y);
     float rim=exp(-sq((abs(a)-.80)/.13)),fine=ns(x*192.,s+5.,T*.3).x;
     float v=(.20+.52*pow(band,1.6)+.36*rim)*(.80+.32*fine)*(.72+.50*smoothstep(.35,.95,y)*w+.35*exp(-y*3.));
     v+=.30*exp(-sq(abs(b-(w-.5)*.9)-.15)/.004)*smoothstep(.40,.55,y)*smoothstep(1.,.8,y);
     return vec2(v*(1.-.88*slit),smoothstep(1.,.80,abs(a))*smoothstep(1.03,.84,y));}
    // Mastered 3: petals like folds of glowing silk: one edge catches the light, the other lies in shadow, the end burns
    vec2 fold(float r,float th,float n,float s,float l0,float l1){
     vec3 q=petal(th,n,s);float y=r/reach(q,th,s,l0,l1),a=q.x+.28*sin(y*3.+q.y*2.+T*.25)*(1.-q.x*q.x),w=ns(q.y+40.,s,T*.16).x;
     float edge=exp(-(1.-a)*3.4),end=pow(clamp(y,0.,1.),3.2),fine=ns(fract(th/(2.*PI))*192.,s+5.,T*.25).x;
     float sheen=exp(-sq((y-fract(T*.075+q.y*.37)*1.5+.2)/.20));
     float v=.10+.50*edge+end*(.46+.34*a)+.20*sheen*(.5+.5*a)+.42*exp(-y*3.4);
     v*=(.42+.58*smoothstep(-1.05,.15,a))*(.92+.14*fine)*(.82+.34*w);
     return vec2(v,smoothstep(1.,.80,abs(q.x))*smoothstep(1.04,.70,y));}
    // the colours: from the shadow to the light
    vec3 step3(vec3 a,vec3 b,vec3 c,vec3 d,float v){return mix(mix(mix(a,b,clamp(v,0.,1.)),c,clamp(v-1.,0.,1.)),d,clamp(v-2.,0.,1.));}
    vec3 violet(float v){v=clamp(v,0.,1.)*6.;return v<3.?step3(vec3(.014,.010,.045),vec3(.075,.058,.21),vec3(.165,.125,.53),vec3(.25,.19,.80),v):step3(vec3(.25,.19,.80),vec3(.41,.34,.955),vec3(.66,.60,.99),vec3(.95,.93,1.),v-3.);}
    vec3 ember(float v){v=clamp(v,0.,1.)*6.;return v<3.?step3(vec3(.040,.004,.010),vec3(.22,.014,.035),vec3(.46,.035,.045),vec3(.82,.13,.045),v):step3(vec3(.82,.13,.045),vec3(1.,.31,.07),vec3(1.,.62,.42),vec3(1.,.90,.83),v-3.);}
    vec4 stone(vec2 q0,float lv){
     float R=length(q0),m=smoothstep(px,-px,R-1.);
     if(lv<.5){float o=1.-smoothstep(line*.5-px*.5,line*.5+px*.5,abs(R-1.+line*.5));return vec4(ink,1.)*max(o*.62,(.05+.10*smoothstep(.55,1.,R)))*m;}
     vec2 tilt=vec2(cx,cy),p=q0/(.945*max(open,.02));if(lv<1.5)p.y+=.055;float b=1.+.05*sin(T*1.1),r=length(p),th=atan(p.x,p.y);
     vec3 c=vec3(0.);
     if(lv<1.5){float dir=ns(fract(th/(2.*PI))*64.,5.,T*.16).y*2.4-1.;vec3 w=vec3(0.);
     for(int i=0;i<9;i++){                                            // a grating throws red further out than blue: that is where the colours come from
      float l=float(i)/8.;vec3 k=max(vec3(1.-abs(l-.86)*2.7,1.-abs(l-.50)*2.9,1.-abs(l-.14)*2.7),0.);k.r+=.25*max(0.,1.-l*9.);
      float sp=.95+(l-.5)*(.20*dir+.05*dot(tilt,p));
      c+=k*burst(r/sp,th+(l-.5)*(.045*sin(T*.4+th*3.)+.05*tilt.x));w+=k;}
     c/=w;
     c=vec3(dot(c,vec3(.33)))*vec3(1.,1.,1.02);
     float sweep=.88+.24*sin(T*.9-r*4.2);                              // light travelling outwards
     c*=2.5*mix(1.,sweep,smoothstep(.2,.6,r));
    }
     if(lv<1.5){c+=vec3(2.6*exp(-pow(r/(.20*b),3.2))+.75*exp(-r*r/.07)+.10*exp(-r*2.6));
      c=1.-exp(-c*1.45*lit);vec3 body=mix(vec3(.050,.050,.062),vec3(.014,.014,.020),smoothstep(0.,1.,R));c=body+c*(1.-body);}
     else{th=mod(th+.05*r*sin(th*2.+T*.35)+.14*tilt.x*r,2.*PI);r*=1.-.05*dot(tilt,p);
      float t2=mod(th+.36,2.*PI),t3=mod(th+.80,2.*PI),v=.05*exp(-r*2.);vec2 l;                          // three rings of petals, the shorter in front
      if(lv<2.5){l=flow(r,th,9.,1.,.72,.99);v=mix(v,l.x*.80,l.y);l=flow(r,t2,8.,2.,.50,.80);v=mix(v,l.x*.96,l.y);l=flow(r,t3,7.,3.,.26,.52);v=mix(v,l.x*1.1,l.y);v=v*.74+.60*bloom(r,th);}
      else{l=fold(r,th,13.,1.,.72,1.02);v=mix(v,l.x*.80,l.y);l=fold(r,t2,11.,2.,.46,.84);v=mix(v,l.x*.95,l.y);v=v*.64+.74*bloom(r,th)*(.62+.60*l.x*l.y);}
      v+=(.62*exp(-r*r/(.012*b))+.40*exp(-r*r/.055))*(1.-.4*v);v*=lv<2.5?1.08:1.20;if(v>.78)v=.78+.22*(1.-exp(-(v-.78)/.22));
      v*=lit;v=mix(v,v*.72,1.-life);
      c=lv<2.5?violet(v):ember(v);c=mix(vec3(dot(c,vec3(.3,.5,.2))),c,.45+.55*life);}
     c*=1.-.35*smoothstep(.93,1.,R);
     c+=(lv<1.5?vec3(1.):lv<2.5?vec3(.75,.70,1.):vec3(1.,.72,.62))*.12*pow(smoothstep(.93,1.,R),2.)*(.4+.6*q0.y);
     return vec4(clamp(c,0.,1.)*m,m);}
    void main(){vec2 p=u/.985;if(length(p)>1.+px){gl_FragColor=vec4(0.);return;}
      vec4 c=k<1.?stone(p,a):stone(p,b);if(k>0.&&k<1.)c=mix(c,stone(p,b),k);gl_FragColor=c;}`;

  /* ---------- drawing ---------- */
  const MAX = 960;
  function init(cv) {
    const gl = cv.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true });
    if (!gl) return null;
    const p = gl.createProgram();
    [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]].forEach(([t, src]) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); });
    gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p); gl.useProgram(p);
    const u = {}; ['a', 'b', 'k', 'lit', 'open', 'life', 'px', 'line', 'small', 'cx', 'cy', 'T', 'ink'].forEach(k => { u[k] = gl.getUniformLocation(p, k); });
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.enable(gl.SCISSOR_TEST); gl.clearColor(0, 0, 0, 0);
    return { gl, u };
  }
  // a canvas with its WebGL, made when first needed and again after the browser takes it away; g is null without WebGL
  function surface(cls) {
    const F = { cv: null, g: undefined, get() {
      if (F.g !== undefined) return F.g;
      const old = F.cv; F.cv = document.createElement('canvas'); F.cv.className = cls; F.cv.setAttribute('aria-hidden', 'true'); if (old) old.replaceWith(F.cv);
      try { F.g = init(F.cv); if (F.g) noise(F.g.gl); } catch (e) { console.error('star.js', e); F.g = null; }
      F.cv.addEventListener('webglcontextlost', () => { F.g = undefined; });
      return F.g;
    } };
    return F;
  }
  // the noise all three are made of: 64 cells round the circle, 256 rows of time; plain in the first channel, smoothed in the second
  function noise(gl) {
    const d = new Uint8Array(64 * 256 * 2); let n = 7;
    for (let y = 0; y < 256; y++) {
      const v = Array.from({ length: 64 }, () => (n = Math.imul(n, 1664525) + 1013904223 >>> 0) / 4294967296);
      for (let x = 0; x < 64; x++) { const i = (y * 64 + x) * 2; d[i] = v[x] * 255; d[i + 1] = Math.max(0, Math.min(1, ((v[x] + v[x + 1 & 63] + v[x + 2 & 63]) / 3 - .5) * 1.6 + .5)) * 255; }
    }
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE_ALPHA, 64, 256, 0, gl.LUMINANCE_ALPHA, gl.UNSIGNED_BYTE, d);
    [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(k => gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR));
  }
  const HIDDEN = surface(''), LAYER = surface('star-layer');
  /* one star in the square at x, y (from the bottom left), W wide; size: its width on the page
     o: {a, b, k, lit, open, life, cx, cy, T}: the star `a` turns into `b` as k goes 0..1; lit and open: how bright it is and how
     far it has opened; cx, cy: where the pointer or the scroll draws it; T: its time in seconds */
  function paint({ gl, u }, x, y, W, size, sharp, o, css) {
    const ink = (css.match(/[\d.]+/g) || [142, 142, 147]).map(Number);
    gl.viewport(x, y, W, W); gl.scissor(x, y, W, W); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform3f(u.ink, ink[0] / 255, ink[1] / 255, ink[2] / 255);
    const v = Object.assign({ px: 2 / sharp, line: 3 / size, small: size > 100 ? 0 : 1 }, o);
    for (const k in v) gl.uniform1f(u[k], v[k]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function drawLarge(el, st, o) {
    const w = el.width, ctx = el.getContext('2d'), g = HIDDEN.get(), W = Math.min(MAX, w * 2);   // twice the size, for clean edges
    ctx.clearRect(0, 0, w, w);
    if (!g) return plain(ctx, w, o, st.css);
    if (HIDDEN.cv.width !== MAX) HIDDEN.cv.width = HIDDEN.cv.height = MAX;
    paint(g, 0, 0, W, st.size, w, o, st.css);
    ctx.imageSmoothingQuality = 'high'; ctx.drawImage(HIDDEN.cv, 0, MAX - W, W, W, 0, 0, w, w);
  }
  // the list's canvas: as wide as a star, as tall as the list; the box of each star in it is measured again when the list changes
  let list = null, box = null;
  function measure() {
    const dpr = devicePixelRatio || 1, home = list.getBoundingClientRect(), all = [...live].filter(([el, st]) => !st.stage && el.isConnected).map(([el, st]) => { const r = el.getBoundingClientRect(); st.x = r.left - home.left; st.y = r.top - home.top; st.top = r.top + scrollY; return st; });
    if (!all.length) return;
    const g = LAYER.get(), left = Math.min(...all.map(s => s.x)), top = Math.min(...all.map(s => s.y)), w = Math.max(...all.map(s => s.x + s.size)) - left, h = Math.max(...all.map(s => s.y + s.size)) - top;
    const k = Math.min(dpr < 2 ? dpr * 2 : dpr, 8192 / h), cv = LAYER.cv;
    box = { left, top, k, dpr }; cv.width = Math.round(w * k); cv.height = Math.round(h * k);
    cv.style.cssText = `position:absolute;pointer-events:none;left:${left - list.clientLeft}px;top:${top - list.clientTop}px;width:${w}px;height:${h}px`;
    if (cv.parentNode !== list) list.append(cv);
    if (g) return;
    cv.getContext('2d').clearRect(0, 0, cv.width, cv.height);
  }
  function drawList(jobs) {
    if (!list || !list.isConnected) return;
    if (!box || LAYER.g === undefined) measure();
    if (!box) return;
    const g = LAYER.g, cv = LAYER.cv, { k } = box;
    if (!g) { const c = cv.getContext('2d'); c.clearRect(0, 0, cv.width, cv.height); }
    jobs.forEach(([st, o]) => {
      const W = Math.round(st.size * k), x = Math.round((st.x - box.left) * k), y = Math.round((st.y - box.top) * k);
      if (g) return paint(g, x, cv.height - y - W, W, st.size, st.size * Math.min(k, box.dpr), o, st.css);
      const c = cv.getContext('2d'); c.save(); c.translate(x, y); plain(c, W, o, st.css); c.restore();
    });
  }
  // no WebGL: the same star, flat
  function plain(ctx, w, o, css) {
    const l = o.k > .5 ? o.b : o.a, c = w / 2, R = c * .985;
    ctx.save(); ctx.beginPath(); ctx.arc(c, c, R - 1, 0, 7);
    if (!l) { ctx.strokeStyle = css; ctx.lineWidth = Math.max(1, w * .03); ctx.globalAlpha = .6; ctx.stroke(); return ctx.restore(); }
    ctx.fillStyle = '#0b0b0e'; ctx.fill(); ctx.clip(); ctx.translate(c, c); ctx.globalAlpha = o.lit;
    for (let i = 0, n = l === 1 ? 5 : 11; i < n; i++) {
      const t = i * 2 * Math.PI / n, L = R * o.open * (l === 1 ? .92 : [.9, .7, .84][i % 3]), g = ctx.createRadialGradient(0, 0, 0, 0, 0, L), z = l === 1 ? .628 : .22;
      g.addColorStop(0, '#fff'); g.addColorStop(1, l === 1 ? '#c4c8d2' : l === 2 ? '#5943ec' : '#ff4f12'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, 0);
      if (l === 1) { ctx.lineTo(Math.sin(t - z) * L * .42, -Math.cos(t - z) * L * .42); ctx.lineTo(Math.sin(t) * L, -Math.cos(t) * L); ctx.lineTo(Math.sin(t + z) * L * .42, -Math.cos(t + z) * L * .42); }
      else ctx.arc(0, 0, L, t - z - Math.PI / 2, t + z - Math.PI / 2);
      ctx.fill();
    }
    ctx.restore();
  }

  /* ---------- motion ---------- */
  const live = new Map(), still = () => typeof calm === 'function' ? calm() : matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ease = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  function pose(st, now) {
    // each star has a time of its own, so no two in a list look the same
    const o = { a: st.level, b: st.level, k: 1, lit: .45 + .55 * st.life, open: .74 + .26 * st.life, life: st.life, cx: 0, cy: 0, T: 24 + st.top * .037 % 60 };
    if (still()) return o;
    o.T += now / 1000 * 2.2 % 3600;
    if (st.aim) { st.at[0] += (st.aim[0] - st.at[0]) * .08; st.at[1] += (st.aim[1] - st.at[1]) * .08; } else { st.at[0] *= .93; st.at[1] *= .93; }   // the large star leans to the pointer
    o.cx = st.at[0]; o.cy = st.at[1];
    if (st.hero) {
      const age = (now - st.t0) / 1000;
      if (st.hero === 'lost') { const e = ease(1, 2.7, age); o.a = st.from; o.b = 0; o.k = ease(2.5, 3.4, age); o.open *= 1 - .96 * e; o.lit *= 1 - ease(2.1, 2.8, age); }   // it closes to a point, which goes out
      else {
        const shut = st.from ? ease(.3, 1.1, age) : 1, up = ease(1.15, 3.3, age);                             // the old one closes, the new one opens from the same point
        o.a = st.from; o.k = ease(1, 1.25, age); o.open *= Math.max(1 - shut, .04 + .96 * up); o.lit *= Math.max(1 - ease(.8, 1.1, age), ease(1.1, 1.5, age)) * (1 + .5 * ease(1.1, 1.8, age) * (1 - ease(1.8, 3.2, age)));
      }
    }
    return o;
  }
  let raf = 0;
  function loop(now) {
    raf = 0; let n = 0, due = false; const busy = !still(), row = [];
    live.forEach((st, el) => {
      if (!el.isConnected) { io && io.unobserve(el); return live.delete(el); }
      if (!st.drawn) st.css = getComputedStyle(el).color;
      const moves = busy && (st.level || st.hero) && st.on;
      if (moves) n++;
      if (!st.stage) { row.push(st); if (!st.drawn || moves) due = true; return; }
      if (!st.drawn || moves) { drawLarge(el, st, pose(st, now)); st.drawn = true; }
    });
    // the canvas starts empty each time, so all its stars near the screen are drawn together
    if (due) { if (!box && list) measure(); drawList(row.filter(st => st.on || !busy || !st.drawn).map(st => { st.drawn = true; return [st, pose(st, now)]; })); }
    if (n && !document.hidden) raf = requestAnimationFrame(loop);
  }
  const wake = () => { if (!raf) raf = requestAnimationFrame(loop); };
  const io = root.IntersectionObserver ? new IntersectionObserver(es => { es.forEach(e => { const st = live.get(e.target); if (st) st.on = e.isIntersecting; }); wake(); }, { rootMargin: '300px' }) : null;
  const redraw = () => { live.forEach(st => { st.drawn = false; }); wake(); };
  const ro = root.ResizeObserver ? new ResizeObserver(() => { box = null; redraw(); }) : null;
  document.addEventListener('visibilitychange', wake);
  // a change of theme redraws the ones that stand still
  new MutationObserver(redraw).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-motion'] });
  function scan() {
    document.querySelectorAll('[data-star]').forEach(el => {
      if (live.has(el)) return;
      const d = el.dataset, dpr = Math.min(3, Math.max(1, devicePixelRatio || 1)), st = { level: +d.star, size: +d.size, top: 0, life: +d.life, stage: d.stage === '1', hero: d.hero, from: +d.from || 0, t0: performance.now(), on: !io, at: [0, 0], aim: null };
      live.set(el, st);
      if (st.stage) el.width = el.height = Math.min(MAX, Math.round(st.size * dpr));
      else if (!list || !list.contains(el)) { if (ro && list) ro.disconnect(); list = el.closest('[data-stars]'); box = null; if (ro) ro.observe(list); }
      if (io) io.observe(el);
      if (st.stage) {
        el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); st.aim = [(e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2]; });
        ['pointerleave', 'pointercancel'].forEach(v => el.addEventListener(v, () => { st.aim = null; }));
      }
    });
    wake();
  }
  // a list of small stars needs data-stars on the positioned element around it
  const html = o => { const t = o.stage ? 'canvas' : 'i'; return `<${t} data-star="${o.level}" data-life="${o.life == null ? 1 : o.life}" data-size="${o.size}" data-stage="${o.stage ? 1 : 0}"${o.hero ? ` data-hero="${o.hero}" data-from="${o.from || 0}"` : ''} style="width:${o.size}px;height:${o.size}px" aria-hidden="true"></${t}>`; };
  root.STAR = { html, scan };
})(window);
