// The stage: two sheets of silk, one for each person, pressing against each other. The front between them stands where
// the score stands. One WebGL shader; a still gradient (app.css) where WebGL is missing.
const Stage = (() => {
  const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  // Random values come from a small texture that holds the four corners of each cell. Calculating them in the shader
  // rounds differently on some tablet chips, which draws the cell edges as sharp triangles.
  const FS = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D N,M;uniform vec2 r,force,run;uniform vec4 H[10];uniform float t,f,one;uniform vec3 a0,a1,a2,a3,b0,b1,b2,b3;
float n(vec2 p){vec2 i=floor(p),u=p-i;u=u*u*u*(u*(u*6.-15.)+10.);vec4 c=texture2D(N,(mod(i,256.)+.5)/256.);return mix(mix(c.r,c.g,u.x),mix(c.b,c.a,u.x),u.y);}
float fb(vec2 p){float v=0.,a=.60;for(int i=0;i<3;i++){v+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.33;}return v;}
vec3 ramp(float x,vec3 c0,vec3 c1,vec3 c2,vec3 c3){return x<.42?mix(c0,c1,smoothstep(0.,.42,x)):x<.76?mix(c1,c2,smoothstep(.42,.76,x)):mix(c2,c3,smoothstep(.76,1.,x));}
vec2 W;float P,C;
// distance to the front. Each side lunges into the other; force.x and force.y say how hard. C is how hard they press together
float front(vec2 u,float asp){float z=min(1.,asp/1.5),y=u.y;
 float la=smoothstep(.15,.95,n(vec2(y*1.25+11.,run.x*.20))),lb=smoothstep(.15,.95,n(vec2(y*1.25+47.,run.y*.20)));
 float e=f+z*(.05*(force.x-force.y)+.020*sin(y*3.1+t*.38)+.150*2.*(force.x*la*(1.-f)-force.y*lb*f));
 float d=(u.x-e)*asp;
 return d+(n(vec2(u.x*asp*1.5+t*.07,y*1.7-t*.11))-.5)*.26*C*z*exp(-d*d*5.);}
float cloth(vec2 q,float ad){vec2 k=q*vec2(.80,1.32);W=vec2(fb(k+vec2(0.,t*.022)),fb(k+vec2(5.2,-t*.018)));
 P=(q.y*2.5+W.x*3.7+W.y*1.8+q.x*.34+C*1.25*exp(-ad*3.2)*(1.+.14*sin(t*.6+q.y*1.6)))*3.14159;
 float a=.5+.5*sin(P),b=.5+.5*sin(P*2.7+W.x*5.);return a*a*(3.-2.*a)*.70+b*b*.26*(.35+.65*a);}
void main(){vec2 u=gl_FragCoord.xy/r;float asp=r.x/r.y,px=1./r.y;
 C=.30+.35*(force.x+force.y);
 // the hearts are lenses: inside one, the silk is looked up further out, and more so at the rim
 vec2 g=gl_FragCoord.xy/r.y,hu=vec2(0.),hc=vec2(0.),hn=vec2(0.);float kind=0.,hz=1.,sd=-8.,glass=0.,bev=0.;
 if(abs(g.y-H[0].y)<H[0].z*.5)for(int i=0;i<10;i++){vec2 o=(g-H[i].xy)/H[i].z;if(H[i].w>0.&&abs(o.x)<.42&&abs(o.y)<.42){hu=o+.5;hc=o;kind=H[i].w;hz=H[i].z;}}
 if(kind>0.){vec4 m=texture2D(M,hu);hn=m.rg*2.-1.;sd=(m.b-.5)*16.;float pu=.75*px*24./hz;glass=smoothstep(-pu,pu,sd);bev=clamp(1.-sd/4.6,0.,1.);
  u+=glass*hz*(hc*1.5+hn*bev*bev*.55)/vec2(asp,1.);}
 float d=front(u,asp),s=d<0.?-1.:1.,ad=abs(d);
 float steep=1.;if(ad<.34)steep=max(1.,length(vec2(front(u+vec2(.004/asp,0.),asp)-d,front(u+vec2(0.,.004),asp)-d))/.004);
 float mine=s<0.?force.x:force.y,theirs=s<0.?force.y:force.x;
 // the distance to the front plus the distance already run: both sheets move towards the front
 vec2 q=vec2(ad*.80+20.+(s<0.?run.x:run.y)*.085,u.y*1.02+s*3.7+9.+.08*C*exp(-ad*3.)*sin(u.y*3.4+t*.35+s));
 float E=.010,h=cloth(q,ad);vec2 w=W;float ph=P;
 float hx=cloth(q+vec2(E,0.),ad+E*1.25)-h,hy=cloth(q+vec2(0.,E),ad)-h;
 vec3 nn=normalize(vec3(-hx*s,-hy,E*4.2));
 vec3 key=normalize(vec3(-.35,.75,.62)),rim=normalize(vec3(-s,.15,.45));
 float dif=clamp(dot(nn,key),0.,1.),near=exp(-ad*2.2),lit=clamp(dot(nn,rim),0.,1.)*near;
 float sp=pow(clamp(dot(nn,normalize(key+vec3(0.,0.,1.))),0.,1.),30.),sr=pow(clamp(dot(nn,normalize(rim+vec3(0.,0.,1.))),0.,1.),20.)*near;
 float x=clamp(.05+.86*h*(.35+w.y*1.05)+.12*dif,0.,1.);
 vec3 A=ramp(x,a0,a1,a2,a3),B=ramp(x,b0,b1,b2,b3);B=mix(vec3(.040,.040,.050)+vec3(.06)*x,B,one);
 float edge=smoothstep(-px,px,d);vec3 c=mix(A,B,edge),hi=mix(mix(a2,a3,.55),mix(vec3(.3),mix(b2,b3,.55),one),edge);
 c*=.46+.74*dif;
 float weave=pow(.5+.5*sin(ph*11.+w.x*7.),9.)*h,
  rush=smoothstep(.58-.16*mine,.92,n(vec2(ad*1.5+(s<0.?run.x:run.y)*.34+s*9.+40.,ph*.55+30.)));   // light travelling along the threads, towards the front
 c+=hi*(sp*.34+lit*.26+sr*.42*(.4+.6*one)+weave*(.08+.16*near+(.40+.55*mine)*rush)*(.4+.6*one)+rush*h*(.10+.22*mine));
 c*=.80+.42*mine-.10*theirs*near;
 c*=mix(.62,1.,smoothstep(0.,.8,u.y)*.5+near*.62);
 d/=steep;ad=abs(d);float hot=C*smoothstep(.30,.95,n(vec2(u.y*1.9,t*.32)));
 float on=(.35+.65*one)*(.62+.62*C),beat=.82+.18*sin(u.y*3.-t*.7),glow=0.,z=min(1.,asp);
 if(ad<.34)for(int i=0;i<4;i++){float k=float(i),o=((n(vec2(u.y*(1.5+k*.5)+k*9.,t*(.18+k*.05)))-.5)*(.13+.05*k)*z)*(.55+.45*sin(t*.31+k*2.+u.y*2.));
  float y=abs(d-o);glow+=(.0013+.8*px*.5)/(y+.0012+px)*exp(-y*26.)*(.9-.16*k)*(.7+.6*hot)*smoothstep(.34,.24,ad);}
 c+=on*(vec3(1.,.97,.94)*smoothstep(.0012+2.2*px,0.,ad)*beat*1.1+mix(hi,vec3(1.),.25)*min(glow,1.6)*.42*beat+hi*exp(-ad*12.)*(.20+.50*hot)*beat+mix(vec3(.35,.85,1.),vec3(1.,.55,.95),edge)*exp(-ad*26.)*hot*.55+mix(vec3(.06,.55,.90),vec3(.86,.24,.84),edge)*exp(-ad*38.)*.36);
 c=c*(1.+c*.10)/(1.+c*.28);
 if(kind>0.){vec2 L=vec2(-.55,.835);float up=dot(hn,L),rim=smoothstep(1.5,.15,sd)*glass,l=dot(c,vec3(.25,.5,.25));
  vec3 b=max(vec3(0.),mix(vec3(l),c,1.45))*1.42+hi*(.13+.42*bev*max(-up,0.));if(kind>1.5)b=mix(vec3(.34,.0,.02),vec3(1.,.20,.16),clamp(l*1.9+.12,0.,1.))+vec3(1.,.42,.36)*(max(0.,l-.45)*.5+.45*bev*max(-up,0.));
  b*=1.-.22*bev*bev*clamp(.35-up,0.,1.);
  b+=mix(vec3(.95,.98,1.),vec3(1.,.82,.80),step(1.5,kind))*rim*(pow(max(up,0.),2.)*1.0+pow(max(-up,0.),3.)*.40);
  c*=1.-.24*smoothstep(-1.9,.2,sd-hn.y*.5)*(1.-glass);c=mix(c,b,glass);}
 c+=(texture2D(N,gl_FragCoord.xy/256.+fract(t*7.)).r-.5)*.011;gl_FragColor=vec4(c,1.);}`;
  const hex = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16) / 255);
  const COL = { cspro: ['#020a26', '#0b3a8c', '#1f8fdc', '#86eaf2'], ascension: ['#12042c', '#4a1a9c', '#8a45f5', '#e59bff'] };
  let gl, cv, hearts = [], force = [.35, .35], push = [.35, .35], ran = [12, 12], count = 0, loc = {}, raf = 0, last = 0, clock = 12, front = .5, goal = .5, seen = true, still = false, fine = .3, most = 1, slow = 0, fast = 0, io;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  function noise() {
    const S = 256, v = new Uint8Array(S * S), d = new Uint8Array(S * S * 4); let a = 20270103;
    for (let i = 0; i < v.length; i++) { a = (a + 0x6D2B79F5) | 0; let z = Math.imul(a ^ (a >>> 15), 1 | a); z = (z + Math.imul(z ^ (z >>> 7), 61 | z)) ^ z; v[i] = (z ^ (z >>> 14)) & 255; }
    const at = (x, y) => v[(y % S) * S + x % S];
    for (let y = 0, i = 0; y < S; y++) for (let x = 0; x < S; x++) { d[i++] = at(x, y); d[i++] = at(x + 1, y); d[i++] = at(x, y + 1); d[i++] = at(x + 1, y + 1); }
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, S, S, 0, gl.RGBA, gl.UNSIGNED_BYTE, d);
    for (const k of ['MIN', 'MAG']) gl.texParameteri(gl.TEXTURE_2D, gl[`TEXTURE_${k}_FILTER`], gl.NEAREST);
  }
  // the heart as a lens: which way its surface leans (red, green) and how far the rim is (blue), from the same outline as the page uses
  function lens() {
    const S = 96, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d', { willReadFrequently: true });
    x.scale(S / 24, S / 24); x.fill(new Path2D(Art.HEART)); const a = x.getImageData(0, 0, S, S).data, on = (i, j) => i >= 0 && j >= 0 && i < S && j < S && a[(j * S + i) * 4 + 3] > 127, rim = [], out = new Uint8Array(S * S * 4), D = new Float32Array(S * S);
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) if (on(i, j)) { if (!on(i + 1, j)) rim.push(i + .5, j); if (!on(i - 1, j)) rim.push(i - .5, j); if (!on(i, j + 1)) rim.push(i, j + .5); if (!on(i, j - 1)) rim.push(i, j - .5); }
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { let m = 1e9; for (let k = 0; k < rim.length; k += 2) { const u = rim[k] - i, v = rim[k + 1] - j, q = u * u + v * v; if (q < m) m = q; } D[j * S + i] = Math.sqrt(m) * (on(i, j) ? 1 : -1) * 24 / S; }
    const at = (i, j) => { let s = 0; for (let v = -1; v < 2; v++) for (let u = -1; u < 2; u++) s += D[Math.min(S - 1, Math.max(0, j + v)) * S + Math.min(S - 1, Math.max(0, i + u))]; return s / 9; };
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
      const nx = at(i - 2, j) - at(i + 2, j), ny = at(i, j + 2) - at(i, j - 2), l = Math.max(.6, Math.hypot(nx, ny)), o = ((S - 1 - j) * S + i) * 4;
      out[o] = 127.5 + 127.5 * nx / l; out[o + 1] = 127.5 + 127.5 * ny / l; out[o + 2] = Math.min(255, Math.max(0, (.5 + at(i, j) / 16) * 255)); out[o + 3] = 255;
    }
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, S, S, 0, gl.RGBA, gl.UNSIGNED_BYTE, out);
    for (const k of ['MIN', 'MAG']) gl.texParameteri(gl.TEXTURE_2D, gl[`TEXTURE_${k}_FILTER`], gl.LINEAR);
    for (const k of ['S', 'T']) gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_WRAP_' + k], gl.CLAMP_TO_EDGE);
    gl.activeTexture(gl.TEXTURE0);
  }
  // where the page has put the hearts, in heights of the stage
  function place() {
    const b = cv.getBoundingClientRect(), v = new Float32Array(40);
    hearts.forEach((e, i) => { const s = e.getBoundingClientRect(), u = Math.min(s.width / 18, s.height / 17); v.set([(s.left + s.width / 2 - b.left) / b.height, 1 - (s.top + s.height / 2 - 1.5 * u - b.top) / b.height, 24 * u / b.height, e.parentNode.className === 'red' ? 2 : 1], i * 4); });
    gl.uniform4fv(loc.H, v);
  }
  function start() {
    cv = document.createElement('canvas'); cv.className = 'silk'; cv.setAttribute('aria-hidden', 'true');
    gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return false;
    const sh = (k, s) => { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); return o; }, pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { gl = null; return false; }
    gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const p = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0); noise(); lens();
    ['M', 'H', 'force', 'run', 'r', 't', 'f', 'one', 'a0', 'a1', 'a2', 'a3', 'b0', 'b1', 'b2', 'b3'].forEach(k => loc[k] = gl.getUniformLocation(pr, k)); gl.uniform1i(loc.M, 1);
    cv.addEventListener('webglcontextlost', () => { cancelAnimationFrame(raf); raf = 0; cv.remove(); gl = null; });
    new ResizeObserver(() => { count = 0; draw(); }).observe(cv);
    io = new IntersectionObserver(e => { seen = e[0].isIntersecting; run(); }); io.observe(cv);
    document.addEventListener('visibilitychange', run); calm.addEventListener('change', run);
    return true;
  }
  // as sharp as the screen, up to about two million pixels
  function draw() {
    if (!gl || !cv.isConnected) return;
    const W = cv.clientWidth || 1, H = cv.clientHeight || 1, k = fine * Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.1e6 / (W * H)));
    const w = Math.max(1, Math.round(W * k)), h = Math.max(1, Math.round(H * k));
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
    if (count++ % 30 === 0) place();
    gl.uniform2fv(loc.force, force); gl.uniform2fv(loc.run, ran); gl.uniform2f(loc.r, w, h); gl.uniform1f(loc.t, clock); gl.uniform1f(loc.f, front); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  // the picture sharpens while the chip keeps up; a weak one gets fewer pixels, and a still picture only at the end
  const ease = () => { slow = fast = 0; if (fine > .4) fine = most = Math.max(.4, fine * .75); else still = true; };
  function frame(now) {
    raf = 0; const dt = now - last;
    slow = dt > 48 && dt < 1000 ? slow + 1 : Math.max(0, slow - .25);
    fast = dt < 22 ? fast + 1 : Math.max(0, fast - 3);
    if (slow > 10) ease(); else if (fast > 45 && fine < most) { fast = 0; fine = Math.min(most, fine * 1.3); }
    if (dt >= 15) { last = now; const s = Math.min(dt, 100) / 1000; clock += s; for (const i of [0, 1]) { force[i] += (push[i] - force[i]) * Math.min(1, dt / 1800); ran[i] += s * (.45 + 1.35 * force[i]); } front += (goal - front) * Math.min(1, dt / 700); draw(); }
    run();
  }
  function run() { if (!gl || raf || !seen || document.hidden || !cv.isConnected) return; if (calm.matches || still) { front = goal; force = [...push]; count = 0; return draw(); } raf = requestAnimationFrame(frame); }
  const cost = () => { const a = performance.now(); draw(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); return performance.now() - a; };
  // host: the element it fills; left and right: which app's colour; at: where the front stands (0 to 1); alone: nobody on the right;
  // busy: who is studying now, left and right. That side flows faster and pushes harder
  return function show(host, { left = 'cspro', right = 'ascension', at = .5, alone = false, busy = [false, false] } = {}) {
    if (!cv) start();
    if (!gl) return;
    if (cv.parentNode !== host) host.prepend(cv);
    COL[left].forEach((c, i) => gl.uniform3fv(loc['a' + i], hex(c))); COL[right].forEach((c, i) => gl.uniform3fv(loc['b' + i], hex(c)));
    gl.uniform1f(loc.one, alone ? 0 : 1); goal = at;
    push = busy.map((b, i) => Math.max(.15, (b ? .95 : .32) + (at - .5) * (i ? -.5 : .5))); if (alone) push[1] = .1;
    hearts = [...host.querySelectorAll('.hearts .on svg, .hearts .red svg')].slice(0, 10); count = 0;
    if (cv.dataset.timed) { if (calm.matches || still) front = goal; draw(); }
    else { cv.dataset.timed = 1; force = [...push]; front = calm.matches ? goal : .5; cost(); const ms = cost(); if (ms > 30) { still = true; fine = .6; } else fine = calm.matches ? 1 : Math.min(1, .3 * Math.sqrt(20 / Math.max(ms, .5))); draw(); }
    run();
  };
})();
