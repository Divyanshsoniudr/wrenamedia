/**
 * Heat haze over the footer photo.
 * A WebGL pass draws the photo's oval edge live: soft waves travel around the rim and the picture near it
 * shivers like air over a hot road, while heat haze ripples the dust around the legs.
 * It reads the unfaded photo from data-raw.
 * The CSS background stays underneath as the fallback: no WebGL, reduced motion, or off screen means a still photo.
 */
const VERT = `attribute vec2 p;varying vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
const FRAG = `precision mediump float;
uniform sampler2D img;uniform float t;varying vec2 uv;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return .55*n(p)+.3*n(p*2.03+7.1)+.15*n(p*4.01+3.3);}
// photo geometry inside the 3200x1120 texture (see img/footer_build.py)
const vec2 S=vec2(3200.,1120.);const float X0=820.,X1=2380.;
const vec2 C=vec2(1600.,874.);const vec2 R=vec2(690.,1064.);
void main(){
  vec2 px=vec2(uv.x,1.-uv.y)*S;                       // texture pixels, y down
  vec2 e=(px-C)/R;float d=dot(e,e);float ang=atan(e.y,e.x);
  float edge=smoothstep(.35,.85,d);                     // only the rim moves, the centre stays steady
  float swell=.7+.3*smoothstep(-.2,1.,sin(t*.5)*sin(t*.19+1.));
  // the rim: soft waves travelling around the oval, two speeds so it never repeats exactly
  float wave=sin(ang*9.+t*1.1)*.6+sin(ang*14.-t*1.7)*.4;
  float dd=d-wave*.09*edge*swell;
  // shiver: fine, fast ripples in the picture near the rim, like air over a hot road
  vec2 shiver=vec2(sin(px.y/11.+t*5.)+.5*sin(px.y/5.-t*7.3),
                   sin(px.x/13.-t*4.2))*vec2(2.6,1.6)*edge*swell;
  // heat haze in the dust band
  vec2 hq=vec2(px.x/90.,px.y/160.+t*.8);
  float band=smoothstep(560.,860.,px.y)*(1.-smoothstep(1040.,1110.,px.y));
  vec2 haze=vec2(n(hq)-.5,n(hq+vec2(9.2,3.7))-.5)*vec2(6.,5.)*band*swell;
  vec2 sp=px+shiver+haze;
  vec3 ink=vec3(13.,20.,22.)/255.;
  vec3 col=texture2D(img,sp/S).rgb;
  float m=pow(clamp(1.-dd,0.,1.),1.4)
         *smoothstep(0.,140.,px.y)*(1.-smoothstep(970.,1120.,px.y))
         *smoothstep(X0,X0+90.,sp.x)*(1.-smoothstep(X1-90.,X1,sp.x));
  gl_FragColor=vec4(mix(ink,col,m),1.);
}`;

export function mount(scene) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const url = scene.dataset.raw;
  if (!url) return () => {};
  const cv = document.createElement('canvas');
  cv.className = 'footer__haze';
  cv.setAttribute('aria-hidden', 'true');
  const gl = cv.getContext('webgl', { alpha: false, antialias: false, premultipliedAlpha: false });
  if (!gl) return () => {};

  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return () => {};
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p');
  gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uT = gl.getUniformLocation(pr, 't');

  let raf = 0, visible = false, ready = false, dead = false;
  const t0 = performance.now();
  const size = () => {
    const r = Math.min(devicePixelRatio || 1, 1.5);
    cv.width = Math.round(cv.clientWidth * r); cv.height = Math.round(cv.clientHeight * r);
    gl.viewport(0, 0, cv.width, cv.height);
  };
  const frame = () => {
    raf = 0;
    if (!visible || !ready || dead) return;
    gl.uniform1f(uT, (performance.now() - t0) / 1000);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    raf = requestAnimationFrame(frame);
  };
  const go = () => { if (!raf) raf = requestAnimationFrame(frame); };

  const im = new Image();
  im.crossOrigin = 'anonymous';
  im.onload = () => {
    if (dead) return;
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    // photo is 3200 wide: not a power of two, so clamp and no mipmaps
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
    cv.style.aspectRatio = `${im.naturalWidth} / ${im.naturalHeight}`;
    scene.appendChild(cv);
    size(); ready = true; go();
  };
  im.src = url;

  const ro = new ResizeObserver(() => ready && size());
  ro.observe(cv);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) go(); });
  io.observe(scene);
  return () => { dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); cv.remove(); };
}
