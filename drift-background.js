(() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn2, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn2 && (res = (0, fn2[__getOwnPropNames(fn2)[0]])(fn2 = 0)), res;
    } catch (e2) {
      throw err = [e2], e2;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // node_modules/asciify-engine/dist/field-worker.js
  var field_worker_exports = {};
  __export(field_worker_exports, {
    default: () => e
  });
  var e;
  var init_field_worker = __esm({
    "node_modules/asciify-engine/dist/field-worker.js"() {
      e = '"use strict";(()=>{var Oe=self,Ee={width:0,height:0,left:0,top:0,hidden:!1,reducedMotion:!1,darkScheme:!1};for(let e of["HTMLElement","HTMLImageElement","HTMLVideoElement","HTMLCanvasElement","Element"])typeof Oe[e]!="function"&&(Oe[e]=class{});var Hn=e=>({addEventListener(t,n){e.has(t)||e.set(t,new Set),e.get(t).add(n)},removeEventListener(t,n){e.get(t)?.delete(n)}}),Wr=(e,t,n)=>{for(let a of[...e.get(t)??[]])a(n)},uo=new Map,Xn={...Hn(uo),load:()=>Promise.resolve([]),check:()=>!0,ready:Promise.resolve(),announce(e){Wr(uo,"loadingdone",Object.assign(new Event("loadingdone"),{fontfaces:[{family:e}]}))}},zn=new Map;Oe.document={...Hn(zn),get hidden(){return Ee.hidden},fonts:Xn,documentElement:null,body:null,createElement(e){if(e==="canvas")return new OffscreenCanvas(1,1);throw new Error(`A glyph field in a worker cannot create a <${e}>.`)}};var qn=e=>{Ee.hidden=e,Wr(zn,"visibilitychange",new Event("visibilitychange"))};Oe.window=self;typeof Oe.devicePixelRatio!="number"&&(Oe.devicePixelRatio=1);var Nn=new Map,fo=e=>/reduced-motion/.test(e)?Ee.reducedMotion:/color-scheme:\\s*dark/.test(e)?Ee.darkScheme:!1;Oe.matchMedia=e=>{let t=Nn.get(e);t||Nn.set(e,t={matches:fo(e),events:new Map});let n=t;return{media:e,get matches(){return n.matches},...Hn(n.events)}};var Vn=(e,t)=>{Ee.reducedMotion=e,Ee.darkScheme=t;for(let[n,a]of Nn){let i=fo(n);i!==a.matches&&(a.matches=i,Wr(a.events,"change",Object.assign(new Event("change"),{matches:i,media:n})))}},Or=new Set;Oe.ResizeObserver=class{constructor(e){this.callback=e}observe(){Or.add(this.callback)}unobserve(){Or.delete(this.callback)}disconnect(){Or.delete(this.callback)}};var Br=new Set,jn=null,ho=!0;Oe.IntersectionObserver=class{constructor(e){this.callback=e}observe(e){jn=e,Br.add(this.callback),queueMicrotask(()=>this.callback([{target:e,isIntersecting:ho}]))}unobserve(){Br.delete(this.callback)}disconnect(){Br.delete(this.callback)}};var $n=(e,t,n,a)=>{let i=e!==Ee.width||t!==Ee.height;if(Object.assign(Ee,{width:e,height:t,left:n,top:a}),i)for(let l of[...Or])l([{target:jn}])},Kn=e=>{ho=e;for(let t of[...Br])t([{target:jn,isIntersecting:e}])},mo=(e,t)=>{if(e==="pointerleave"){Wr(zn,"pointerleave",new Event("pointerleave"));return}let n=Object.assign(new Event(e),t,{composedPath:()=>[]});Oe.dispatchEvent(n)};typeof Oe.requestAnimationFrame!="function"&&(Oe.requestAnimationFrame=e=>setTimeout(()=>e(performance.now()),16),Oe.cancelAnimationFrame=e=>clearTimeout(e));function po(e){let t=e;return Object.defineProperties(t,{clientWidth:{get:()=>Ee.width,configurable:!0},clientHeight:{get:()=>Ee.height,configurable:!0},ownerDocument:{value:void 0,configurable:!0}}),t.getBoundingClientRect=()=>({left:Ee.left,top:Ee.top,x:Ee.left,y:Ee.top,width:Ee.width,height:Ee.height,right:Ee.left+Ee.width,bottom:Ee.top+Ee.height}),t.setAttribute=()=>{},t.removeAttribute=()=>{},t.dataset={},t.style={},e}var Yn=e=>Object.keys(e.params);function go(e){if(!e.length)return null;let t=e.map((l,c)=>{let o=Yn(l);return`struct Fx${c}Params{${o.length?o.map(f=>`float ${f};`).join(""):"float unused;"}};`}).join(`\n`),n=(l,c)=>{let o=Yn(l),f=o.length?o.map((d,m)=>`uFx[${c*2+(m>>2)}].${"xyzw"[m&3]}`).join(","):"0.";return`Fx${c}Params params=Fx${c}Params(${f});`},a={displace:["vec2 at=sampleAt;","sampleAt=at;"],shade:["vec3 color=rgb;vec3 ink=fxInk;float inkAmount=fxInkAmount;float glyph=fxGlyph;","fxInk=ink;fxInkAmount=inkAmount;fxGlyph=glyph;"]},i=l=>e.map((c,o)=>c[l]?`{// effect "${c.name}"\n${n(c,o)}${a[l][0]}\n${c[l]}\n${a[l][1]}}`:"").filter(Boolean).join(`\n`);return{declarations:`uniform vec4 uFx[8];\nuniform vec4 uFxPointer;\nuniform float uFxTime;\n${t}`,displace:i("displace"),shade:i("shade")}}function bo(e,t=new Float32Array(32)){return t.fill(0),e.slice(0,4).forEach((n,a)=>{Yn(n).forEach((i,l)=>{t[a*8+l]=n.params[i]})}),t}var zi={none:3,flow:1,orb:2,drift:4,swell:5,caustics:6,contour:7,aurora:8,ripple:9,halo:10,interference:11,mesh:12,cascade:13,constellation:14},vo=e=>zi[e]??3,yo=`#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`,Eo=e=>e?`\nconst float VSCALE=6.;\nvec4 decodeFluid(vec4 t){return vec4((t.xy*2.-1.)*VSCALE,t.z,t.w);}\nvec4 encodeFluid(vec4 v){return vec4(clamp(v.xy/VSCALE*.5+.5,0.,1.),clamp(v.z,0.,1.),1.);}`:`\nvec4 decodeFluid(vec4 t){return t;}\nvec4 encodeFluid(vec4 v){return vec4(v.xyz,1.);}`,Mo=e=>`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nuniform sampler2D uPrevious;\nuniform vec2 uSize;\nuniform float uAspect, uDt, uDecay, uEnergyDecay, uRadius, uSplat;\nuniform vec2 uFrom, uTo, uForce;\nout vec4 outColor;\n${Eo(e)}\nfloat segment(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-8),0.,1.);return length(pa-ba*h);}\nvoid main(){\n  vec2 uv=gl_FragCoord.xy/uSize;\n  vec4 here=decodeFluid(texture(uPrevious,uv));\n  vec4 state=decodeFluid(texture(uPrevious,uv-uDt*here.xy*vec2(1./uAspect,1.)));\n  state.xy*=exp(-uDt*uDecay);\n  state.z*=exp(-uDt*uEnergyDecay);\n  if(uSplat>.5){\n    vec2 scale=vec2(uAspect,1.);\n    float d=segment(uv*scale,uFrom*scale,uTo*scale);\n    float g=exp(-d*d/(uRadius*uRadius));\n    state.xy+=uForce*g;\n    state.z=min(1.,state.z+g*min(1.,length(uForce)*.5+.08));\n  }\n  float speed=length(state.xy);\n  if(speed>5.)state.xy*=5./speed;\n  outColor=encodeFluid(state);\n}`,qi=e=>`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nuniform sampler2D uSource, uFluid;\nuniform vec2 uResolution, uCell;\nuniform float uCount, uBlend;\nconst float BAYER[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);\nuniform vec3 uRamp[6];\nuniform float uRampCount;\n// The gradient map: the tone run through the ramp\'s stops, evenly spaced, faintest first.\nvec3 rampAt(float t){\n  float x=clamp(t,0.,1.)*(uRampCount-1.);\n  int i=int(min(floor(x),uRampCount-2.));\n  vec3 a=uRamp[0],b=uRamp[1];\n  for(int k=1;k<5;k++)if(k==i){a=uRamp[k];b=uRamp[k+1];}\n  return mix(a,b,clamp(x-float(i),0.,1.));\n}\nuniform vec4 uSourceMap;\nuniform int uScene;\nuniform vec3 uInk, uHighlight;\nuniform vec4 uBackground;\nuniform float uBrightness, uContrast, uGamma, uInvert, uVignette, uSourceColor;\nuniform float uRefraction, uGlow, uTime, uDrift, uFluidOn, uLod, uSaturation, uBackdrop, uShade, uHighlightAuto, uFluidMode;\nuniform vec2 uFluidTexel;\nuniform int uHoverMode;\nuniform vec3 uLight;\nuniform vec3 uTrail[12];\nuniform float uLightRadius, uLightGain, uClock, uFlicker, uTrailAmount;\nuniform sampler2D uTrailMap, uScope;\nuniform float uScopeMode;\nuniform vec2 uLevels;\n// A moving source\'s levels, measured on the GPU (field-measure.ts), when uLevelsFromMap is set.\nuniform sampler2D uLevelMap;\nuniform float uLevelsFromMap;\n// Shape sampling: each cell read in 3 by 5 parts and matched to the glyphs\' own ink in those parts (see GlyphFieldOptions.sample).\nuniform float uShapeOn, uShapeLod, uShapeTone, uShapeWindow, uShapeGate;\nuniform sampler2D uShapes;\nuniform int uMark;\nuniform float uScale, uClearFeather, uClearShape, uOrder, uClearPointer;\n// Text order by rows: each word\'s first glyph index and length, and how many words there are (0 reads the charset as one stream).\nuniform vec2 uWords[8];\nuniform float uWordCount;\nuniform vec4 uClear;\nuniform vec4 uPulse[4];\nuniform sampler2D uTapMap;\nuniform float uTapOn;\nuniform sampler2D uClearMap;\nuniform float uClearMapOn, uClearBend;\nuniform vec2 uClearTexel;\nlayout(location=0) out vec4 outInk;\nlayout(location=1) out vec4 outUnder;\n// The cell\'s light for bloom: its ink weighted by its tone, empty where the cell is blank. Only kept when bloom is on.\nlayout(location=2) out vec4 outGlow;\n${Eo(e)}\nfloat hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}\nfloat noise(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);\n  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}\nfloat fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}\nvec3 generated(vec2 uv,float aspect){\n  vec2 p=(uv-.5)*vec2(aspect,1.)*uScale;\n  if(uScene==1){\n    float t=uTime*.08;\n    vec2 q=vec2(fbm(p*1.6+t),fbm(p*1.6-t+3.1));\n    return vec3(smoothstep(.28,.86,fbm(p*1.8+q*1.6+vec2(t*.6,-t*.4))));\n  }\n  if(uScene==2){\n    float r=.36,d=length(p),a=uTime*.25;\n    vec3 l=normalize(vec3(cos(a)*.8,.55,sin(a)*.6+.6));\n    if(d<r){\n      vec3 n=normalize(vec3(p.x,-p.y,sqrt(r*r-d*d)));\n      float diffuse=max(dot(n,l),0.),rim=pow(1.-n.z,2.5);\n      float lon=atan(n.x,n.z)+uTime*.35,lat=asin(clamp(n.y,-1.,1.));\n      float bands=.5+.25*sin(lat*14.)+.25*sin(lon*6.);\n      return vec3(clamp(diffuse*.85+rim*.5+bands*.12,0.,1.));\n    }\n    return vec3(exp(-pow((d-r)*9.,2.))*.35);\n  }\n  if(uScene==4){\n    // Drift: a few broad lobes that wander slowly. Built for halftone, where large soft shapes read best.\n    float t=uTime*.045;\n    vec2 q=p*1.15;\n    vec2 w=vec2(fbm(q*.7+vec2(t,-t*.7)),fbm(q*.7+vec2(4.3-t*.8,t+1.7)));\n    float n=fbm(q+w*1.3+vec2(t*.4,t*.25));\n    return vec3(smoothstep(.36,.74,n));\n  }\n  if(uScene==5){\n    // Swell: three crossing swells, the second bent by the first, so crests roll diagonally instead of pooling.\n    float t=uTime;\n    float s=sin((dot(p,vec2(.94,.33))/.95-t/9.)*6.2831853);\n    float c=sin((dot(p,vec2(.6,-.8))/.58-t/13.)*6.2831853+s*.9);\n    float k=sin((dot(p,vec2(-.29,.96))/.36+t/17.)*6.2831853);\n    return vec3(smoothstep(.3,.9,.5+.5*(s*.5+c*.35+k*.15)));\n  }\n  // The kit\'s background scenes. Each starts a little way in, so a reduced-motion still is already composed.\n  float t=uTime+40.,px=uCell.y/uResolution.y*uScale;\n  if(uScene==6){\n    // Caustics: light focused by a moving water surface. Two layers of warped sine waves drift against each other; each draws\n    // smooth filaments along its zero line, about a character wide. Where they cross the light lifts a little, never to a blot.\n    float tt=t*.12,a=0.,b=0.;\n    for(int l=0;l<2;l++){\n      float f=float(l),sc=5.4+f*2.4;\n      vec2 q=(l==0?p:mat2(.8,-.6,.6,.8)*p)*sc;\n      q+=vec2(sin(q.y*.45+tt*(1.+f*.3)),cos(q.x*.4-tt*(.8+f*.4)))*1.3;\n      float v=sin(q.x+1.4*sin(q.y*.7+tt))+sin(q.y*1.1+1.2*sin(q.x*.8-tt*1.3))*.9;\n      float wv=max(fwidth(v),1e-4);\n      float line=(1.-smoothstep(.2,1.5,abs(v)/wv))*(l==0?.78:.62)+exp(-abs(v)/(wv*5.))*.16;\n      if(l==0)a=line;else b=line;\n    }\n    float pulse=.85+.15*sin(tt*3.+p.x*1.7-p.y*1.1);\n    float light=max(a,b)+.3*min(a,b);\n    return vec3(clamp(light*light*pulse,0.,.78));\n  }\n  if(uScene==7){\n    // Contour: a slow terrain read as survey lines about a character wide at any size; every fifth is an index line.\n    float tt=t*.02;\n    vec2 q=p*1.15+vec2(tt,-tt*.6);\n    float h=noise(q)*.62+noise(q*2.07+3.1)*.27+noise(q*4.3-tt+7.)*.11;\n    h+=.08*sin(tt*2.+p.x*.8);\n    float k=h*13.,w=max(fwidth(k),1e-4),d=abs(fract(k+.5)-.5)/w;\n    float major=mod(floor(k+.5),5.)<.5?1.:0.;\n    return vec3((1.-smoothstep(.35,1.25-major*.25,d))*mix(.55,1.,major));\n  }\n  if(uScene==8){\n    // Aurora: three curtains at different distances hang from the top. Far ones sit higher and dimmer; the nearest is tallest\n    // and brightest. Each folds slowly and is brightest along its lower hem, fading upward. The rays are set per character\n    // column, so the curtains read as vertical strokes at any stage size, from a small card to a phone.\n    float tt=t*.05,a=0.,cw=uCell.x/uResolution.x;\n    float col=floor(uv.x/cw+.5);\n    for(int n=0;n<3;n++){\n      float f=float(n),near=f/2.;\n      float x=p.x*(1.3-near*.4)+f*3.7;\n      float hem=-.28+near*.3+.16*sin(x*1.3+tt*(.9+f*.25)+f*2.)+.045*sin(x*3.4-tt*1.5+f);\n      float d=hem-p.y;\n      float body=d>0.?exp(-d/(.14+near*.26))*(.45+.55*exp(-d/.03)):exp(-d*d/.0002);\n      float fold=.5+.5*sin(x*2.1+tt*.9+f*1.7+.7*sin(x*.8-tt*.6));\n      float ray=mix(hash(vec2(col,f*7.1)),noise(vec2(col*.18+f*9.,tt*.7+f)),.55);\n      float layer=clamp(body*(.1+.9*fold*fold)*(.2+.8*ray)*(.4+near*.6)*4.2,0.,1.);\n      a=1.-(1.-a)*(1.-layer);\n    }\n    return vec3(smoothstep(.12,.9,a));\n  }\n  if(uScene==9){\n    // Ripple: still water. Drops land here and there, each a few rings that widen and fade; the pointer drops its own.\n    float tone=0.,g=.72;\n    vec2 q=p/g,id=floor(q);\n    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){\n      vec2 c=id+vec2(i,j),h=vec2(hash(c),hash(c+7.3));\n      float period=5.+h.x*5.,age=fract(t*.3/period*4.+h.y);\n      vec2 at=(c+.2+.6*h)*g;\n      float d=length(p-at),r=age*.62;\n      float rings=max(0.,cos((d-r)*34.))*exp(-pow((d-r)/.11,2.));\n      tone+=rings*pow(1.-age,1.8)*smoothstep(0.,.06,age)*(.7+.3*h.x);\n    }\n    return vec3(clamp(tone*1.25,0.,1.));\n  }\n  if(uScene==10){\n    // Halo: a slow breathing corona that frames the content, its rays turning. The ring fits the stage: wide on a desktop\n    // hero, tall on a phone, so the whole halo stays on screen; the middle stays empty for a headline.\n    vec2 r=vec2(min(.46,aspect*.4),min(.34,.36/max(aspect,.01)*.5+.2));\n    vec2 e=p/r;\n    float d=length(e),a=atan(e.y,e.x),tt=t*.07,k=min(r.x,r.y);\n    float breathe=1.+.04*sin(tt*3.1);\n    float rays=.5+.5*noise(vec2(a*3.2+tt,tt*.5))*(.6+.4*noise(vec2(a*7.-tt*1.2,3.+tt*.4)));\n    float s=(d-breathe)*k;\n    float rim=exp(-pow(s/.03,2.));\n    float corona=exp(-max(0.,s)/(.1+.08*rays))*smoothstep(-.04,.015,s)*rays*smoothstep(.36,.12,s);\n    return vec3(clamp(rim*(.55+.45*rays)+corona*.85,0.,1.));\n  }\n  if(uScene==11){\n    // Interference: two ring grids from slowly orbiting centres. Where they cross, broad moire bands open and close.\n    float tt=t*.05;\n    vec2 a=vec2(-.3+.12*sin(tt),.07*cos(tt*1.3)),b=vec2(.3+.1*cos(tt*.8),-.06*sin(tt*1.1));\n    float f=6.2831853/max(px*4.6,.004);\n    float m=cos(length(p-a)*f)+cos(length(p-b)*f);\n    return vec3(smoothstep(.7,2.,m));\n  }\n  if(uScene==12){\n    // Mesh: four soft lights on slow Lissajous paths, a gradient mesh written in characters.\n    float tt=t*.07,m=0.;\n    for(int n=0;n<4;n++){\n      float f=float(n)*1.7;\n      vec2 c=vec2(.66*sin(tt*(.7+f*.13)+f),.34*cos(tt*(.9-f*.07)+f*1.3));\n      float s=.3+.07*sin(tt+f);\n      m+=exp(-dot(p-c,p-c)/(s*s))*(.8-float(n)*.1);\n    }\n    return vec3(smoothstep(.06,1.1,m));\n  }\n  if(uScene==13){\n    // Cascade: streaks fall in three depths. Far ones are frequent, faint, short and slow; near ones rare, long, bright and\n    // quick. Each has a bright head and a tail that fades behind it, and a column can carry two streaks at once.\n    float tone=0.,cw=uCell.x/uResolution.x,ch=uCell.y/uResolution.y;\n    float col=floor(uv.x/cw+.5);\n    for(int n=0;n<3;n++){\n      float f=float(n);\n      for(int k=0;k<2;k++){\n        float seed=f*13.1+float(k)*41.7,h=hash(vec2(col,seed));\n        if(h<1.-(.5-f*.15))continue;\n        float speed=(.045+f*.07)*(.75+.5*hash(vec2(col,seed+2.)));\n        float tail=.12+f*.16,y=fract(t*speed+hash(vec2(col,seed+5.)))*(1.+tail*2.)-tail;\n        float d=y-uv.y;\n        if(d<0.||d>tail)continue;\n        float head=d<ch*1.2?1.:0.;\n        tone=max(tone,max(head*(.55+f*.22),pow(1.-d/tail,1.7)*(.28+f*.3)));\n      }\n    }\n    return vec3(clamp(tone,0.,1.));\n  }\n  if(uScene==14){\n    // Constellation: points wander in their own cells; neighbours close enough are linked by fine lines. Each point is a\n    // bright core in a soft halo, so it reads at card size as well as full width.\n    float g=.23,tt=t*.18;\n    vec2 q=p/g,id=floor(q);\n    vec2 pts[9];\n    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){\n      vec2 c=id+vec2(i,j);\n      float h=hash(c),k=hash(c+3.7);\n      pts[(j+1)*3+i+1]=c+.5+.36*vec2(sin(tt*(.6+h)+h*6.28),cos(tt*(.5+k)+k*6.28));\n    }\n    float line=0.,star=0.,lw=max(px/g,.02);\n    for(int n=0;n<9;n++){\n      vec2 e=q-pts[n];\n      float d2=dot(e,e),tw=.8+.2*sin(tt*3.+float(n)*1.7);\n      star=max(star,max(exp(-d2/(lw*lw*1.6)),.38*exp(-d2/(lw*lw*7.)))*tw);\n      for(int m=n+1;m<9;m++){\n        vec2 a=pts[n],ba=pts[m]-a;\n        float len=length(ba);\n        if(len>1.35)continue;\n        float hh=clamp(dot(q-a,ba)/dot(ba,ba),0.,1.);\n        float d=length(q-a-ba*hh);\n        line=max(line,(1.-smoothstep(lw*.3,lw*.75,d))*smoothstep(1.35,.6,len)*.72);\n      }\n    }\n    return vec3(clamp(max(line,star),0.,1.));\n  }\n  return vec3(0.);\n}\n// The source\'s brightness to the field\'s tone: levels, contrast and brightness, gamma, invert.\nfloat transfer(float tone){\n  vec2 levels=uLevelsFromMap>.5?texelFetch(uLevelMap,ivec2(0),0).rg:uLevels;\n  tone=clamp((tone-levels.x)/max(levels.y-levels.x,.01),0.,1.);\n  tone=clamp((tone-.5)*uContrast+.5+uBrightness,0.,1.);\n  tone=pow(tone,1./uGamma);\n  return uInvert>.5?1.-tone:tone;\n}\n// Hover scope: 1 where the pointer response may act. The map holds the source\'s soft subject coverage in alpha.\nfloat hoverScope(vec2 uv){\n  if(uScopeMode<.5||uScene!=0)return 1.;\n  vec2 s=uv*uSourceMap.xy+uSourceMap.zw;\n  vec4 scope=texture(uScope,clamp(s,0.,1.));\n  // Red set: a source with no subject to key (measured on the GPU), where every scope acts everywhere.\n  if(scope.r>.5)return 1.;\n  float c=(s.x<0.||s.y<0.||s.x>1.||s.y>1.)?0.:scope.a;\n  return uScopeMode<1.5?c:1.-c;\n}\nvoid main(){\n  vec2 cell=floor(gl_FragCoord.xy);\n  vec2 uv=(cell+.5)*uCell/uResolution;\n  float aspect=uResolution.x/uResolution.y;\n  float hs=hoverScope(uv);\n  vec4 fluid=vec4(0.);\n  // lift: signed tone change. The solver\'s flow brightens one side of each eddy and opens the other into gaps.\n  float lift=0.,wake=0.,bend=1.,swirl=0.,speed=0.;\n  if(uFluidOn>.5){\n    vec4 raw=texture(uFluid,vec2(uv.x,1.-uv.y));\n    if(uFluidMode>.5){\n      vec2 v=raw.xy*uFluidTexel*vec2(aspect,1.)*hs;\n      fluid=vec4(v,0.,1.);\n      swirl=clamp(dot(v,vec2(.4,.65))*uGlow*.32,-.65,.65);\n      speed=clamp(length(v)*uGlow*.055,0.,.38);\n      bend=.4;\n    } else {\n      fluid=decodeFluid(raw);\n      fluid.xyz*=hs;\n      wake=clamp(fluid.z*uGlow,0.,1.);\n      lift=wake*.55;\n    }\n  }\n  vec2 drift=uDrift*.006*vec2(sin(uv.y*5.3+uTime*.6),cos(uv.x*4.1-uTime*.5));\n  vec2 sampleAt=uv-vec2(fluid.x/aspect,-fluid.y)*uRefraction*bend+drift;\n  float keep=0.;\n  if(uClearMapOn>0.){\n    // Text-shaped clear map: quiet right behind the content, and the field leans away from its edges so it flows round them.\n    keep=texture(uClearMap,uv).r;\n    vec2 t=uClearTexel*1.5;\n    vec2 g=vec2(texture(uClearMap,uv+vec2(t.x,0.)).r-texture(uClearMap,uv-vec2(t.x,0.)).r,texture(uClearMap,uv+vec2(0.,t.y)).r-texture(uClearMap,uv-vec2(0.,t.y)).r);\n    sampleAt+=g*vec2(1./aspect,1.)*uClearBend;\n  }\n  float spot=0.;\n  if(uHoverMode==4||uHoverMode==5){\n    vec2 d=(uv-uLight.xy)*vec2(aspect,1.);\n    float q2=dot(d,d)/(uLightRadius*uLightRadius*2.2);\n    // Loupe: flat-topped zoom with a soft rim. Reveal: a soft spot in the source\'s colours.\n    if(uHoverMode==4) sampleAt-=(uv-uLight.xy)*exp(-q2*q2)*.45*uLight.z*min(1.,uLightGain*1.6)*hs;\n    else spot=exp(-q2*1.6)*uLight.z*min(1.,uLightGain*1.6)*hs;\n  }\n  vec3 rgb,glow=vec3(0.);\n  float sub[15];float subMean=-1.,subLo=0.,subHi=0.;\n  if(uScene==0){\n    vec2 s=sampleAt*uSourceMap.xy+uSourceMap.zw;\n    bool inside=!(s.x<0.||s.y<0.||s.x>1.||s.y>1.);\n    rgb=inside?textureLod(uSource,s,uLod).rgb:vec3(0.);\n    if(uShapeOn>.5){\n      vec2 cu=uCell/uResolution;\n      subMean=0.;subLo=1.;subHi=0.;\n      for(int j=0;j<5;j++)for(int i=0;i<3;i++){\n        vec2 o=(vec2((float(i)+.5)/3.,(float(j)+.5)/5.)-.5)*cu,ss=(sampleAt+o)*uSourceMap.xy+uSourceMap.zw;\n        float v=(ss.x<0.||ss.y<0.||ss.x>1.||ss.y>1.)?transfer(0.):transfer(dot(textureLod(uSource,ss,uShapeLod).rgb,vec3(.2126,.7152,.0722)));\n        sub[j*3+i]=v;subMean+=v;subLo=min(subLo,v);subHi=max(subHi,v);\n      }\n      subMean/=15.;\n    }\n    if(uBackdrop>0.){\n      vec2 b=(uv-vec2(fluid.x/aspect,-fluid.y)*uRefraction*bend*.5)*uSourceMap.xy+uSourceMap.zw;\n      glow=(b.x<0.||b.y<0.||b.x>1.||b.y>1.)?vec3(0.):textureLod(uSource,b,uLod+3.).rgb*uBackdrop;\n    }\n  } else rgb=generated(sampleAt,aspect);\n  float tone=transfer(dot(rgb,vec3(.2126,.7152,.0722)));\n  // Shape sampling takes its tone from its parts, so the character\'s ink matches the cell\'s.\n  if(subMean>=0.)tone=subMean;\n  float flick=0.,trailFold=0.;\n  // Reveal: under the spot the characters take the source\'s own colour and a little more ink.\n  if(spot>0.)lift=spot*.22;\n  if(uHoverMode==2){\n    // Lantern: a soft light and its fading tail lift the characters they pass. Nothing moves the image.\n    vec2 ap=vec2(aspect,1.),d=(uv-uLight.xy)*ap;\n    float r2=uLightRadius*uLightRadius,glowL=uLight.z*exp(-dot(d,d)/r2);\n    for(int i=0;i<12;i++){vec2 e=(uv-uTrail[i].xy)*ap;glowL+=uTrail[i].z*exp(-dot(e,e)/(r2*.55));}\n    glowL=min(glowL,1.)*hs;\n    float grain=fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.5453);\n    lift=glowL*uLightGain*(.7+.6*grain);\n    wake=glowL*.4;\n    // A few letters at the light\'s rim step up the ramp and back, as if being retyped.\n    flick=uFlicker*step(.9,fract(grain*13.7+floor(uClock*7.+grain*5.)*.37))*glowL*(1.-glowL)*4.;\n  }\n  if(uHoverMode==3){\n    // Trail: the studio\'s ink field, as a 16-bit density. Sparse marks fill in, dense marks open up.\n    vec4 ink=texture(uTrailMap,uv);\n    float density=(ink.r*65280.+ink.g*255.)/65535.*uTrailAmount;\n    float t=clamp(density/.38,0.,1.);\n    trailFold=t*t*(3.-2.*t)*hs;\n  }\n  if(uFluidMode>.5&&uHoverMode==1){\n    // Dark ground: any motion lights the characters. Lit ground: the flow lights one side of each eddy and opens the other.\n    // A little cell-to-cell grain keeps the lit area a shimmer of letters rather than a solid block.\n    float grain=fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.5453);\n    lift=mix(abs(swirl)*.5+speed,swirl+speed*.35,smoothstep(.12,.55,tone))*(.65+.7*grain);\n    wake=clamp(lift*1.6,0.,1.);\n  }\n  // The resting tone, before the pointer\'s response: a clear zone may quiet the one and keep part of the other.\n  float calm=tone;\n  tone=clamp(tone+lift,0.,1.);\n  tone+=(1.-2.*tone)*trailFold;\n  // Pulses: rings sent by the interface (field.pulse()), e.g. on a save or a notification.\n  for(int i=0;i<4;i++){\n    if(uPulse[i].w<=0.)continue;\n    float dist=length((uv-uPulse[i].xy)*vec2(aspect,1.)),front=uPulse[i].z*.95;\n    float ring=exp(-pow((dist-front)/.1,2.))*uPulse[i].w*exp(-uPulse[i].z*.85);\n    tone=clamp(tone+ring*.85,0.,1.);\n  }\n  if(uTapOn>0.){\n    // A surface tap: a signed lift (16 bits) and a glint, worked out on the CPU over the photo\'s own medium.\n    vec4 tap=texture(uTapMap,uv);\n    float lift=(tap.r*65280.+tap.g*255.)/65535.*2.-1.;\n    tone=clamp(tone+(lift*1.25+tap.b)*uTapOn,0.,1.);\n  }\n  tone*=1.-uVignette*smoothstep(.35,1.05,length((uv-.5)*vec2(min(aspect,1.8),1.)*2.));\n  if(uClearMapOn>0.)tone*=1.-uClearMapOn*smoothstep(0.,1.,keep);\n  if(uClear.z>0.){\n    // Clear zone: the field fades out around content so text above it stays readable.\n    vec2 half_=uClear.zw*.5*vec2(aspect,1.),q=(uv-uClear.xy-uClear.zw*.5)*vec2(aspect,1.);\n    float dz;\n    if(uClearShape>.5){vec2 e=abs(q)-half_;dz=length(max(e,0.))+min(max(e.x,e.y),0.);}\n    else dz=(length(q/max(half_,vec2(1e-4)))-1.)*min(half_.x,half_.y);\n    float keepZone=smoothstep(0.,uClearFeather,dz);\n    tone=calm*keepZone+(tone-calm)*mix(keepZone,1.,uClearPointer);\n  }\n  // Blend: a shade between two characters takes the upper one in the share of cells a 4x4 Bayer pattern gives it.\n  float level=tone*(uCount-1.),upper=fract(level)>=.5?1.:0.;\n  if(uBlend>.5&&tone>.02&&tone<.98){\n    ivec2 q=ivec2(mod(gl_FragCoord.xy,4.));\n    upper=fract(level)>(BAYER[q.y*4+q.x]+.5)/16.?1.:0.;\n  }\n  if(subMean>=0.&&uOrder<.5&&tone>.008){\n    // Shape: among the characters near the cell\'s tone, the one whose ink in each part best matches the cell\'s parts after the\n    // hovers\' lift. Each glyph\'s ink is scaled to its place on the ramp, so shape decides among glyphs and the ramp keeps the tone.\n    float n=uCount-1.,d=tone-subMean,best=1e9,c0=floor(tone*n+.5);\n    upper=0.;\n    level=c0;\n    // A cell without an edge in it keeps the character its tone gives: shape only decides where there is shape to follow.\n    if(subHi-subLo>=uShapeGate)for(int k=-6;k<=6;k++){\n      float g=c0+float(k);\n      if(abs(float(k))>uShapeWindow||g<1.||g>n)continue;\n      float r=g/n,scale=r/max(texelFetch(uShapes,ivec2(15,int(g)),0).r,.004),e=0.;\n      for(int i=0;i<15;i++){float q=clamp(sub[i]+d,0.,1.)-texelFetch(uShapes,ivec2(i,int(g)),0).r*scale;e+=q*q;}\n      e=e/15.+uShapeTone*(tone-r)*(tone-r);\n      if(e<best){best=e;level=g;}\n    }\n  }\n  float index=min(uCount-1.,floor(level)+upper+(flick>.5&&tone>.02?1.:0.));\n  if(uOrder>1.5){\n    // Scatter order: each cell keeps one character picked from the charset by a hash of its place, and the tone sets how\n    // strongly it shows rather than which character it is, so a field of letters brightens and fades like a lit screen.\n    index=tone>.008?1.+min(uCount-2.,floor(hash(cell*.731+vec2(19.17,3.71))*(uCount-1.))):0.;\n  } else if(uOrder>.5){\n    // Text order: the charset after its blank is read in sequence along each row, each row a few letters on, so words stay\n    // legible. Every letter is there; the tone sets how strongly it shows, so the words fade out toward the field\'s quiet edges.\n    float n=max(1.,uCount-1.);\n    index=tone>.015?1.+mod(cell.x+cell.y*(floor(n*.38)+1.),n):0.;\n    if(uWordCount>.5&&tone>.015){\n      // One word a row, repeated with a space between, rows taking the words in turn and each a few letters along.\n      int k=int(mod(cell.y,uWordCount));\n      vec2 word=uWords[0];\n      for(int i=1;i<8;i++)if(i==k)word=uWords[i];\n      float at=mod(cell.x+cell.y*3.,word.y+1.);\n      index=at<word.y?word.x+at:0.;\n    }\n  }\n  vec3 hue=rgb/max(max(rgb.r,rgb.g),max(rgb.b,.03));\n  hue=mix(vec3(dot(hue,vec3(.2126,.7152,.0722))),hue,uSaturation);\n  vec3 base=uRampCount>1.5?rampAt(tone):uInk;\n  vec3 ink=mix(base*mix(1.,.3+.7*tone,uRampCount>1.5?0.:uShade),clamp(hue*(.38+.62*tone),0.,1.),uSourceColor);\n  // Scatter, text and inlay carry the tone in the ink\'s strength, which the pixel pass reads back as opacity or tile shade.\n  if(uOrder>1.5||(uOrder>.5&&uMark==0)||uMark==17)ink=mix(uInk,hue,uSourceColor)*tone;\n  vec3 lifted=uHighlightAuto>.5?ink/max(max(ink.r,ink.g),max(ink.b,.06)):uHighlight;\n  ink=mix(ink,lifted,wake*.7);\n  if(spot>0.)ink=mix(ink,clamp(rgb/max(max(rgb.r,rgb.g),max(rgb.b,.08))*(.45+.55*tone),0.,1.),spot);\n  float underAlpha=max(uBackground.a,min(1.,max(glow.r,max(glow.g,glow.b))));\n  vec3 under=min(uBackground.rgb*uBackground.a+glow,vec3(underAlpha));\n  // Glyphs keep their atlas index, exact in 8 bits; the other marks keep the tone, and empty where the charset is blank.\n  outInk=vec4(ink,uMark==0||uMark==17?index/255.:uMark==1?(tone>.003?tone:0.):index>0.?max(tone,1./255.):0.);\n  outUnder=vec4(under,underAlpha);\n  // Highlights carry most of the light, as a lens blooms: the tone squared, so mid tones glow a little and shadows not at all.\n  float lit=outInk.a>0.?tone*tone:0.;\n  outGlow=vec4(ink*lit,lit);\n}`,Nr=(e,t=[])=>{let n=qi(e),a=go(t);if(!a)return n;let i=(c,o,f,d=!1)=>{let m=c.indexOf(o);if(m<0||c.indexOf(o,m+1)>=0)throw new Error(`The cell pass lost its effect anchor: ${o}`);return d?c.slice(0,m)+f+c.slice(m):c.slice(0,m+o.length)+f+c.slice(m+o.length)},l=i(n,"void main(){",`${a.declarations}\n`,!0);return l=i(l,"float aspect=uResolution.x/uResolution.y;",`\n  vec2 pointer=uFxPointer.xy;float pointerOn=uFxPointer.z,motion=uFxPointer.w,time=uFxTime;\n  vec3 fxInk=vec3(0.);float fxInkAmount=0.,fxGlyph=0.;`),l=i(l,`+drift;\n`,`${a.displace}\n`),l=i(l,"  tone*=1.-uVignette*",`${a.shade}\n  tone=clamp(tone,0.,1.);\n`,!0),l=i(l,"+(flick>.5&&tone>.02?1.:0.));",`\n  if(tone>.008)index=clamp(index+floor(fxGlyph+.5),tone>.008?1.:0.,uCount-1.);`),l=i(l,"ink=mix(ink,lifted,wake*.7);",`\n  ink=mix(ink,clamp(fxInk,0.,1.),clamp(fxInkAmount,0.,1.));`),l},Vi=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nuniform sampler2D uAtlas, uCells, uUnder;\nuniform vec2 uResolution, uCell, uPitch;\nuniform float uColumns, uDotScale, uSourceColor;\nuniform vec2 uDir;\nuniform int uMark;\n// Inlay accents: share of tiles, letter shuffle span, a seed that steps a few times a second, charset length.\nuniform vec4 uInlay;\n// Line marks: pitch in cell heights, weight, the share of cells that sparkle.\nuniform vec4 uLine;\nuniform vec4 uFade;\n// Finishing passes: bloom amount and radius in cells, scanlines, grain; chromatic split, curvature, time, rows per scanline pair.\nuniform vec4 uPost, uPost2;\nuniform sampler2D uGlow;\nout vec4 outColor;\nconst float BAYER[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);\nuniform vec3 uRamp[6];\nuniform float uRampCount;\n// The gradient map: the tone run through the ramp\'s stops, evenly spaced, faintest first.\nvec3 rampAt(float t){\n  float x=clamp(t,0.,1.)*(uRampCount-1.);\n  int i=int(min(floor(x),uRampCount-2.));\n  vec3 a=uRamp[0],b=uRamp[1];\n  for(int k=1;k<5;k++)if(k==i){a=uRamp[k];b=uRamp[k+1];}\n  return mix(a,b,clamp(x-float(i),0.,1.));\n}\n// The Studio\'s print defaults: roughness .35, seed 7, registration .2 and its coral second ink. The screen angle is uDir (-35deg).\nconst float ROUGH=.35,SEED=7.;\nconst vec3 SECOND=vec3(.925,.404,.322);\nfloat hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}\n// Coverage of a signed distance given in device pixels.\nfloat cover(float d){return clamp(.5-d,0.,1.);}\nfloat box(vec2 p,vec2 lo,vec2 hi){vec2 a=clamp(p-lo,0.,1.)*clamp(hi-p,0.,1.);return a.x*a.y;}\nfloat disc(vec2 p,vec2 c,float r){return r>.05?cover(length(p-c)-r):0.;}\nfloat ellipse(vec2 p,vec2 c,vec2 r,float a){vec2 d=p-c;d=vec2(cos(a)*d.x+sin(a)*d.y,-sin(a)*d.x+cos(a)*d.y);float k=length(d/r);return cover((k-1.)*min(r.x,r.y));}\n// World-anchored parallel cuts across direction d: period and width in cell heights, so lines run on from cell to cell.\nfloat cuts(vec2 w,vec2 d,float period,float width,float px){\n  if(width<=0.)return 0.;\n  float proj=dot(vec2(-d.y,d.x),w);\n  return cover((abs(fract(proj/period+.5)-.5)*period-width*.5)*px);\n}\n// Lays an ink over what is already down, multiplying where they overlap, as transparent inks do on paper.\nvoid lay(inout vec3 rgb,inout float a,vec3 c,float k){\n  float next=a+k*(1.-a);\n  rgb=next>0.?(rgb*a*(1.-k)+mix(c,rgb*c,a)*k)/next:c;\n  a=next;\n}\nvec4 drawAt(vec2 frag){\n  vec2 DIR=uDir;\n  // The pitch is the atlas cell, or a fractional one under cellFit \'fill\', where each glyph sits centred in its stretched cell.\n  vec2 cell=floor(frag/uPitch);\n  vec4 ink=texelFetch(uCells,ivec2(cell),0),under=texelFetch(uUnder,ivec2(cell),0);\n  vec2 local=frag-cell*uPitch;\n  float coverage;\n  vec3 rgb=ink.rgb;\n  // Scatter and inlay: the cell\'s strength, read back from its ink, and the ink itself at full strength.\n  float strength=1.;\n  if(uFade.w>.5){\n    float top=max(rgb.r,max(rgb.g,rgb.b));\n    strength=uSourceColor>.5?top:clamp(top/max(max(uFade.r,max(uFade.g,uFade.b)),.004),0.,1.);\n    rgb=uSourceColor>.5?rgb/max(top,.004):uFade.rgb;\n  }\n  if(uMark==0||uMark==17){\n    float index=floor(ink.a*255.+.5);\n    // Inlay shuffle: every tiled cell takes a letter from the upper charset, traded for a neighbour a few times a second, so a\n    // tiled body flickers through its letters rather than banding by tone; the tile\'s shade still carries the tone.\n    float hs=hash(cell*.917+uInlay.z*1.37);\n    if(uMark==17&&uInlay.y>0.&&index>0.&&(index>=uInlay.w*.62||strength>=.2))index=clamp(max(index,ceil(uInlay.w*.62)+1.)+floor((hs-.5)*(2.*uInlay.y+1.)),ceil(uInlay.w*.62),uInlay.w-1.);\n    ivec2 tile=ivec2(int(mod(index,uColumns)),int(floor(index/uColumns)));\n    vec2 texel=floor(local-floor((uPitch-uCell)*.5));\n    coverage=all(greaterThanEqual(texel,vec2(0.)))&&all(lessThan(texel,uCell))?texelFetch(uAtlas,tile*ivec2(uCell)+ivec2(texel),0).a:0.;\n    if(uMark==17){\n      // Inlay: a gapped tile in the ink, lighter the denser the cell, with its character set into it in a darker shade. Faint\n      // cells keep only the character, so a shape\'s edge frays into specks; empty cells show a hairline grid.\n      vec2 p=local+.5;\n      float gap=max(1.,floor(min(uPitch.x,uPitch.y)*.08+.5));\n      float plate=index>0.?smoothstep(.2,.32,strength)*box(p,vec2(0.),uPitch-gap):0.;\n      // Tile and letter are the ink at two strengths over whatever ground lies below, so the inlay reads on light and dark pages:\n      // the tile strengthens with the tone and the letter is cut back toward the ground.\n      float face=(.18+.8*smoothstep(.05,.8,strength))*plate;\n      // With shuffle on, tiles also vary a little in shade, as worn inlay does.\n      if(uInlay.y>0.)face*=.8+.34*hs;\n      float speck=coverage*min(1.,strength*6.)*(1.-plate);\n      float grid=index>0.?0.:(1.-box(p,vec2(0.),uPitch-1.))*.035;\n      float a=mix(face,face*.22,coverage*plate)+speck;\n      // Accents: a few lit tiles carry a coloured letter, a tinted tile or a white glint, picked afresh with the seed.\n      float ha=hash(cell*1.31+uInlay.z*.71+vec2(7.3,1.9));\n      if(plate>0.&&ha<uInlay.x){\n        float pick=hash(cell+uInlay.z*2.11+vec2(3.1,8.7));\n        vec3 hue=pick<.16?vec3(.86,.27,.27):pick<.3?vec3(.92,.55,.2):pick<.42?vec3(.9,.78,.25):pick<.58?vec3(.35,.72,.38):pick<.72?vec3(.3,.72,.8):pick<.84?vec3(.32,.42,.92):vec3(.66,.42,.86);\n        float kind=ha/uInlay.x;\n        if(kind<.55){float k=coverage*plate;rgb=mix(rgb,hue,k);a=mix(a,1.,k);}\n        else if(kind<.88){rgb=mix(rgb,hue,.55);}\n        else{float k=coverage*plate;rgb=mix(rgb,vec3(1.),1.-k);a=mix(max(a,.96),face*.3,k);}\n      }\n      coverage=a>0.?a:grid;\n    } else coverage*=strength;\n  } else if(uMark==1){\n    // Halftone: dot area follows tone, so midtones read true; edges are antialiased to one device pixel.\n    float r=sqrt(ink.a)*min(uPitch.x,uPitch.y)*.5*uDotScale;\n    coverage=ink.a>.003?clamp(r-length(local-uPitch*.5)+.5,0.,1.):0.;\n  } else if(ink.a<=0.){\n    coverage=0.;\n  } else {\n    float tone=ink.a,side=min(uPitch.x,uPitch.y);\n    vec2 q=local/uPitch,c=uPitch*.5,p=local+.5;\n    // Tiles fade with the tone in one ink, as the Studio\'s do; in source colour the colour already carries it.\n    float fade=uSourceColor>.5?1.:tone,gap=max(.5,uPitch.x*.06),grain=hash(cell+SEED);\n    vec2 w=(cell+q)*uPitch/uPitch.y;\n    if(uMark==2)coverage=fade;\n    else if(uMark==3)coverage=box(p,vec2(0.),uPitch-gap)*fade;\n    else if(uMark==4){\n      // Lego: a gapped brick, lit from above, with a raised stud ringed by its shadow.\n      coverage=box(p,vec2(0.),uPitch-gap)*fade;\n      rgb*=1.06-.14*q.y;\n      float r=side*.28,d=length(local-c)-r,lit=clamp(dot(c-local,vec2(.6,.8))/r,-1.,1.);\n      rgb=mix(rgb,mix(rgb,vec3(1.),.2+.12*lit),cover(d));\n      rgb=mix(rgb,rgb*.72,cover(abs(d)-max(.5,side*.04)));\n    } else if(uMark==5){\n      // Voxel: an isometric cube; top, left and right faces at full, .72 and .42 strength.\n      float h=.5*abs(q.x-.5);\n      coverage=cover(-min(q.y-h,1.-h-q.y)*uPitch.y)*cover(-min(q.x,1.-q.x)*uPitch.x);\n      coverage*=mix(q.x<.5?.72:.42,1.,cover((q.y-(.5-h))*uPitch.y))*fade;\n    } else if(uMark==6){\n      // Disco: a gapped mirror tile, its upper facet catching light and its lower in shade.\n      coverage=box(p,vec2(0.),uPitch-gap)*fade;\n      rgb=q.y<.35?mix(rgb,vec3(1.),.1+grain*.25):q.y>.65?rgb*.75:rgb;\n    } else if(uMark==18){\n      // Tick: a printed glow. A smooth wash carries the light; over it every cell holds one short upright tick whose strength\n      // steps through four levels by a 4x4 ordered threshold, so the mid tones read as a crisp dither of ticks that brightens\n      // toward the light and melts into the wash at its core. With a ramp the wash runs through it and the ticks sit a step up.\n      ivec2 b=ivec2(mod(cell,4.));\n      float th=(BAYER[b.y*4+b.x]+.5)/16.;\n      float tw=max(1.,floor(uPitch.x*.28+.5)),tl=max(2.,floor(uPitch.y*.46+.5));\n      vec2 lo=floor(c-vec2(tw,tl)*.5);\n      float bar=box(p,lo,lo+vec2(tw,tl));\n      float lvl=clamp(floor(tone*4.+th)/4.,0.,1.);\n      float melt=1.-smoothstep(.7,.96,tone);\n      float at=bar*melt*(.42+.58*lvl);\n      bool ramped=uRampCount>1.5&&uSourceColor<.5;\n      float aw=ramped?pow(smoothstep(.08,.88,tone),1.4):tone*tone*.92;\n      vec3 W=ramped?rampAt(tone):rgb,T=ramped?rampAt(min(1.,lvl+.38)):rgb;\n      float a=at+aw*(1.-at);\n      rgb=a>0.?(T*at+W*aw*(1.-at))/a:W;\n      coverage=a;\n    } else if(uMark==19){\n      // Bayer: one gapped square a cell, on or off by a 4x4 ordered threshold at two strengths, so a picture steps through\n      // empty, half and full squares in the brand\'s tones, as pixel-dithered art does.\n      ivec2 b=ivec2(mod(cell,4.));\n      float th=(BAYER[b.y*4+b.x]+.5)/16.,g=max(1.,floor(min(uPitch.x,uPitch.y)*(1.-uDotScale)+.5));\n      float lvl=tone>.5+th*.5?1.:tone>th*.5?.5:0.;\n      // An empty cell keeps a small faint square, so the ground reads as a dot grid that the picture fills.\n      vec2 d=floor(c-max(1.,floor(min(uPitch.x,uPitch.y)*.3))*.5);\n      coverage=lvl>0.?box(p,vec2(0.),uPitch-g)*lvl:box(p,d,d+max(1.,floor(min(uPitch.x,uPitch.y)*.3)))*.35;\n    } else if(uMark==7){\n      // Dither: an ordered 4x4 Bayer screen at about five dots a cell, lit where the cell\'s tone passes the threshold.\n      ivec2 b=ivec2(mod(floor(frag/max(1.,floor(side/5.))),4.));\n      coverage=tone>(BAYER[b.y*4+b.x]+.5)/16.?1.:0.;\n    } else if(uMark==8){\n      // Hex: a flat-topped hexagon filling the cell.\n      vec2 h=abs((local-c)/(uPitch*.49));\n      coverage=cover(max(h.y-.866,h.x*.866+h.y*.5-.866)*side*.49)*fade;\n    } else if(uMark==9){\n      // LED: a round lamp with a soft halo and a specular glint, separated by an unlit matrix.\n      float r=side*.39,d=length(local-c);\n      coverage=max(cover(d-r),.3*exp(-pow(max(0.,d-r)/(side*.12),2.)))*fade;\n      rgb=mix(rgb,vec3(1.),.35*disc(local,uPitch*vec2(.43,.4),side*.11));\n    } else if(uMark==10){\n      // CMYK: the cell\'s hue separated into offset cyan, magenta and yellow dots, each sized by its share of the tone. The\n      // key screen carries the neutral share in the ink\'s own lightness, since a light ink on a dark page has no black.\n      float top=max(rgb.r,max(rgb.g,rgb.b)),low=min(rgb.r,min(rgb.g,rgb.b));\n      vec3 cmy=(top-rgb)/max(top,.001);\n      float a=0.;vec3 col=vec3(1.);\n      lay(col,a,vec3(top),disc(local,c,side*.48*sqrt(tone*low/max(top,.001))));\n      lay(col,a,vec3(0.,1.,1.),disc(local,uPitch*vec2(.36,.36),side*.48*sqrt(tone*cmy.x)));\n      lay(col,a,vec3(1.,0.,1.),disc(local,uPitch*vec2(.64,.36),side*.48*sqrt(tone*cmy.y)));\n      lay(col,a,vec3(1.,1.,0.),disc(local,uPitch*vec2(.5,.66),side*.48*sqrt(tone*cmy.z)));\n      rgb=col;coverage=a;\n    } else if(uMark==11||uMark==16){\n      // Stipple and pointillism: four jittered marks a cell, their size following the tone.\n      coverage=0.;vec3 col=rgb;\n      for(int m=0;m<4;m++){\n        vec2 o=vec2(float(m%2),float(m/2));\n        float j=hash(cell*2.+o+SEED),jy=hash(cell+o*11.+SEED+1.);\n        vec2 at=((o+.5)/2.+(vec2(j,jy)-.5)*ROUGH*.28)*uPitch;\n        float r=min(min(min(at.x,uPitch.x-at.x),min(at.y,uPitch.y-at.y)),side*min(.245,.21*sqrt(tone)*(1.-ROUGH*j*.35)));\n        float k=uMark==11?disc(local,at,r):ellipse(local,at,vec2(r,r*.64),j*3.14159);\n        if(uMark==16&&k>coverage)col=uSourceColor>.5?clamp(rgb+(j-.5)*ROUGH*.25*vec3(1.,-.4,-1.),0.,1.):rgb*(1.+(j-.5)*ROUGH*.5);\n        coverage=max(coverage,k);\n      }\n      rgb=col;\n    } else if(uMark==12||uMark==13){\n      // Engraving and crosshatch: parallel cuts whose weight follows the tone; crossings join only in the darker tones.\n      float cv=tone*(1.-ROUGH*grain*.3),px=uPitch.y,P=uLine.x,W=uLine.y*.72*P;\n      coverage=cuts(w,DIR,P,min(.94*P,W*cv),px);\n      if(uMark==13){\n        coverage=max(coverage,cuts(w,vec2(-DIR.y,DIR.x),P,min(.94*P,W*max(0.,cv*1.5-.3)),px)*step(.2,cv));\n        coverage=max(coverage,cuts(w,normalize(DIR+vec2(-DIR.y,DIR.x)),P,min(.94*P,W*max(0.,cv*2.-1.2)),px)*step(.6,cv));\n      }\n      // Sparkle: now and then a lit cell catches a small bright square, picked afresh a few times a second.\n      if(uLine.z>0.&&tone>.2&&hash(cell*1.7+uInlay.z*.53)<uLine.z){float sq=max(1.,floor(side*.3+.5));vec2 lo=floor(c-sq*.5);float k=box(p,lo,lo+sq);coverage=max(coverage,k);rgb=mix(rgb,vec3(1.),k*.6);}\n    } else if(uMark==14){\n      // Woodblock: broad carved bands in five stepped weights, their edges wavering along the grain.\n      float cv=ceil(tone*(1.-ROUGH*grain*.3)*5.)/5.,width=min(.94,.72*cv);\n      float proj=dot(vec2(-DIR.y,DIR.x),w),line=floor(proj+.5),along=dot(DIR,w);\n      float cut=sin(along*5.3+line*1.9+SEED)*.5+sin(along*13.1+line)*.25;\n      coverage=cover((abs(proj-line)-width*.5*(1.+ROUGH*cut*.5))*uPitch.y);\n    } else if(uMark==15){\n      // Risograph: two offset screens, the main ink and the coral second ink, misregistered along the screen angle.\n      float split=uSourceColor>.5?clamp(.5+(rgb.r-rgb.b)*.5,0.,1.):.5,r=side*min(.48,.44*sqrt(tone));\n      float a=0.;vec3 col=rgb;\n      lay(col,a,rgb,disc(local,c,r*sqrt(.35+(1.-split)*.65)));\n      lay(col,a,SECOND,disc(local,c+DIR*.2*.38*side,r*sqrt(.3+split*.7)*(1.-ROUGH*hash(cell+SEED+13.)*.3)));\n      rgb=col;coverage=a;\n    } else coverage=0.;\n  }\n  return vec4(rgb*coverage+under.rgb*(1.-coverage),coverage+under.a*(1.-coverage));\n}\nvoid main(){\n  vec2 frag=vec2(gl_FragCoord.x,uResolution.y-gl_FragCoord.y);\n  if(uPost2.y>0.){\n    // Curvature: the picture bows outward as on a tube, normalised so its corners stay near the frame; outside it is empty.\n    vec2 q=frag/uResolution-.5;\n    float k=uPost2.y*.5;\n    q=q*(1.+k*dot(q,q)*vec2(1.,1.))/(1.+k*.5);\n    frag=(q+.5)*uResolution;\n    if(frag.x<0.||frag.y<0.||frag.x>=uResolution.x||frag.y>=uResolution.y){outColor=vec4(0.);return;}\n  }\n  vec4 c=drawAt(frag);\n  if(uPost2.x>0.){\n    // Chromatic split: red and blue drawn a little apart, more toward the edges.\n    vec2 q=frag/uResolution-.5,d=q*dot(q,q)*uPost2.x*uResolution.y*.08+normalize(q+1e-5)*uPost2.x*1.5;\n    vec4 r=drawAt(clamp(frag+d,vec2(0.),uResolution-1.)),b=drawAt(clamp(frag-d,vec2(0.),uResolution-1.));\n    c=vec4(r.r,c.g,b.b,max(c.a,max(r.a,b.a)));\n  }\n  if(uPost.x>0.){\n    // Bloom: the cells\' light, blurred through its mip chain at two radii, laid over in screen-like fashion.\n    vec2 uv=frag/uPitch/vec2(textureSize(uGlow,0));\n    float l=log2(max(uPost.y,.5));\n    vec3 g=textureLod(uGlow,uv,l).rgb*.55+textureLod(uGlow,uv,l+1.5).rgb*.45;\n    vec3 add=g*uPost.x;\n    c.rgb=c.rgb+add*(1.-c.rgb*.5);\n    c.a=max(c.a,min(1.,max(add.r,max(add.g,add.b))));\n  }\n  if(uPost.z>0.){\n    // Scanlines: two thin dark bands a text row, as on a tube.\n    float s=.5-.5*cos(frag.y*6.2831853*uPost2.w/uPitch.y);\n    c.rgb*=1.-uPost.z*.45*s;\n  }\n  if(uPost.w>0.){\n    // Film grain, new each frame, in the drawn light only so a transparent ground stays clear.\n    float n=hash(floor(frag)+fract(uPost2.z*7.13)*vec2(91.7,37.3))-.5;\n    c.rgb=clamp(c.rgb+n*uPost.w*.22*c.a,0.,1.);\n  }\n  outColor=c;\n}`,xo=new Map;function fr(e,t=!1){let n=`${e}${t?"p":""}`,a=xo.get(n);return a||(a=Vi.replace("uniform int uMark;",`const int uMark=${e};`),t||(a=a.replace("uniform vec4 uPost, uPost2;","const vec4 uPost=vec4(0.), uPost2=vec4(0.,0.,0.,2.);")),xo.set(n,a)),a}var yt=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nuniform vec2 uTexel;\nout vec4 outColor;\nvec2 here(){return gl_FragCoord.xy*uTexel;}\n`,ji=yt+`\nuniform sampler2D uVelocity;\nuniform vec2 uFrom, uTo, uForce;\nuniform float uAspect, uRadius;\nfloat segment(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-8),0.,1.);return length(pa-ba*h);}\nvoid main(){\n  vec2 uv=here(),scale=vec2(uAspect,1.);\n  float d=segment(uv*scale,uFrom*scale,uTo*scale);\n  outColor=vec4(texture(uVelocity,uv).xy+uForce*exp(-d*d/(uRadius*uRadius)),0.,1.);\n}`,$i=yt+`\nuniform sampler2D uVelocity;\nvoid main(){\n  vec2 uv=here();\n  float l=texture(uVelocity,uv-vec2(uTexel.x,0.)).y,r=texture(uVelocity,uv+vec2(uTexel.x,0.)).y;\n  float t=texture(uVelocity,uv+vec2(0.,uTexel.y)).x,b=texture(uVelocity,uv-vec2(0.,uTexel.y)).x;\n  outColor=vec4(.5*(r-l-t+b),0.,0.,1.);\n}`,Ki=yt+`\nuniform sampler2D uVelocity, uCurl;\nuniform float uStrength, uDt;\nvoid main(){\n  vec2 uv=here();\n  float l=texture(uCurl,uv-vec2(uTexel.x,0.)).x,r=texture(uCurl,uv+vec2(uTexel.x,0.)).x;\n  float t=texture(uCurl,uv+vec2(0.,uTexel.y)).x,b=texture(uCurl,uv-vec2(0.,uTexel.y)).x,c=texture(uCurl,uv).x;\n  vec2 force=.5*vec2(abs(t)-abs(b),abs(r)-abs(l));\n  force=force/(length(force)+1e-4)*uStrength*c;\n  force.y=-force.y;\n  outColor=vec4(clamp(texture(uVelocity,uv).xy+force*uDt,-1000.,1000.),0.,1.);\n}`,Yi=yt+`\nuniform sampler2D uVelocity;\nvoid main(){\n  vec2 uv=here(),c=texture(uVelocity,uv).xy;\n  float l=texture(uVelocity,uv-vec2(uTexel.x,0.)).x,r=texture(uVelocity,uv+vec2(uTexel.x,0.)).x;\n  float t=texture(uVelocity,uv+vec2(0.,uTexel.y)).y,b=texture(uVelocity,uv-vec2(0.,uTexel.y)).y;\n  if(uv.x-uTexel.x<0.)l=-c.x;\n  if(uv.x+uTexel.x>1.)r=-c.x;\n  if(uv.y+uTexel.y>1.)t=-c.y;\n  if(uv.y-uTexel.y<0.)b=-c.y;\n  outColor=vec4(.5*(r-l+t-b),0.,0.,1.);\n}`,Qi=yt+`\nuniform sampler2D uSource;\nuniform float uAmount;\nvoid main(){outColor=vec4(texture(uSource,here()).x*uAmount,0.,0.,1.);}`,Zi=yt+`\nuniform sampler2D uPressure, uDivergence;\nvoid main(){\n  vec2 uv=here();\n  float l=texture(uPressure,uv-vec2(uTexel.x,0.)).x,r=texture(uPressure,uv+vec2(uTexel.x,0.)).x;\n  float t=texture(uPressure,uv+vec2(0.,uTexel.y)).x,b=texture(uPressure,uv-vec2(0.,uTexel.y)).x;\n  outColor=vec4((l+r+b+t-texture(uDivergence,uv).x)*.25,0.,0.,1.);\n}`,Ji=yt+`\nuniform sampler2D uPressure, uVelocity;\nvoid main(){\n  vec2 uv=here();\n  float l=texture(uPressure,uv-vec2(uTexel.x,0.)).x,r=texture(uPressure,uv+vec2(uTexel.x,0.)).x;\n  float t=texture(uPressure,uv+vec2(0.,uTexel.y)).x,b=texture(uPressure,uv-vec2(0.,uTexel.y)).x;\n  outColor=vec4(texture(uVelocity,uv).xy-vec2(r-l,t-b),0.,1.);\n}`,el=yt+`\nuniform sampler2D uVelocity;\nuniform float uDt, uDissipation;\nvoid main(){\n  vec2 uv=here();\n  vec2 back=uv-uDt*texture(uVelocity,uv).xy*uTexel;\n  outColor=vec4(texture(uVelocity,back).xy/(1.+uDissipation*uDt),0.,1.);\n}`,tl=20;function To(e,t,n){let a={splat:t(ji),curl:t($i),vorticity:t(Ki),divergence:t(Yi),fade:t(Qi),pressure:t(Zi),gradient:t(Ji),advect:t(el)},i=Object.values(a),l=0,c=0,o=[],f=[],d=null,m=null,g=A=>{let r=e.createTexture();e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,A),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,A),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,l,c,0,e.RGBA,e.HALF_FLOAT,null);let E=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,E),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE?(e.deleteFramebuffer(E),e.deleteTexture(r),null):(e.viewport(0,0,l,c),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),{texture:r,buffer:E})},w=A=>{A&&(e.deleteTexture(A.texture),e.deleteFramebuffer(A.buffer))},T=()=>{[...o,...f,d,m].forEach(w),o=[],f=[],d=m=null},M=(A,r)=>{let E=A.locations;return e.useProgram(A.program),e.bindFramebuffer(e.FRAMEBUFFER,r.buffer),e.uniform2f(E.uTexel,1/l,1/c),E},x=(A,r,E,L)=>{e.activeTexture(e.TEXTURE0+E),e.bindTexture(e.TEXTURE_2D,L),e.uniform1i(A[r],E)},F=()=>e.drawArrays(e.TRIANGLES,0,3),v=A=>{let r=A[0];A[0]=A[1],A[1]=r};return{resize(A,r){T(),l=A,c=r;let E=[g(e.LINEAR),g(e.LINEAR),g(e.NEAREST),g(e.NEAREST),g(e.NEAREST),g(e.NEAREST)];return e.bindFramebuffer(e.FRAMEBUFFER,null),E.some(L=>!L)?(E.forEach(w),!1):(o=[E[0],E[1]],f=[E[2],E[3]],d=E[4],m=E[5],!0)},ready(){return i.every(n)},step(A,r){if(!o.length||!d||!m)return;e.viewport(0,0,l,c);let E;A&&(E=M(a.splat,o[1]),x(E,"uVelocity",0,o[0].texture),e.uniform2f(E.uFrom,A.from[0],A.from[1]),e.uniform2f(E.uTo,A.to[0],A.to[1]),e.uniform2f(E.uForce,A.force[0],A.force[1]),e.uniform1f(E.uAspect,r.aspect),e.uniform1f(E.uRadius,r.radius),F(),v(o)),r.curl>0&&(E=M(a.curl,m),x(E,"uVelocity",0,o[0].texture),F(),E=M(a.vorticity,o[1]),x(E,"uVelocity",0,o[0].texture),x(E,"uCurl",1,m.texture),e.uniform1f(E.uStrength,r.curl),e.uniform1f(E.uDt,r.dt),F(),v(o)),E=M(a.divergence,d),x(E,"uVelocity",0,o[0].texture),F(),E=M(a.fade,f[1]),x(E,"uSource",0,f[0].texture),e.uniform1f(E.uAmount,.8),F(),v(f);for(let L=0;L<tl;L++)E=M(a.pressure,f[1]),x(E,"uPressure",0,f[0].texture),x(E,"uDivergence",1,d.texture),F(),v(f);E=M(a.gradient,o[1]),x(E,"uPressure",0,f[0].texture),x(E,"uVelocity",1,o[0].texture),F(),v(o),E=M(a.advect,o[1]),x(E,"uVelocity",0,o[0].texture),e.uniform1f(E.uDt,r.dt),e.uniform1f(E.uDissipation,r.dissipation),F(),v(o),e.bindFramebuffer(e.FRAMEBUFFER,null)},get velocity(){return o[0]?.texture??null},get size(){return[l,c]},release:T,dispose(){T(),i.forEach(({program:A})=>e.deleteProgram(A))}}}function Hr(e,t,n){let a=0;for(;Math.max(e>>a,t>>a)>n&&e>>a+1>=1&&t>>a+1>=1;)a++;return{level:a,width:Math.max(1,e>>a),height:Math.max(1,t>>a)}}function Fo(e){let t=null,n=null,a=null,i=0,l=0,c=0,o=!1,f=null,d=-1;return{get pending(){return!!a},request(m,g,w,T){if(a||o||!g||!w)return!1;let M=Hr(g,w,T);try{t??(t=e.createFramebuffer()),n??(n=e.createBuffer());let x=e.getParameter(e.FRAMEBUFFER_BINDING);if(e.bindFramebuffer(e.FRAMEBUFFER,t),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,m,M.level),f!==m||d!==M.level){if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)return e.bindFramebuffer(e.FRAMEBUFFER,x),o=!0,!1;f=m,d=M.level}let F=M.width*M.height*4;return e.bindBuffer(e.PIXEL_PACK_BUFFER,n),F!==i&&(e.bufferData(e.PIXEL_PACK_BUFFER,F,e.STREAM_READ),i=F),e.pixelStorei(e.PACK_ALIGNMENT,4),e.readPixels(0,0,M.width,M.height,e.RGBA,e.UNSIGNED_BYTE,0),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,x),a=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush(),l=M.width,c=M.height,!!a}catch{return o=!0,!1}},poll(){if(!a)return null;let m=e.clientWaitSync(a,0,0);if(m!==e.ALREADY_SIGNALED&&m!==e.CONDITION_SATISFIED)return m===e.WAIT_FAILED&&(e.deleteSync(a),a=null,o=!0),null;e.deleteSync(a),a=null;let g=new Uint8Array(l*c*4);return e.bindBuffer(e.PIXEL_PACK_BUFFER,n),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,g),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),{data:g,width:l,height:c}},dispose(){a&&e.deleteSync(a),t&&e.deleteFramebuffer(t),n&&e.deleteBuffer(n),a=t=n=null}}}var rl=`#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`,wo=`#version 300 es\nprecision highp float;\nprecision highp int;\nuniform sampler2D uSource;\nuniform int uLevel;\nfloat lum(vec3 c){ return dot(c,vec3(.2126,.7152,.0722)); }\n`,nl=`#version 300 es\nprecision highp float;\nprecision highp int;\nuniform sampler2D uSource;\nuniform int uLevel, uWidth;\nvoid main(){\n  vec4 c=texelFetch(uSource,ivec2(gl_VertexID%uWidth,gl_VertexID/uWidth),uLevel);\n  float bin=floor(dot(c.rgb,vec3(.2126,.7152,.0722))*255.+.5);\n  gl_Position=c.a*255.<8.?vec4(2.,2.,0.,1.):vec4((bin+.5)/128.-1.,0.,0.,1.);\n  gl_PointSize=1.;\n}`,al=`#version 300 es\nprecision highp float;\nout vec4 o;\nvoid main(){ o=vec4(1.); }`,ol=`#version 300 es\nprecision highp float;\nuniform sampler2D uHistogram;\nout vec4 o;\nvoid main(){\n  float count=0.;\n  for(int v=0;v<256;v++)count+=texelFetch(uHistogram,ivec2(v,0),0).r;\n  if(count<.5){o=vec4(0.,1.,0.,1.);return;}\n  float low=1.,high=1.,seen=0.;bool lowFound=false;\n  for(int v=0;v<256;v++){\n    seen+=texelFetch(uHistogram,ivec2(v,0),0).r;\n    if(!lowFound&&seen>=count*.02){low=float(v)/255.;lowFound=true;}\n    if(seen>=count*.98){high=float(v)/255.;break;}\n  }\n  o=high-low<.08?vec4(0.,1.,0.,1.):vec4(low,high,0.,1.);\n}`,il=`${wo}\nuniform ivec2 uSize;\nout vec4 o;\nvoid main(){\n  int ring=max(1,int(floor(float(min(uSize.x,uSize.y))*.03+.5)));\n  float clear=0.,sum=0.,square=0.,count=0.;\n  for(int y=0;y<128;y++){\n    if(y>=uSize.y)break;\n    for(int x=0;x<128;x++){\n      if(x>=uSize.x)break;\n      vec4 c=texelFetch(uSource,ivec2(x,y),uLevel);\n      if(c.a*255.<249.5)clear+=1.;\n      if(x>=ring&&y>=ring&&x<uSize.x-ring&&y<uSize.y-ring)continue;\n      float l=lum(c.rgb);sum+=l;square+=l*l;count+=1.;\n    }\n  }\n  float ground=sum/max(1.,count);\n  o=vec4(clear/float(uSize.x*uSize.y),ground,sqrt(max(0.,square/max(1.,count)-ground*ground)),1.);\n}`,ll=`${wo}\nuniform sampler2D uStats;\nout vec4 o;\nvoid main(){\n  vec4 stats=texelFetch(uStats,ivec2(0),0);\n  vec4 c=texelFetch(uSource,ivec2(gl_FragCoord.xy),uLevel);\n  if(stats.x>.01){o=vec4(0.,0.,0.,c.a);return;}\n  if(stats.z>=.07){o=vec4(1.,0.,0.,1.);return;}\n  float t=clamp((abs(lum(c.rgb)-stats.y)-.035)/.12,0.,1.);\n  o=vec4(0.,0.,0.,t*t*(3.-2.*t));\n}`,sl=`#version 300 es\nprecision highp float;\nprecision highp int;\nuniform sampler2D uImage;\nuniform ivec2 uStep;\nuniform int uRadius;\nout vec4 o;\nvoid main(){\n  ivec2 at=ivec2(gl_FragCoord.xy),last=textureSize(uImage,0)-1;\n  float sum=0.,total=0.;\n  for(int k=-16;k<=16;k++){\n    if(k<-2*uRadius||k>2*uRadius)continue;\n    float w=float(2*uRadius+1-abs(k));\n    sum+=texelFetch(uImage,clamp(at+uStep*k,ivec2(0),last),0).a*w;total+=w;\n  }\n  o=vec4(texelFetch(uImage,at,0).r,0.,0.,sum/total);\n}`,Qn=new WeakMap,ko=e=>{Qn.delete(e)};function Ao(e){if(!e.getExtension("EXT_color_buffer_float")||!e.getExtension("EXT_float_blend"))return null;let t=(v,A=rl)=>{let r=(re,J)=>{let ne=e.createShader(re);return e.shaderSource(ne,J),e.compileShader(ne),ne},E=e.createProgram(),L=r(e.VERTEX_SHADER,A),Y=r(e.FRAGMENT_SHADER,v);if(e.attachShader(E,L),e.attachShader(E,Y),e.linkProgram(E),e.deleteShader(L),e.deleteShader(Y),!e.getProgramParameter(E,e.LINK_STATUS))return e.deleteProgram(E),null;let Q=new Map;return{program:E,at:re=>(Q.has(re)||Q.set(re,e.getUniformLocation(E,re)),Q.get(re))}},n=Qn.get(e);n||Qn.set(e,n=new Map);let a=n,i=(v,A)=>{let r=a.get(v);if(r)return r;let E=A();if(!E)throw new Error("The glyph field could not build its GPU measure.");return a.set(v,E),E},l=[],c=(v,A,r,E)=>{let L=e.createTexture(),Y=e.createFramebuffer();e.bindTexture(e.TEXTURE_2D,L);for(let[re,J]of[[e.TEXTURE_MIN_FILTER,E],[e.TEXTURE_MAG_FILTER,E],[e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE],[e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE]])e.texParameteri(e.TEXTURE_2D,re,J);let Q={texture:L,buffer:Y,width:0,height:0,format:v,type:A,base:r};return l.push(Q),Q},o=(v,A,r)=>{let E=v;v.width===A&&v.height===r||(v.width=A,v.height=r,e.bindTexture(e.TEXTURE_2D,v.texture),e.texImage2D(e.TEXTURE_2D,0,E.format,A,r,0,E.base,E.type,null),e.bindFramebuffer(e.FRAMEBUFFER,v.buffer),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,v.texture,0))},f=null,d=null,m=null,g=null,w=null,T=null,M=e.createVertexArray(),x=(v,A)=>{e.bindFramebuffer(e.FRAMEBUFFER,A.buffer),e.viewport(0,0,A.width,A.height),e.useProgram(v.program)},F=(v,A,r)=>{e.activeTexture(e.TEXTURE11),e.bindTexture(e.TEXTURE_2D,v),e.uniform1i(A.at(r),11)};return{get levels(){return d?.texture??null},get scope(){return T?.texture??null},measureLevels(v,A,r){let E=Hr(A,r,128),L=i("histogram",()=>t(al,nl)),Y=i("levels",()=>t(ol));f??(f=c(e.R32F,e.FLOAT,e.RED,e.NEAREST)),d??(d=c(e.RGBA32F,e.FLOAT,e.RGBA,e.NEAREST)),o(f,256,1),o(d,1,1),x(L,f),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),F(v,L,"uSource"),e.uniform1i(L.at("uLevel"),E.level),e.uniform1i(L.at("uWidth"),E.width),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),e.bindVertexArray(M),e.drawArrays(e.POINTS,0,E.width*E.height),e.disable(e.BLEND),x(Y,d),F(f.texture,Y,"uHistogram"),e.drawArrays(e.TRIANGLES,0,3)},measureScope(v,A,r){let E=Hr(A,r,128),L=Math.min(128,E.width),Y=Math.min(128,E.height),Q=i("stats",()=>t(il)),re=i("subject",()=>t(ll)),J=i("blur",()=>t(sl));m??(m=c(e.RGBA32F,e.FLOAT,e.RGBA,e.NEAREST)),g??(g=c(e.RGBA8,e.UNSIGNED_BYTE,e.RGBA,e.NEAREST)),w??(w=c(e.RGBA8,e.UNSIGNED_BYTE,e.RGBA,e.NEAREST)),T??(T=c(e.RGBA8,e.UNSIGNED_BYTE,e.RGBA,e.LINEAR)),o(m,1,1),o(g,L,Y),o(w,L,Y),o(T,L,Y),e.bindVertexArray(M),x(Q,m),F(v,Q,"uSource"),e.uniform1i(Q.at("uLevel"),E.level),e.uniform2i(Q.at("uSize"),L,Y),e.drawArrays(e.TRIANGLES,0,3),x(re,g),F(v,re,"uSource"),e.uniform1i(re.at("uLevel"),E.level),e.activeTexture(e.TEXTURE12),e.bindTexture(e.TEXTURE_2D,m.texture),e.uniform1i(re.at("uStats"),12),e.drawArrays(e.TRIANGLES,0,3);let ne=Math.min(8,Math.max(1,Math.round(Math.min(L,Y)*.02)));x(J,w),F(g.texture,J,"uImage"),e.uniform2i(J.at("uStep"),1,0),e.uniform1i(J.at("uRadius"),ne),e.drawArrays(e.TRIANGLES,0,3),x(J,T),F(w.texture,J,"uImage"),e.uniform2i(J.at("uStep"),0,1),e.drawArrays(e.TRIANGLES,0,3)},dispose(){for(let v of l)e.deleteTexture(v.texture),e.deleteFramebuffer(v.buffer);M&&e.deleteVertexArray(M),l.length=0,f=d=m=g=w=T=null}}}var cl=`#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`,Yt=new Set,Ro=new Set,Et=0,ra=0,So=null,Vr=120,No=new Float64Array(Vr),Qt=0,Ho=(e=Qt)=>{let t=Math.min(e,Qt),n=new Array(t);for(let a=0;a<t;a++)n[a]=No[(pr-t+a)%Vr];return n},Kt=0,pr=0,mr=1,Xr=0,Lo=0;function ul(e){Et=0,Kt&&e>Kt&&(No[pr%Vr]=e-Kt,pr++,Qt<Vr&&Qt++),Kt=e,ra=performance.now();let t=Yt;Yt=Ro,Ro=t;for(let a of t)try{a(e)}catch(i){typeof console<"u"&&console.error(i)}t.clear(),Mt?.endFrame(e);let n=performance.now()-ra;if(Xr=Xr*.9+n*.1,e-Lo>500){Lo=e;let a=zo(),i=!!Mt?.overloaded;(Xr>a*.5||i)&&mr<3?mr++:Xr<a*.2&&!i&&mr>1&&mr--}Yt.size||(Kt=0)}var Xo=()=>mr;function aa(e){Yt.add(e),Et&&So!==requestAnimationFrame&&(Et=0),Et||(So=requestAnimationFrame,Et=requestAnimationFrame(ul))}function oa(e){Yt.delete(e),!Yt.size&&Et&&(cancelAnimationFrame(Et),Et=0,Kt=0)}var Co=1e3/60,_o=-1/0;function zo(){if(Qt<20)return 1e3/60;if(pr-_o<15)return Co;_o=pr;let e=Ho().sort((t,n)=>t-n);return Co=Math.min(1e3/60,Math.max(1e3/360,e[Math.floor(e.length*.2)]))}var gr=new Set,ia=new Set,la=new Set,qo=new Set,sa=new Set,Zn=!1,Po=null,Jn=null,ea=null,zr=null,Do=e=>{let t=null;for(let n of gr){if(n.target===window){(!n.near||n.near()||n.inside)&&n.move(e);continue}t??(t=e.composedPath()),t.includes(n.target)?(n.inside=!0,n.move(e)):n.inside&&(n.inside=!1,n.leave())}},fl=()=>{for(let e of gr)e.inside=!1,e.leave()},hl=()=>{for(let e of[...ia])e()},dl=()=>{for(let e of[...la])e()},Go=()=>{for(let e of[...qo])e()},ml=e=>{for(let t of[...sa])t(e)},pl=()=>typeof document>"u"?void 0:document.fonts;function Io(){let e=gr.size+ia.size+la.size+qo.size+sa.size>0;if(typeof document>"u"||(Po!==document&&(Zn=!1,Po=document,Jn=ea=null,zr=null),e===Zn))return;Zn=e;let t=e?"addEventListener":"removeEventListener";if(typeof window<"u"&&(window[t]?.("pointermove",Do,{capture:!0,passive:!0}),window[t]?.("pointerdown",Do,{capture:!0,passive:!0})),document[t]?.("pointerleave",fl),document[t]?.("visibilitychange",hl),pl()?.[t]?.("loadingdone",ml),Jn??(Jn=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):null),ea??(ea=typeof matchMedia=="function"?matchMedia("(prefers-color-scheme: dark)"):null),Jn?.[t]?.("change",dl),ea?.[t]?.("change",Go),e){zr??(zr=typeof MutationObserver=="function"?new MutationObserver(Go):null);for(let n of[document.documentElement,document.body])n&&zr?.observe(n,{attributes:!0,attributeFilter:["class","data-theme","data-mode","style"]})}else zr?.disconnect()}var br=(e,t)=>(e.add(t),Io(),()=>{e.delete(t)&&Io()});function Vo(e){let t=e.target;if(typeof window>"u"||t===window||typeof document>"u")return br(gr,e);let n=t,a=n.getRootNode?.();if(n.ownerDocument===document&&(!a||a===document))return br(gr,e);let i=e.move,l=()=>e.leave();return n.addEventListener("pointermove",i,{passive:!0}),n.addEventListener("pointerdown",i,{passive:!0}),n.addEventListener("pointerleave",l),()=>{n.removeEventListener("pointermove",i),n.removeEventListener("pointerdown",i),n.removeEventListener("pointerleave",l)}}var jo=e=>br(ia,e),$o=e=>br(la,e);var Ko=e=>br(sa,e),hr=new Map,dr=null,ta=new Map,Yo=e=>t=>{for(let n of t)for(let a of[...e.get(n.target)??[]])a(n)},Qo=(e,t,n)=>{let a=e.get(t);return a?(a.add(n),!1):(e.set(t,new Set([n])),!0)},Zo=(e,t,n)=>{let a=e.get(t);return!a?.delete(n)||a.size?!1:(e.delete(t),!0)};function jr(e,t){return typeof ResizeObserver!="function"?()=>{}:(dr??(dr=new ResizeObserver(Yo(hr))),Qo(hr,e,t)?dr.observe(e):queueMicrotask(()=>{hr.get(e)?.has(t)&&t({target:e})}),()=>{Zo(hr,e,t)&&dr?.unobserve(e),hr.size||(dr?.disconnect(),dr=null)})}function Jo(e,t,n){if(typeof IntersectionObserver!="function")return()=>{};let a=ta.get(t);if(!a){let c=new Map;a={observer:new IntersectionObserver(Yo(c),{rootMargin:t}),watch:c},ta.set(t,a)}let{observer:i,watch:l}=a;return Qo(l,e,n)||i.unobserve(e),i.observe(e),()=>{Zo(l,e,n)&&i.unobserve(e),l.size||(i.disconnect(),ta.delete(t))}}var Uo=new WeakMap;function ca(e){let t=Uo.get(e);if(t)return t;let n={activeTexture:e.activeTexture.bind(e),bindTexture:e.bindTexture.bind(e),deleteTexture:e.deleteTexture.bind(e),useProgram:e.useProgram.bind(e),deleteProgram:e.deleteProgram.bind(e),bindFramebuffer:e.bindFramebuffer.bind(e),deleteFramebuffer:e.deleteFramebuffer.bind(e),viewport:e.viewport.bind(e),pixelStorei:e.pixelStorei.bind(e)},a=e.TEXTURE0,i=e.TEXTURE_2D,l=e.FRAMEBUFFER,c=[],o=-1,f,d,m="",g=new Map,w=()=>{c.length=0,o=-1,f=void 0,d=void 0,m="",g.clear()},T=e;return T.activeTexture=M=>{let x=M-a;x!==o&&(o=x,n.activeTexture(M))},T.bindTexture=(M,x)=>{if(M===i&&o>=0){if(c[o]===x)return;c[o]=x}else M===i&&(c.length=0);n.bindTexture(M,x)},T.deleteTexture=M=>{for(let x=0;x<c.length;x++)c[x]===M&&(c[x]=void 0);n.deleteTexture(M)},T.useProgram=M=>{M!==f&&(f=M,n.useProgram(M))},T.deleteProgram=M=>{M===f&&(f=void 0),n.deleteProgram(M)},T.bindFramebuffer=(M,x)=>{if(M===l){if(x===d)return;d=x}else d=void 0;n.bindFramebuffer(M,x)},T.deleteFramebuffer=M=>{M===d&&(d=void 0),n.deleteFramebuffer(M)},T.pixelStorei=(M,x)=>{g.get(M)!==x&&(g.set(M,x),n.pixelStorei(M,x))},T.viewport=(M,x,F,v)=>{let A=`${M},${x},${F},${v}`;A!==m&&(m=A,n.viewport(M,x,F,v))},Uo.set(e,w),w}var gl=3e3,Oo=256*1024*1024,bl=32,qr=[1,.85,.7,.58,.5],xr=class{constructor(t,n){this.gl=t;this.onChange=n;this.level=0;this.overloaded=!1;this.queries=[];this.open=null;this.drew=!1;this.gpuMs=[];this.cpuMs=[];this.changedAt=0;this.checkedAt=-1/0;this.frameNo=0;this.timer=t.getExtension("EXT_disjoint_timer_query_webgl2")}begin(){if(!this.drew&&(this.drew=!0,this.timer&&!this.open&&this.queries.length<4&&(this.frameNo++&7)===0)){let t=this.gl.createQuery();t&&(this.gl.beginQuery(this.timer.TIME_ELAPSED_EXT,t),this.open=t)}}end(t,n){let a=this.gl,i=this.timer;if(this.drew&&(this.cpuMs.push(n),this.cpuMs.length>60&&this.cpuMs.shift(),i&&this.open&&(a.endQuery(i.TIME_ELAPSED_EXT),this.queries.push({query:this.open,frame:t}),this.open=null)),this.drew=!1,i&&this.queries.length&&a.getQueryParameter(this.queries[0].query,a.QUERY_RESULT_AVAILABLE)){let l=a.getParameter(i.GPU_DISJOINT_EXT);for(;this.queries.length&&a.getQueryParameter(this.queries[0].query,a.QUERY_RESULT_AVAILABLE);){let{query:c}=this.queries.shift();l||(this.gpuMs.push(a.getQueryParameter(c,a.QUERY_RESULT)/1e6),this.gpuMs.length>60&&this.gpuMs.shift()),a.deleteQuery(c)}}this.adapt(t)}skip(){this.drew=!1}reset(){this.queries=[],this.open=null,this.gpuMs=[],this.cpuMs=[]}adapt(t){if(t-this.checkedAt<250)return;this.checkedAt=t;let n=zo(),a=this.gpuMs.length>=5&&Math.min(...this.gpuMs.slice(-5))>n*1.5,i=this.gpuMs.length>=10||a?this.gpuMs:null,l;if(i)l=i.slice().sort((o,f)=>o-f)[Math.floor(i.length*.75)]/n;else{if(Qt<30||this.cpuMs.length<10)return;let o=Ho(30).sort((d,m)=>d-m),f=this.cpuMs.slice().sort((d,m)=>d-m)[this.cpuMs.length>>1];l=o[Math.floor(o.length*.75)]/n>1.6&&f<n*.5?1:.5}if(this.overloaded=l>.8&&this.atMinimum,t-this.changedAt<(l>.8?800:4e3))return;let c=this.level;l>2?c=qr.length-1:l>.8&&c<qr.length-1?c++:l<.3&&c>0&&c--,c!==this.level&&(this.level=c,this.changedAt=t,this.gpuMs=[],this.cpuMs=[],this.onChange())}get scale(){return qr[this.level]}get atMinimum(){return this.level===qr.length-1}},na=class{constructor(){this.lost=!1;this.programs=new Map;this.atlases=new Map;this.vertex=null;this.vao=null;this.clients=new Set;this.parallel=null;this.lostTimer=0;this.renderer="";this.forgetState=()=>{};this.onLost=t=>{t.preventDefault(),this.lost=!0,this.forgetState(),this.reset();for(let n of[...this.clients])n.lost();clearTimeout(this.lostTimer),this.lostTimer=setTimeout(()=>{if(this.lost){this.canvas.removeEventListener?.("webglcontextlost",this.onLost),this.canvas.removeEventListener?.("webglcontextrestored",this.onRestored);try{this.create()}catch{return}this.restored()}},1e3)};this.onRestored=()=>{clearTimeout(this.lostTimer),this.lost=!1,this.forgetState(),this.restored()};this.idleTimer=0;this.create()}create(){let t=null,n=null,a={alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"};if(typeof document<"u"&&(t=document.createElement("canvas"),n=t.getContext("webgl2",a)),!n&&typeof OffscreenCanvas=="function")try{t=new OffscreenCanvas(1,1),n=t.getContext("webgl2",a)}catch{n=null}if(!n||!t)throw new Error("WebGL2 is not available for the glyph field.");this.canvas=t,this.gl=n,this.forgetState=ca(n),this.lost=!1,t.width=t.height=1,this.parallel=n.getExtension("KHR_parallel_shader_compile");let i=this.frames?.level??0;this.frames=new xr(n,()=>{for(let o of[...this.clients])o.rescale()}),this.frames.level=i;let l=n.getExtension("WEBGL_debug_renderer_info");this.renderer=String(n.getParameter(l?l.UNMASKED_RENDERER_WEBGL:n.RENDERER)??""),t.addEventListener?.("webglcontextlost",this.onLost),t.addEventListener?.("webglcontextrestored",this.onRestored);let c=!n.getExtension("EXT_color_buffer_float")&&!n.getExtension("EXT_color_buffer_half_float");this.program(Nr(c)),this.program(fr(0))}restored(){for(let t of[...this.clients])t.restored()}reset(){this.programs.clear(),this.atlases.clear(),this.vertex=null,this.vao=null,this.frames.reset()}join(t){this.clients.add(t),clearTimeout(this.idleTimer)}leave(t){if(this.clients.delete(t),this.clients.size){this.fit();return}this.lost||(this.canvas.width=this.canvas.height=1,this.frames.level=0),clearTimeout(this.idleTimer),this.idleTimer=setTimeout(()=>{this.clients.size||this.dispose()},gl)}dispose(){if(clearTimeout(this.lostTimer),this.canvas.removeEventListener?.("webglcontextlost",this.onLost),this.canvas.removeEventListener?.("webglcontextrestored",this.onRestored),!this.lost)try{this.gl.getExtension("WEBGL_lose_context")?.loseContext()}catch{}this.reset(),Mt===this&&(Mt=null)}program(t){let n=this.programs.get(t);if(n)return n;let a=this.gl,i=(f,d)=>{let m=a.createShader(f);return a.shaderSource(m,d),a.compileShader(m),m};this.vertex??(this.vertex=i(a.VERTEX_SHADER,cl));let l=a.createProgram(),c=i(a.FRAGMENT_SHADER,t);a.attachShader(l,this.vertex),a.attachShader(l,c),a.linkProgram(l);let o={program:l,locations:null,fragment:c};return this.programs.set(t,o),o}linked(t,n=!1){if(t.locations)return!0;let a=this.gl;if(!n&&this.parallel&&!a.getProgramParameter(t.program,this.parallel.COMPLETION_STATUS_KHR))return!1;if(!a.getProgramParameter(t.program,a.LINK_STATUS)){if(a.isContextLost())return!1;throw new Error(t.fragment&&a.getShaderInfoLog(t.fragment)||a.getProgramInfoLog(t.program)||"Glyph field program failed to link.")}let i={};for(let l=a.getProgramParameter(t.program,a.ACTIVE_UNIFORMS)-1;l>=0;l--){let c=a.getActiveUniform(t.program,l).name.replace(/\\[0\\]$/,"");i[c]=a.getUniformLocation(t.program,c)}return t.locations=i,!0}get canCompileInParallel(){return!!this.parallel}vertexArray(){return this.vao??(this.vao=this.gl.createVertexArray())}atlas(t,n,a){let i=this.atlases.get(t);if(i)i.refs||(this.atlases.delete(t),this.atlases.set(t,i));else{let l=this.gl,c=l.createTexture();l.bindTexture(l.TEXTURE_2D,c);for(let[o,f]of[[l.TEXTURE_MIN_FILTER,l.NEAREST],[l.TEXTURE_MAG_FILTER,l.NEAREST],[l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE],[l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE]])l.texParameteri(l.TEXTURE_2D,o,f);i={key:t,texture:c,refs:0,final:!1,users:new Set,bytes:0},this.atlases.set(t,i),this.paintAtlas(i,n)}return i.refs++,i.users.add(a),i}hasAtlas(t){return this.atlases.has(t)}paintAtlas(t,n){let a=this.gl,{image:i,final:l}=n();a.bindTexture(a.TEXTURE_2D,t.texture),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,a.RGBA,a.UNSIGNED_BYTE,i),t.bytes=i.width*i.height*4,t.final=l;for(let c of[...t.users])c()}releaseAtlas(t,n){!t||!t.users.delete(n)||--t.refs>0||this.evictAtlases()}evictAtlases(){let t=[...this.atlases.values()].filter(a=>!a.refs),n=t.length-bl;for(let a of t){if(n<=0&&!this.overBudget)break;n--,this.atlases.delete(a.key),this.lost||this.gl.deleteTexture(a.texture)}}fit(){if(this.lost)return;let t=1,n=1;for(let l of this.clients){let[c,o]=l.size();t=Math.max(t,c),n=Math.max(n,o)}let a=this.canvas,i=l=>Math.ceil(l/256)*256;a.width*a.height>i(t)*i(n)*2&&(a.width=i(t),a.height=i(n))}get bytes(){let t=this.canvas.width*this.canvas.height*4*2;for(let n of this.clients)t+=n.bytes();for(let n of this.atlases.values())t+=n.bytes;return t}get overBudget(){return this.bytes>Oo}get roomy(){return this.bytes<Oo*.85}begin(t,n){let a=this.canvas;if(a.width<t||a.height<n){let i=l=>Math.ceil(l/256)*256;a.width=Math.max(a.width,i(t)),a.height=Math.max(a.height,i(n))}this.frames.begin()}present(t,n,a){t.globalCompositeOperation="copy",t.imageSmoothingEnabled=!1,t.drawImage(this.canvas,0,this.canvas.height-a,n,a,0,0,n,a)}endFrame(t){if(this.lost){this.frames.skip();return}this.frames.end(t,performance.now()-ra)}get level(){return this.frames.level}get overloaded(){return this.frames.overloaded}get scale(){return this.frames.scale}get atMinimum(){return this.frames.atMinimum}},Mt=null,Bo=!1;function ei(){if(Mt||Bo)return Mt;try{Mt=new na}catch{Bo=!0}return Mt}var Wo=new WeakSet,ti=(e,t)=>{t?Wo.add(e):Wo.delete(e)};var xl=/^[\\u1100-\\u115f\\u2e80-\\ua4cf\\uac00-\\ud7a3\\uf900-\\ufaff\\ufe30-\\ufe4f\\uff00-\\uff60\\uffe0-\\uffe6]|^[\\u{20000}-\\u{3fffd}]/u,$r=e=>xl.test(e),ri=\'"Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", YuGothic, "Noto Sans JP", "Noto Sans CJK JP", Meiryo, sans-serif\';var Kr=class{constructor(t,n,a){this.previous=null;this.peak=0;this.width=t,this.height=n,this.span=a??Math.min(t,n);let i=t*n;this.pixels=new Uint8Array(i*4),this.signal=new Float32Array(i),this.offsetX=new Float32Array(i),this.offsetY=new Float32Array(i),this.driftX=new Float32Array(i),this.driftY=new Float32Array(i),this.u=new Float32Array(i),this.v=new Float32Array(i),this.ink=new Float32Array(i),this.a=new Float32Array(i),this.b=new Float32Array(i),this.c=new Float32Array(i),this.pressure=new Float32Array(i),this.pressureNext=new Float32Array(i),this.divergence=new Float32Array(i),this.curl=new Float32Array(i)}get active(){return this.peak>2e-4}clear(){for(let t of[this.u,this.v,this.ink,this.a,this.b,this.c,this.pressure,this.pressureNext,this.divergence,this.curl,this.signal,this.pixels,this.offsetX,this.offsetY,this.driftX,this.driftY])t.fill(0);this.previous=null,this.peak=0}leave(){this.previous=null}move(t,n,a,i=performance.now()){if(!Number.isFinite(t+n+a+i))return;t=Math.max(0,Math.min(1,t)),n=Math.max(0,Math.min(1,n)),a=Math.max(.1,Math.min(1,a));let l=this.previous;if(this.previous={x:t,y:n,time:i},!l)return;let c=(t-l.x)*(this.width-1),o=(n-l.y)*(this.height-1),f=Math.hypot(c,o);if(f<.001)return;let d=this.span,m=i>l.time?Math.max(1/240,(i-l.time)/1e3):1/60,g=Math.min(12,f/d/m),w=1-Math.exp(-g/2.2),T=d*(.022+a*.075)*(.65+w*.95),M=Math.min(128,Math.max(1,Math.ceil(f/(T*.4)))),x=f/T*(.32+w*.22)/M,F=c/f,v=o/f,A=-v,r=F,E=f*(2+w*18)/M;for(let L=0;L<M;L++){let Y=(L+.5)/M,Q=(l.x+(t-l.x)*Y)*(this.width-1),re=(l.y+(n-l.y)*Y)*(this.height-1),J=Math.max(1,Math.floor(Q-T*3)),ne=Math.min(this.width-2,Math.ceil(Q+T*3)),_=Math.max(1,Math.floor(re-T*3)),ee=Math.min(this.height-2,Math.ceil(re+T*3));for(let K=_;K<=ee;K++)for(let S=J;S<=ne;S++){let D=((S-Q)*F+(K-re)*v)/T,Z=((S-Q)*A+(K-re)*r)/T,q=Math.exp(-D*D*.65-Z*Z*1.7),C=K*this.width+S;this.ink[C]=1-(1-this.ink[C])*Math.exp(-q*x);let U=1-Z*Z*.55,H=D*Z*.7;this.u[C]=Math.max(-80,Math.min(80,this.u[C]+(F*U+A*H)*q*E)),this.v[C]=Math.max(-80,Math.min(80,this.v[C]+(v*U+r*H)*q*E))}}this.peak=1}read(t,n,a){n=Math.max(.5,Math.min(this.width-1.5,n)),a=Math.max(.5,Math.min(this.height-1.5,a));let i=n|0,l=a|0,c=n-i,o=a-l,f=l*this.width+i;return(t[f]*(1-c)+t[f+1]*c)*(1-o)+(t[f+this.width]*(1-c)+t[f+this.width+1]*c)*o}sample(t,n){return this.read(this.signal,t*(this.width-1),n*(this.height-1))}displacement(t,n,a){a[0]=this.read(this.offsetX,t*(this.width-1),n*(this.height-1)),a[1]=this.read(this.offsetY,t*(this.width-1),n*(this.height-1))}step(t){if(!this.active||!Number.isFinite(t))return;let n=Math.max(0,Math.min(.05,t)),a=this.width,i=this.height;for(;n>1e-7;){let l=Math.min(.016666666666666666,n);n-=l;let c=Math.exp(-1.9*l),o=Math.exp(-3.2*l);for(let d=1;d<i-1;d++)for(let m=1;m<a-1;m++){let g=d*a+m,w=Math.max(.5,Math.min(a-1.5,m-this.u[g]*l)),T=Math.max(.5,Math.min(i-1.5,d-this.v[g]*l)),M=w|0,x=T|0,F=w-M,v=T-x,A=x*a+M,r=(1-F)*(1-v),E=F*(1-v),L=(1-F)*v,Y=F*v;this.a[g]=(this.u[A]*r+this.u[A+1]*E+this.u[A+a]*L+this.u[A+a+1]*Y)*c,this.b[g]=(this.v[A]*r+this.v[A+1]*E+this.v[A+a]*L+this.v[A+a+1]*Y)*c,this.c[g]=(this.ink[A]*r+this.ink[A+1]*E+this.ink[A+a]*L+this.ink[A+a+1]*Y)*o}[this.u,this.a]=[this.a,this.u],[this.v,this.b]=[this.b,this.v],[this.ink,this.c]=[this.c,this.ink];for(let d=1;d<i-1;d++)for(let m=1;m<a-1;m++){let g=d*a+m;this.curl[g]=(this.v[g+1]-this.v[g-1]-this.u[g+a]+this.u[g-a])*.5}for(let d=1;d<i-1;d++)for(let m=1;m<a-1;m++){let g=d*a+m,w=Math.abs(this.curl[g+1])-Math.abs(this.curl[g-1]),T=Math.abs(this.curl[g+a])-Math.abs(this.curl[g-a]),M=Math.hypot(w,T)+1e-4,x=this.curl[g]*l*10,F=Math.hypot(this.u[g],this.v[g]);this.u[g]+=T/M*x,this.v[g]-=w/M*x;let v=Math.min(1,F/(Math.hypot(this.u[g],this.v[g])+1e-6));this.u[g]*=v,this.v[g]*=v,this.divergence[g]=-.5*(this.u[g+1]-this.u[g-1]+this.v[g+a]-this.v[g-a])}this.pressure.fill(0);for(let d=0;d<4;d++){for(let m=1;m<i-1;m++)for(let g=1;g<a-1;g++){let w=m*a+g;this.pressureNext[w]=(this.divergence[w]+this.pressure[w-1]+this.pressure[w+1]+this.pressure[w-a]+this.pressure[w+a])*.25}[this.pressure,this.pressureNext]=[this.pressureNext,this.pressure]}let f=0;for(let d=1;d<i-1;d++)for(let m=1;m<a-1;m++){let g=d*a+m;this.u[g]=Math.max(-80,Math.min(80,this.u[g]-(this.pressure[g+1]-this.pressure[g-1])*.5)),this.v[g]=Math.max(-80,Math.min(80,this.v[g]-(this.pressure[g+a]-this.pressure[g-a])*.5)),this.driftX[g]+=(this.u[g]*3.6-58*this.offsetX[g]-12*this.driftX[g])*l,this.driftY[g]+=(this.v[g]*3.6-58*this.offsetY[g]-12*this.driftY[g])*l,this.offsetX[g]=Math.max(-2,Math.min(2,this.offsetX[g]+this.driftX[g]*l)),this.offsetY[g]=Math.max(-2,Math.min(2,this.offsetY[g]+this.driftY[g]*l)),this.signal[g]=1-Math.exp(-Math.hypot(this.u[g],this.v[g])*.06-this.ink[g]*.16),f=Math.max(f,this.signal[g])}this.peak=f}if(!this.active){this.clear();return}for(let l=0;l<this.ink.length;l++){let c=Math.round(Math.min(1,this.signal[l])*65535);this.pixels[l*4]=c>>>8,this.pixels[l*4+1]=c&255,this.pixels[l*4+2]=Math.round(128+this.offsetX[l]*63.5),this.pixels[l*4+3]=Math.round(128+this.offsetY[l]*63.5)}}};var ni=e=>e==="subject"||e==="outside"?e:"all";function ye(e,t,n,a,i){if(!(i<1))for(let l=0;l<2;l++){for(let c=0;c<a;c++){let o=0,f=c*n;for(let d=-i;d<=i;d++)o+=e[f+Math.max(0,Math.min(n-1,d))];for(let d=0;d<n;d++)t[f+d]=o/(i*2+1),o+=e[f+Math.min(n-1,d+i+1)]-e[f+Math.max(0,d-i)]}for(let c=0;c<n;c++){let o=0;for(let f=-i;f<=i;f++)o+=t[Math.max(0,Math.min(a-1,f))*n+c];for(let f=0;f<a;f++)e[f*n+c]=o/(i*2+1),o+=t[Math.min(a-1,f+i+1)*n+c]-t[Math.max(0,f-i)*n+c]}}}var ua=new Float32Array(0);function Yr(e,t,n,a,i){let l=t*n,c=i&&i.width===t&&i.height===n?i:{width:t,height:n,subject:new Float32Array(l),depth:new Float32Array(l),key:"none"},{subject:o,depth:f}=c,d=0;for(let M=0;M<l;M++)e[M*4+3]<250&&d++;let m=M=>(e[M*4]*.2126+e[M*4+1]*.7152+e[M*4+2]*.0722)/255,g="none",w=0;if(d>l*.01)g="alpha";else if(a)g="mask";else{let M=0,x=0,F=0,v=Math.max(1,Math.round(Math.min(t,n)*.03));for(let r=0;r<n;r++)for(let E=0;E<t;E++){if(E>=v&&r>=v&&E<t-v&&r<n-v)continue;let L=m(r*t+E);M+=L,x+=L*L,F++}w=M/Math.max(1,F),Math.sqrt(Math.max(0,x/Math.max(1,F)-w*w))<.07&&(g="ground")}for(let M=0;M<l;M++){let x=e[M*4+3]/255,F=m(M),v=1;if(g==="alpha")v=x;else if(g==="ground"){let A=Math.max(0,Math.min(1,(Math.abs(F-w)-.035)/.12));v=A*A*(3-2*A)}o[M]=v*(a?Math.max(0,Math.min(1,a[M])):1),f[M]=F*x}c.key=g,ua.length<l&&(ua=new Float32Array(l));let T=ua;return ye(o,T,t,n,Math.max(1,Math.round(Math.min(t,n)*.02))),ye(f,T,t,n,Math.max(1,Math.round(Math.min(t,n)*.035))),c}var Gt=11,Be=e=>Math.max(0,Math.min(1,e)),G=(e,t,n)=>{let a=Be((n-e)/(t-e));return a*a*(3-2*a)};function je(e,t,n=256){let a=0;for(let o=0;o<e.length;o++)e[o]>a&&(a=e[o]);if(a<=0)return 0;let i=new Uint32Array(n);for(let o=0;o<e.length;o++)i[Math.min(n-1,Math.floor(Math.max(0,e[o])/a*n))]++;let l=0,c=e.length*t;for(let o=0;o<n;o++)if(l+=i[o],l>=c)return(o+1)/n*a;return a}var vl=12e3,da=class{constructor(t){this.n=t;this.arrays=[];this.next=0}take(t){this.next===this.arrays.length&&this.arrays.push(new Float32Array(this.n));let n=this.arrays[this.next++];return t?n.set(t):n.fill(0),n}reset(){this.next=0}},Qr=null;function yl(e,t,n,a,i,l,c,o,f){let d=i*l,m=f.take(),g=S=>(Dt(S,m,i,l,c),S),w=(S,D)=>{let Z=f.take();for(let q=0;q<d;q++)Z[q]=S[q]*D[q];return g(Z)},T=g(f.take(t)),M=g(f.take(n)),x=g(f.take(a)),F=g(f.take(e)),v=w(t,t),A=w(t,n),r=w(t,a),E=w(n,n),L=w(n,a),Y=w(a,a),Q=w(t,e),re=w(n,e),J=w(a,e),ne=f.take(),_=f.take(),ee=f.take(),K=f.take();for(let S=0;S<d;S++){let D=Q[S]-T[S]*F[S],Z=re[S]-M[S]*F[S],q=J[S]-x[S]*F[S],C=v[S]-T[S]*T[S]+o,U=A[S]-T[S]*M[S],H=r[S]-T[S]*x[S],te=E[S]-M[S]*M[S]+o,le=L[S]-M[S]*x[S],pe=Y[S]-x[S]*x[S]+o,De=te*pe-le*le,V=H*le-U*pe,ae=U*le-H*te,Re=C*pe-H*H,Me=U*H-C*le,xe=C*te-U*U,Le=C*De+U*V+H*ae,Te=Math.abs(Le)>1e-12?1/Le:0;ne[S]=(De*D+V*Z+ae*q)*Te,_[S]=(V*D+Re*Z+Me*q)*Te,ee[S]=(ae*D+Me*Z+xe*q)*Te,K[S]=F[S]-ne[S]*T[S]-_[S]*M[S]-ee[S]*x[S]}g(ne),g(_),g(ee),g(K);for(let S=0;S<d;S++)e[S]=ne[S]*t[S]+_[S]*n[S]+ee[S]*a[S]+K[S]}function Dt(e,t,n,a,i){let l=i*2+1;for(let c=0;c<a;c++){let o=c*n,f=0;for(let d=-i;d<=i;d++)f+=e[o+Math.max(0,Math.min(n-1,d))];for(let d=0;d<n;d++)t[o+d]=f/l,f+=e[o+Math.min(n-1,d+i+1)]-e[o+Math.max(0,d-i)]}for(let c=0;c<n;c++){let o=0;for(let f=-i;f<=i;f++)o+=t[Math.max(0,Math.min(a-1,f))*n+c];for(let f=0;f<a;f++)e[f*n+c]=o/l,o+=t[Math.min(a-1,f+i+1)*n+c]-t[Math.max(0,f-i)*n+c]}}function fa(e,t,n,a,i,l,c){let o=n*a,f=c.take(),d=c.take(t),m=c.take(e),g=c.take(),w=c.take();for(let T=0;T<o;T++)g[T]=t[T]*t[T],w[T]=t[T]*e[T];Dt(d,f,n,a,i),Dt(m,f,n,a,i),Dt(g,f,n,a,i),Dt(w,f,n,a,i);for(let T=0;T<o;T++){let M=(w[T]-d[T]*m[T])/(g[T]-d[T]*d[T]+l);g[T]=M,w[T]=m[T]-M*d[T]}Dt(g,f,n,a,i),Dt(w,f,n,a,i);for(let T=0;T<o;T++)e[T]=g[T]*t[T]+w[T]}function ha(e,t,n,a,i,l=2){for(let c=0;c<l;c++){for(let o=0;o<a;o++)for(let f=0;f<n;f++){let d=o*n+f,m=e[d];f>0&&(m=Math.max(m,Math.min(t[d],e[d-1]*i))),o>0&&(m=Math.max(m,Math.min(t[d],e[d-n]*i),f>0?Math.min(t[d],e[d-n-1]*i):0,f<n-1?Math.min(t[d],e[d-n+1]*i):0)),e[d]=m}for(let o=a-1;o>=0;o--)for(let f=n-1;f>=0;f--){let d=o*n+f,m=e[d];f<n-1&&(m=Math.max(m,Math.min(t[d],e[d+1]*i))),o<a-1&&(m=Math.max(m,Math.min(t[d],e[d+n]*i),f>0?Math.min(t[d],e[d+n-1]*i):0,f<n-1?Math.min(t[d],e[d+n+1]*i):0)),e[d]=m}}}function Zr(e,t,n,a,i){for(let l=0;l<a;l++)for(let c=0;c<n;c++){let o=1;for(let f=Math.max(0,c-i);f<=Math.min(n-1,c+i);f++)o=Math.min(o,e[l*n+f]);t[l*n+c]=o}for(let l=0;l<a;l++)for(let c=0;c<n;c++){let o=1;for(let f=Math.max(0,l-i);f<=Math.min(a-1,l+i);f++)o=Math.min(o,t[f*n+c]);e[l*n+c]=o}}function El(e,t,n,a,i){let l=n*a,c=Math.min(n,a),o=i.take(),f=i.take(),d=i.take(),m=i.take(),g=i.take();for(let h=0;h<l;h++){let P=e[h*4+3]/255;g[h]=P,o[h]=t[h*4]/255*P,f[h]=t[h*4+1]/255*P,d[h]=t[h*4+2]/255*P,m[h]=(e[h*4]*.299+e[h*4+1]*.587+e[h*4+2]*.114)/255*P}let w=i.take(),T=(h,P)=>{let R=i.take(h);return ye(R,w,n,a,P),R},M=Math.max(2,Math.round(c*.04)),x=Math.max(M+2,Math.round(c*.12)),F=Math.max(2,Math.round(c*.05)),v=T(m,1),A=T(m,M),r=T(m,x),E=i.take(),L=i.take(),Y=i.take(),Q=i.take(),re=i.take();for(let h=0;h<a;h++)for(let P=0;P<n;P++){let R=h*n+P;E[R]=Math.abs(m[R]-v[R]),L[R]=Math.abs(v[R]-A[R]),Y[R]=Math.abs(A[R]-r[R]),Q[R]=Math.abs(m[h*n+Math.min(n-1,P+1)]-m[h*n+Math.max(0,P-1)]),re[R]=Math.abs(m[Math.min(a-1,h+1)*n+P]-m[Math.max(0,h-1)*n+P])}ye(E,w,n,a,F),ye(L,w,n,a,F),ye(Y,w,n,a,F),ye(Q,w,n,a,2),ye(re,w,n,a,2);let J=Math.max(.01,je(E,.9)+je(L,.9)),ne=T(o,1),_=T(f,1),ee=T(d,1),K=i.take(),S=i.take(),D=i.take(),Z=0;for(let h=0;h<l;h++){let P=ne[h],R=_[h],ge=ee[h],ce=Math.max(P,R,ge),j=Math.min(P,R,ge),ue=ce-j;D[h]=ce,S[h]=ce>.001?ue/ce:0,Z+=ue;let me=0;ue>1e-4&&(me=ce===P?((R-ge)/ue+6)%6:ce===R?(ge-P)/ue+2:(P-R)/ue+4),K[h]=me*60}let q=G(.02,.07,Z/l),C=Math.max(2,Math.round(a*.06)),U=new Float32Array(a);for(let h=0;h<a;h++){let P=0;for(let R=0;R<n;R++)P+=E[h*n+R]+L[h*n+R];U[h]=P/n}let H=.5,te=0;for(let h=Math.max(C,Math.round(a*.12));h<=Math.min(a-C,Math.round(a*.88));h++){let P=0,R=0,ge=0,ce=0;for(let X=0;X<n;X++){let ie=0,fe=0,Ce=0,Se=0,Ge=0,Ie=0;for(let _e=1;_e<=C;_e++){let lt=(h-_e)*n+X,Ze=(h+_e-1)*n+X;ie+=ne[lt],fe+=_[lt],Ce+=ee[lt],Se+=ne[Ze],Ge+=_[Ze],Ie+=ee[Ze]}let ze=(Math.abs(ie-Se)+Math.abs(fe-Ge)+Math.abs(Ce-Ie))/C;P+=ze,R+=ze>.12?1:0}let j=Math.max(2,Math.round(a*.15)),ue=Math.max(0,h-j),me=Math.min(a,h+j);for(let X=ue;X<h;X++)ge+=U[X];for(let X=h;X<me;X++)ce+=U[X];ge/=h-ue,ce/=me-h;let I=G(-.05,.3,(ce-ge)/(ce+ge+1e-4)),B=G(.08,.35,P/n)*(R/n)*I;B>te&&(te=B,H=h/a)}let le=G(.15,.45,te),pe=i.take(),De=i.take(),V=i.take();for(let h=0;h<l;h++)pe[h]=Math.min(o[h],f[h],d[h]);Zr(pe,w,n,a,1),ye(pe,w,n,a,M);for(let h=0;h<l;h++)De[h]=L[h]+Y[h];let ae=0,Re=0,Me=0;for(let h=0;h<l;h++)ae+=ne[h],Re+=_[h],Me+=ee[h];ae/=l,Re/=l,Me/=l;let xe=T(ne,M),Le=T(_,M),Te=T(ee,M),$e=T(ne,x),tt=T(_,x),O=T(ee,x);for(let h=0;h<l;h++){let P=Math.hypot(xe[h]-ae,Le[h]-Re,Te[h]-Me),R=Math.hypot(xe[h]-$e[h],Le[h]-tt[h],Te[h]-O[h]);V[h]=(P+R*1.5)*(.4+.6*S[h]*q+.4*(1-q))}let ve=i.take(),He=i.take(),Ke=i.take(),de=i.take(),Ye=i.take(),Xe=i.take(),Fe=i.take(),rt=i.take(),ht=i.take(),nt=i.take();for(let h=0;h<a;h++)for(let P=0;P<n;P++)nt[h*n+P]=Math.abs(m[Math.min(a-1,h+1)*n+P]-m[Math.max(0,h-1)*n+P]);ye(nt,w,n,a,1);for(let h=0;h<a;h++)for(let P=0;P<n;P++){let R=h*n+P,ge=(h+.5)/a,ce=K[R],j=S[R]*q,ue=D[R],me=E[R]+L[R],I=G(175,200,ce)*(1-G(250,275,ce))*G(.08,.25,j),B=(1-G(45,65,ce)+G(290,330,ce))*G(.2,.45,j)*G(.3,.55,ue),X=(1-G(.15,.35,j))*G(.45,.7,ue)*le,ie=(1-G(.08,.2,ue))*le,fe=le>.3?1-G(H,H+.1,ge):1-G(.4,.8,ge),Ce=1-G(.02,.06,me),Se=1-G(.03,.09,me);He[R]=Math.max(I*Ce,ie*.7*(1-G(.008,.025,me)),B*Se*.9)*fe,Ke[R]=Math.max(He[R],X*Ce*fe),ve[R]=h===0?He[R]:0,de[R]=G(150,172,ce)*(1-G(232,250,ce))*G(.25,.45,j),Fe[R]=G(1.3,2.2,(Q[R]+.004)/(re[R]+.004))*G(.35,.55,v[R])*(1-G(.1,.18,S[R]*q))*G(.025,.07,me)*G(.025,.045,nt[R]);let Ge=1-G(.18,.4,j),Ie=G(.55,.8,ue)*G(.05,.12,me);Ye[R]=Math.max(de[R],Ge*.85,Ie*.8)}ha(ve,He,n,a,.995,1),ha(ve,Ke,n,a,.8,1);let dt=0;for(let h=0;h<l;h++)dt+=ve[h];let at=dt>l*.04&&le>.3;if(at)for(let h=0;h<a;h++)for(let P=0;P<n;P++)de[h*n+P]*=G(H,H+.05,(h+.5)/a);if(at){let h=i.take(),P=i.take(),R=i.take();for(let I=0;I<l;I++)h[I]=xe[I]*.299+Le[I]*.587+Te[I]*.114;for(let I=0;I<a;I++)for(let B=0;B<n;B++)P[I*n+B]=v[Math.min(a-1,I+1)*n+B]-v[Math.max(0,I-1)*n+B];let ge=new Uint8Array(l);for(let I=1;I<a-1;I++)for(let B=0;B<n;B++){let X=Math.abs(P[I*n+B]),ie=X>.03;for(let fe=-3;fe<=3&&ie;fe++)fe&&I+fe>=0&&I+fe<a&&Math.abs(P[(I+fe)*n+B])>X&&(ie=!1);ge[I*n+B]=ie?1:0}let ce=(I,B,X,ie=!0)=>{let fe=xe[B]+Le[B]+Te[B]+.05,Ce=xe[X]+Le[X]+Te[X]+.05,Se=Math.abs(xe[B]/fe-xe[X]/Ce)+Math.abs(Le[B]/fe-Le[X]/Ce)+Math.abs(Te[B]/fe-Te[X]/Ce),Ge=Math.min(Math.abs(K[B]-K[X]),360-Math.abs(K[B]-K[X])),Ie=Math.max(1-G(.1,.25,Se),(1-G(15,35,Ge))*G(.15,.3,Math.min(S[B],S[X]))),ze=Math.max(G(2,3,(re[B]+.004)/(Q[B]+.004))*G(.015,.04,E[B]+L[B])*G(.4,.55,E[B]/(E[B]+L[B]+1e-4)),1-G(.12,.25,h[B]));return Ie*(ie?ze:1)*(1-G(h[X]*.82+.02,h[X]*1.02+.05,h[B]))},j=0,ue=0;for(let I=Math.max(3,Math.round(a*Math.max(.25,H)));I<Math.round(a*.88);I++){let B=0;for(let ie=0;ie<n;ie++)(ge[(I-1)*n+ie]||ge[I*n+ie]||ge[(I+1)*n+ie])&&B++;if(B<n*.5)continue;let X=0;for(let ie=I+1;ie<Math.min(a,2*I);ie++)for(let fe=0;fe<n;fe++)X+=ce(I,ie*n+fe,(2*I-ie)*n+fe);X>ue&&(ue=X,j=I)}let me=G(.05,.1,ue/l);if(me>0)for(let I=j+1;I<Math.min(a,2*j);I++)for(let B=0;B<n;B++){let X=I*n+B;rt[X]=ce(j,X,(2*j-I)*n+B)*me,ht[X]=ce(j,X,(2*j-I)*n+B,!1)*me,R[X]=rt[X]}ye(R,w,n,a,1);for(let I=0;I<l;I++)rt[I]=Math.max(rt[I],R[I]),de[I]=Math.max(de[I],rt[I])}let ot=T(de,x);for(let h=0;h<l;h++)de[h]*=G(.15,.35,ot[h]);let Tr=T(de,M);for(let h=0;h<l;h++){de[h]*=1-He[h]*.8;let P=Math.min(Math.abs(K[h]-200),360-Math.abs(K[h]-200));Xe[h]=G(.28,.45,S[h]*q)*G(55,80,P)*(1-G(.3,.6,ht[h]))}let Fr=T(Xe,M);for(let h=0;h<l;h++)Xe[h]=Math.max(Xe[h]*(1-(1-G(.15,.3,Fr[h]))*G(.55,.7,D[h])*G(.5,.65,S[h])),1-g[h]),Ye[h]=Math.min(Math.max(Ye[h],ht[h]*.9),Math.max(de[h],G(.25,.6,Tr[h])))*(1-ve[h])*(1-Xe[h]);ha(de,Ye,n,a,.97);let Bt=i.take(Fe),it=Math.max(2,Math.round(a*.12));for(let h=0;h<n;h++){let P=0;for(let R=-it;R<=it;R++)P+=Fe[Math.max(0,Math.min(a-1,R))*n+h];for(let R=0;R<a;R++)Bt[R*n+h]=P/(it*2+1),P+=Fe[Math.min(a-1,R+it+1)*n+h]-Fe[Math.max(0,R-it)*n+h]}ye(Bt,w,n,a,1);for(let h=0;h<l;h++)Fe[h]=G(.2,.45,Bt[h])*G(.2,.5,Fe[h]+Bt[h]*.5)*(1-ve[h]);fa(ve,m,n,a,Math.max(2,Math.round(c*.04)),.002,i),fa(de,m,n,a,Math.max(2,Math.round(c*.04)),.002,i),fa(Fe,m,n,a,Math.max(2,Math.round(c*.03)),.002,i),ye(Xe,w,n,a,1);for(let h=0;h<l;h++)ve[h]=G(.3,.7,ve[h])*g[h],Fe[h]=G(.3,.7,Fe[h])*g[h]*(1-ve[h]),de[h]=G(.3,.7,de[h])*(1-ve[h])*(1-Fe[h])*(1-G(.15,.4,Xe[h]));Zr(ve,w,n,a,2),Zr(de,w,n,a,2),Zr(Fe,w,n,a,1),ye(ve,w,n,a,1),ye(de,w,n,a,1),ye(Fe,w,n,a,1);let Qe=1/Math.max(.02,je(V,.97)),tr=1/Math.max(.01,je(De,.9)),mt=je(pe,.97),se=je(pe,.1),Ve=G(.06,.25,mt-se),ke=i.take();for(let h=0;h<a;h++)for(let P=0;P<n;P++){let R=h*n+P,ge=(P+.5)/n,ce=(h+.5)/a,j=Math.max(ve[R],de[R]),ue=E[R]+L[R]+Y[R],me=Be(((E[R]+L[R]*.6)/(ue+.004)-.25)/.55)*.6+Be((E[R]+L[R])/J)*.4,I=G(.04,.35,ue/J)*(1-j),B=Be((pe[R]-se)/Math.max(.05,mt-se))*.55+(1-Be(De[R]*tr))*.25+Be((ee[R]-ne[R])*2+.3)*.2*q,X=Ve*G(.12,.35,A[R])*(.4+.6*le),ie=ce<H?.45:.45+.55*G(0,1,(ce-H)/Math.max(.15,1-H)),fe=le*ie+(1-le)*(.5+(ce-.5)*.4),Ce=E[R]/(E[R]+L[R]+1e-4),Se=G(.2,.7,(E[R]+L[R])/J)*(.35+.65*le)*(1-j),Ge=1-Be(Math.hypot((ge-.5)*1.2,ce-.52)*1.5),Ie=Be(V[R]*Qe)*(.55+.45*Ge),ze=.3*I,_e=.25*X,lt=.12+.45*le,Ze=.12*Se,st=.35*(1-.4*le)*(1-j);ke[R]=(ze*me+_e*(1-B)+lt*fe+Ze*Be(1.6-Ce*1.6)+st*Ie+.08*.5)/(ze+_e+lt+Ze+st+.08)*(1-.85*ve[R])*(1-.45*de[R]*(1-le))}let At=Yr(e,n,a);if(At.key!=="none")for(let h=0;h<l;h++)ke[h]=At.subject[h]*.7+ke[h]*.3;return ye(ke,w,n,a,Math.max(1,Math.round(c*.03))),yl(ke,ne,_,ee,n,a,Math.max(2,Math.round(c*.07)),.004,i),{depth:ke,water:de,sky:ve,falls:Fe}}function Jr(e,t,n,a,i,l,c){if(t===l&&n===c)return e[i*l+a];let o=Math.max(0,Math.min(t-1,(a+.5)*t/l-.5)),f=Math.max(0,Math.min(n-1,(i+.5)*n/c-.5)),d=Math.min(t-2,Math.floor(o)),m=Math.min(n-2,Math.floor(f)),g=o-d,w=f-m;if(d<0||m<0)return e[Math.round(f)*t+Math.round(o)];let T=m*t+d,M=T+t;return(e[T]*(1-g)+e[T+1]*g)*(1-w)+(e[M]*(1-g)+e[M+1]*g)*w}function ai(e,t,n,a,i=e){let l=t*n,c=a?.length===l*Gt?a:new Float32Array(l*Gt);if(!l)return c;let o=Math.min(t,n),f=new Float32Array(l),d=new Float32Array(l),m=new Float32Array(l),g=new Float32Array(l),w=new Float32Array(l),T=new Float32Array(l);for(let C=0;C<l;C++){let U=e[C*4+3]/255;f[C]=(e[C*4]*.299+e[C*4+1]*.587+e[C*4+2]*.114)/255*U}d.set(f),ye(d,T,t,n,Math.max(1,Math.round(o*.012))),m.set(f),ye(m,T,t,n,Math.max(1,Math.round(o*.03)));for(let C=0;C<l;C++){g[C]=Math.abs(f[C]-d[C]);let U=Math.max(0,f[C]-.55)/.45;w[C]=U*U}ye(g,T,t,n,Math.max(1,Math.round(o*.02)));let M=1/Math.max(.02,je(g,.95));ye(w,T,t,n,Math.max(1,Math.round(o*.05)));let x=1/Math.max(.03,je(w,.98)),F=Math.max(1,Math.ceil(Math.sqrt(l/vl))),v=Math.max(1,Math.floor(t/F)),A=Math.max(1,Math.floor(n/F)),r=v*A,E=e,L=i;if(F>1){let C=new Uint8ClampedArray(r*4),U=i===e?C:new Uint8ClampedArray(r*4);for(let H=0;H<A;H++)for(let te=0;te<v;te++){let le=[0,0,0,0,0,0,0];for(let V=H*F;V<(H+1)*F;V++)for(let ae=te*F;ae<(te+1)*F;ae++){let Re=(V*t+ae)*4;for(let Me=0;Me<4;Me++)le[Me]+=e[Re+Me];if(U!==C)for(let Me=0;Me<3;Me++)le[4+Me]+=i[Re+Me]}let pe=(H*v+te)*4,De=F*F;for(let V=0;V<4;V++)C[pe+V]=le[V]/De;if(U!==C){for(let V=0;V<3;V++)U[pe+V]=le[4+V]/De;U[pe+3]=C[pe+3]}}E=C,L=U}Qr?.n!==r&&(Qr=new da(r)),Qr.reset();let{depth:Y,water:Q,sky:re,falls:J}=El(E,L,v,A,Qr),ne=je(Y,.03),_=je(Y,.97),ee=Math.max(.05,_-ne),K=0,S=0,D=0,Z=new Float32Array(l);for(let C=0;C<n;C++)for(let U=0;U<t;U++){let H=C*t+U,te=H*Gt,le=Be((Jr(Y,v,A,U,C,t,n)-ne)/ee);c[te+1]=le,c[te+8]=Be(Jr(Q,v,A,U,C,t,n)),c[te+9]=Be(Jr(re,v,A,U,C,t,n)),c[te+10]=Be(Jr(J,v,A,U,C,t,n));let pe=le*le*le*(.25+f[H]);K+=(U+.5)/t*pe,S+=(C+.5)/n*pe,D+=pe,Z[H]=Math.hypot(m[C*t+Math.min(t-1,U+1)]-m[C*t+Math.max(0,U-1)],m[Math.min(n-1,C+1)*t+U]-m[Math.max(0,C-1)*t+U])}K=D>0?Math.max(.3,Math.min(.7,K/D)):.5,S=D>0?Math.max(.3,Math.min(.7,S/D)):.5;let q=1/Math.max(.004,je(Z,.97));for(let C=0;C<n;C++)for(let U=0;U<t;U++){let H=C*t+U,te=H*Gt,le=(m[C*t+Math.min(t-1,U+1)]-m[C*t+Math.max(0,U-1)])*q,pe=(m[Math.min(n-1,C+1)*t+U]-m[Math.max(0,C-1)*t+U])*q;c[te]=m[H],c[te+2]=Math.min(1,w[H]*x),c[te+3]=Math.min(1,g[H]*M),c[te+4]=Math.max(-1,Math.min(1,-le)),c[te+5]=Math.max(-1,Math.min(1,-pe)),c[te+6]=K,c[te+7]=S}return c}var Zt=(e,t,n)=>{let a=Math.max(0,Math.min(1,(n-e)/(t-e)));return a*a*(3-2*a)},en=class{constructor(t,n){this.base=40;this.mass=0;this.calm=0;this.drift=[0,0];this.fade=3;this.age=0;this.peak=0;this.front=0;this.live=!1;this.bins=new Uint32Array(64);this.spare=new Float32Array(0);this.cols=Math.max(3,t|0),this.rows=Math.max(3,n|0);let a=this.cols*this.rows;this.h=new Float32Array(a),this.p=new Float32Array(a),this.speed=new Float32Array(a).fill(1),this.damp=new Float32Array(a).fill(1),this.wall=new Float32Array(a),this.trace=new Float32Array(a)}clear(){this.h.fill(0),this.p.fill(0),this.trace.fill(0),this.live=!1,this.peak=0}drop(t,n,a=1,i=3){let{cols:l,rows:c,h:o,p:f}=this,d=Math.max(1,i),m=Math.ceil(d*3);for(let g=Math.max(1,Math.floor(n-m));g<Math.min(c-1,Math.ceil(n+m));g++)for(let w=Math.max(1,Math.floor(t-m));w<Math.min(l-1,Math.ceil(t+m));w++){let T=w-t,M=g-n,x=(T*T+M*M)/(d*d),F=a*(1-x)*Math.exp(-x),v=g*l+w;o[v]+=F,f[v]+=F}this.age=0,this.live=!0,this.peak=Math.max(this.peak,a),this.front=Math.max(this.front,a)}step(t,n=1){if(!this.live||!(t>0))return this.live;t=Math.min(.05,t),this.age+=t;let{cols:a,rows:i,speed:l,damp:c,wall:o,trace:f}=this,d=Math.max(0,this.base*n),m=0;for(let _=0;_<l.length;_++)l[_]>m&&(m=l[_]);let g=Math.max(1,Math.min(8,Math.ceil(d*t*Math.sqrt(m)/.6))),w=this.calm,T=t/g,M=d*T*(d*T),x=this.mass*T*T,F=this.h,v=this.p;for(let _=0;_<g;_++){for(let K=1;K<i-1;K++)for(let S=1,D=K*a+1;S<a-1;S++,D++){let Z=F[D],q=F[D-1]+F[D+1]+F[D-a]+F[D+a]-4*Z,C=f[D],U=C>.02?Math.max(0,1-Math.abs(Z)/C):0,H=w*U*U*T,te=1-Math.min(.5,c[D]*T+H);v[D]=(Z+(Z-v[D])*te+M*l[D]*q-x*Z)*(1-o[D])*(1-Math.min(.5,H*.5))}let ee=F;F=v,v=ee}this.h=F,this.p=v;let A=this.drift[0]*t,r=this.drift[1]*t;(A||r)&&(this.carry(F,A,r),this.carry(v,A,r));for(let _=0;_<a;_++)F[_]=F[a+_]*.5,F[(i-1)*a+_]=F[(i-2)*a+_]*.5;for(let _=0;_<i;_++)F[_*a]=F[_*a+1]*.5,F[_*a+a-1]=F[_*a+a-2]*.5;let E=Math.exp(-t*this.fade),L=0;for(let _=0;_<F.length;_++){let ee=Math.abs(F[_]);ee>L&&(L=ee);let K=f[_]*E;f[_]=ee>=K?ee:K<1e-4?0:K}this.peak=L;let Y=this.bins.fill(0),Q=L*.05,re=0;for(let _=0;_<F.length;_++)F[_]>Q&&(Y[Math.min(63,F[_]/L*64|0)]++,re++);let J=0,ne=63;for(;ne>0&&(J+=Y[ne],!(J>=re*.08));ne--);return this.front=Math.max(L*.15,(ne+1)/64*L),L<.004?(this.clear(),!1):!0}carry(t,n,a){let{cols:i,rows:l}=this;this.spare.length!==t.length&&(this.spare=new Float32Array(t.length));let c=this.spare;for(let o=0,f=0;o<l;o++){let d=Math.min(l-1.001,Math.max(0,o-a)),m=d|0,g=d-m;for(let w=0;w<i;w++,f++){let T=Math.min(i-1.001,Math.max(0,w-n)),M=T|0,x=T-M,F=m*i+M;c[f]=(t[F]*(1-x)+t[F+1]*x)*(1-g)+(t[F+i]*(1-x)+t[F+i+1]*x)*g}}t.set(c)}slope(t,n){let{h:a,cols:i}=this,l=a.length;return n[0]=(a[Math.min(l-1,t+1)]-a[Math.max(0,t-1)])*.5,n[1]=(a[Math.min(l-1,t+i)]-a[Math.max(0,t-i)])*.5,n}};function ii(e,t,n=[-.5,-.8],a=e.cols,i=e.rows){let{cols:l,rows:c,speed:o,damp:f,wall:d}=e,m=Gt;if(t.length!==a*i*m)return n;let g=0,w=0,T=0;for(let M=0,x=0;M<c;M++){let F=Math.min(i-1,M*i/c|0);for(let v=0;v<l;v++,x++){let A=Math.min(a-1,v*a/l|0),r=(F*a+A)*m,E=t[r+3],L=t[r+8],Y=t[r+9],Q=t[r+2],re=t[r+1],J=A<a-1?m:0,ne=A>0?-m:0,_=F<i-1?a*m:0,ee=F>0?-a*m:0,K=Math.hypot(t[r+1+J]-t[r+1+ne],t[r+1+_]-t[r+1+ee]),S=Math.hypot(t[r+4],t[r+5]),D=Math.max(L,Y*.9),Z=1-Zt(.2,.8,E),q=Math.max(.12,Math.max(D,.2+.65*Z)*(1-.45*Zt(.55,.95,re)*(1-L)));o[x]=q*q;let C=Math.max(0,1-D);f[x]=.9*L+1.6*Y*(1-L)+C*(1.4+6.5*Zt(.25,.9,E)),d[x]=Math.min(.4,.35*Zt(.12,.35,K)*(1-L*.6)+.1*Zt(.6,1,S)*(1-D)),g+=(v/(l-1)-.5)*Q,w+=(M/(c-1)-.5)*Q,T+=Q}}if(oi(o,l,c,2),oi(f,l,c,1),T>.5){let M=Math.hypot(g,w);M/T>.02&&(n[0]=g/M,n[1]=w/M)}return n}function oi(e,t,n,a){let i=new Float32Array(e.length);for(let l=0;l<2;l++){let c=l?i:e,o=l?e:i;for(let f=0;f<n;f++)for(let d=0;d<t;d++){let m=0,g=0;for(let w=-a;w<=a;w++){let T=l?d:d+w,M=l?f+w:f;T<0||M<0||T>=t||M>=n||(m+=c[M*t+T],g++)}o[f*t+d]=m/g}}}function li(e,t,n,a,i=1,l=e.cols,c=e.rows){let{cols:o,rows:f,h:d,trace:m}=e,g=Gt,w=i/Math.max(.01,e.front),T=n[0],M=n[1],x=t.length===l*c*g;for(let F=0,v=0;F<f;F++){let A=Math.min(c-1,F*c/f|0);for(let r=0;r<o;r++,v++){let E=d[v]*w,L=(A*l+Math.min(l-1,r*l/o|0))*g,Y=x?t[L+9]:0,Q=x?Math.max(t[L+8],.75*(1-Zt(.1,.45,t[L+3]))*(1-Y)):0,re=Math.max(0,1-Math.max(Q,Y)),J=(d[r<o-1?v+1:v]-d[r>0?v-1:v])*.5*w,ne=(d[F<f-1?v+o:v]-d[F>0?v-o:v])*.5*w,_=-J*6+(x?t[L+4]*.35:0),ee=-ne*6+(x?t[L+5]*.35:0),K=_*T+ee*M,S=Math.max(-1,Math.min(1,K)),D=E>0?E:E*.45,Z=Q*(D*.8+S*.4*Math.min(1,Math.abs(E)*4))+Y*(Math.min(1,m[v]*w)*.3+D*.15)+re*(D*.55+S*.25*Math.min(1,Math.abs(E)*4)),q=Q*Math.max(0,S)**3*Math.min(1,Math.max(0,E)*3)*.9+re*Math.max(0,S)**4*Math.min(1,Math.max(0,E)*3)*.25;Z=Math.max(-1,Math.min(1,Z));let C=Math.round(Z*32767+32768);a[v*4]=C>>>8,a[v*4+1]=C&255,a[v*4+2]=Math.round(Math.min(1,q)*255),a[v*4+3]=255}}return a}var Ml=["none","flow","orb","drift","swell","caustics","contour","aurora","ripple","halo","interference","mesh","cascade","constellation"],It=["glyph","dot","pixel","mosaic","lego","voxel","disco","dither","hex","led","cmyk","stipple","engraving","crosshatch","woodblock","risograph","pointillism","inlay","tick","bayer"],Tl=[{value:"fluid",label:"Fluid",description:"An ink-in-water wake that bends the image and swirls the characters."},{value:"lantern",label:"Lantern",description:"A soft light follows the pointer and lifts the characters it passes, without distortion."},{value:"trail",label:"Trail",description:"The Asciify Trail: in the wake, sparse characters fill in and dense ones open up, then settle. No distortion."},{value:"loupe",label:"Loupe",description:"A glass loupe glides after the pointer and magnifies the characters it covers."},{value:"reveal",label:"Reveal",description:"Under a soft spotlight the characters take the source image\'s own colours. Best over a photo or video in one ink."},{value:"none",label:"Off",description:"The field stays still under the pointer."}],Fl={radius:.13,strength:.5,trail:.45,follow:12},wl={bloom:0,bloomRadius:2,scanlines:0,grain:0,chroma:0,curvature:0},kl={strength:.55,radius:.45},ft={radius:.075,force:1,dissipation:1.6,refraction:.03,glow:.55,resolution:128,curl:24},Al={charset:" .,:-=+*#%@",cellSize:12,cellAspect:1,cellFit:"pixel",font:\'ui-monospace, "SF Mono", Menlo, Consolas, monospace\',fontWeight:500,glyphScale:.8,mark:"glyph",dotScale:.9,markAngle:-35,accents:0,shuffle:0,sample:"area",linePitch:.5,lineWeight:1,sparkle:0,textRepeat:"flow",glyphOrder:"tone",color:"ink",ink:"#f3ba32",highlight:"auto",background:"transparent",brightness:0,contrast:1,gamma:1,invert:!1,levels:"auto",blend:"auto",saturation:1.1,ramp:[],shade:.5,backdrop:0,fit:"cover",focus:{x:.5,y:.5},vignette:0,drift:0,scene:"flow",scale:1,clear:!1,speed:1,hover:"fluid",fluid:ft,lantern:Fl,trail:kl,post:wl,scope:"all",tap:"surface",maxPixelRatio:2,respectReducedMotion:!0},z=(e,t,n,a)=>typeof e=="number"&&Number.isFinite(e)?Math.min(n,Math.max(t,e)):a,rn=(e,t)=>typeof e=="string"&&/^#([\\da-f]{3}|[\\da-f]{6})$/i.test(e.trim())?e.trim().toLowerCase():t,si=/^[\\u0020-\\u007e\\u00a0-\\u02ff\\u0370-\\u0482\\u048a-\\u052f\\u2010-\\u20cf\\u2100-\\u2bff]*$/,tn;function Tt(e){return nn(e).slice()}var vr=new Map;function nn(e){let t=vr.get(e);if(t)return t;let n=Rl(e);return vr.size>=32&&vr.delete(vr.keys().next().value),vr.set(e,n),n}function Rl(e){if(!si.test(e)&&tn===void 0){let n=Intl.Segmenter;tn=n?new n(void 0,{granularity:"grapheme"}):null}return(tn&&!si.test(e)?Array.from(tn.segment(e),n=>n.segment):Array.from(e)).filter(n=>n!==`\n`&&n!=="\\r"&&n!=="	").slice(0,256)}function Sl(e){let t=Tt(e).filter(n=>n.trim());return t.length>0&&t.filter($r).length*2>t.length}var Ll=(e,t,n)=>{let a=It.includes(e)?e:t;return(a==="glyph"||a==="inlay")&&Sl(n)},Cl=(e,t)=>{if(!Array.isArray(e))return t;let n=e.map(a=>rn(a,"")).filter(Boolean).slice(0,6);return n.length>=2?n:[]};function ma(e={},t=Al){let n=typeof e.charset=="string"&&Tt(e.charset).length>=2?e.charset:t.charset,a=t.fluid||ft,i=e.fluid===void 0?t.fluid:e.fluid,l=i===!1?!1:(()=>{let m=i===!0||!i?a:{...a,...i};return{radius:z(m.radius,.005,.5,ft.radius),force:z(m.force,0,8,ft.force),dissipation:z(m.dissipation,.05,20,ft.dissipation),refraction:z(m.refraction,0,.5,ft.refraction),glow:z(m.glow,0,2,ft.glow),resolution:Math.round(z(m.resolution,16,512,ft.resolution)),curl:z(m.curl,0,80,ft.curl)}})(),c=Ml.includes(e.scene)?e.scene:t.scene,o=!!e.clear&&typeof e.clear=="object"&&("element"in e.clear||"nodeType"in e.clear||"rects"in e.clear),f=e.clear===void 0||o?t.clear:e.clear,d=f?{x:z(f.x,-.5,1.5,.25),y:z(f.y,-.5,1.5,.3),width:z(f.width,0,2,.5),height:z(f.height,0,2,.4),feather:z(f.feather,.005,1,.12),shape:f.shape==="rect"?"rect":"ellipse",pointer:z(f.pointer,0,1,0)}:!1;return{charset:n,cellSize:z(e.cellSize,1,96,t.cellSize),cellAspect:Ll(e.mark,t.mark,n)?Math.max(1,z(e.cellAspect,.3,2,t.cellAspect)):z(e.cellAspect,.3,2,t.cellAspect),cellFit:e.cellFit==="fill"||e.cellFit==="pixel"?e.cellFit:t.cellFit,font:typeof e.font=="string"&&e.font.trim()?e.font:t.font,fontWeight:Math.round(z(e.fontWeight,100,900,t.fontWeight)),glyphScale:z(e.glyphScale,.3,1.6,t.glyphScale),mark:It.includes(e.mark)?e.mark:t.mark,dotScale:z(e.dotScale,.1,1.4,t.dotScale),markAngle:z(e.markAngle,-360,360,t.markAngle),accents:z(e.accents,0,.3,t.accents),shuffle:z(e.shuffle,0,4,t.shuffle),sample:e.sample==="point"||e.sample==="area"||e.sample==="shape"?e.sample:t.sample,linePitch:z(e.linePitch,.2,4,t.linePitch),lineWeight:z(e.lineWeight,.2,3,t.lineWeight),sparkle:z(e.sparkle,0,.05,t.sparkle),textRepeat:e.textRepeat==="row"||e.textRepeat==="flow"?e.textRepeat:t.textRepeat,glyphOrder:e.glyphOrder==="text"||e.glyphOrder==="tone"||e.glyphOrder==="scatter"?e.glyphOrder:t.glyphOrder,color:e.color==="source"||e.color==="ink"?e.color:t.color,ink:rn(e.ink,t.ink),highlight:e.highlight==="auto"?"auto":rn(e.highlight,t.highlight),ramp:Cl(e.ramp,t.ramp),background:e.background==="transparent"?"transparent":rn(e.background,t.background),brightness:z(e.brightness,-1,1,t.brightness),contrast:z(e.contrast,0,4,t.contrast),gamma:z(e.gamma,.2,5,t.gamma),invert:typeof e.invert=="boolean"?e.invert:t.invert,levels:e.levels==="none"||e.levels==="auto"?e.levels:t.levels,blend:e.blend==="auto"||e.blend==="coarse"||e.blend==="on"||e.blend==="off"?e.blend:t.blend,saturation:z(e.saturation,0,3,t.saturation),shade:z(e.shade,0,1,t.shade),backdrop:z(e.backdrop,0,1,t.backdrop),fit:e.fit==="contain"||e.fit==="cover"?e.fit:t.fit,focus:{x:z(e.focus?.x,0,1,t.focus.x),y:z(e.focus?.y,0,1,t.focus.y)},vignette:z(e.vignette,0,1,t.vignette),drift:z(e.drift,0,2,t.drift),scene:c,scale:z(e.scale,.2,6,t.scale),clear:d,speed:z(e.speed,0,5,t.speed),hover:Tl.some(m=>m.value===e.hover)?e.hover:t.hover,fluid:l,lantern:{radius:z(e.lantern?.radius,.02,.6,t.lantern.radius),strength:z(e.lantern?.strength,0,1.5,t.lantern.strength),trail:z(e.lantern?.trail,0,3,t.lantern.trail),follow:z(e.lantern?.follow,1,60,t.lantern.follow)},trail:{strength:z(e.trail?.strength,0,1,t.trail.strength),radius:z(e.trail?.radius,.1,1,t.trail.radius)},post:{bloom:z(e.post?.bloom,0,2,t.post.bloom),bloomRadius:z(e.post?.bloomRadius,.5,8,t.post.bloomRadius),scanlines:z(e.post?.scanlines,0,1,t.post.scanlines),grain:z(e.post?.grain,0,1,t.post.grain),chroma:z(e.post?.chroma,0,1,t.post.chroma),curvature:z(e.post?.curvature,0,1,t.post.curvature)},scope:e.scope===void 0?t.scope:ni(e.scope),tap:e.tap==="ring"||e.tap==="none"||e.tap==="surface"?e.tap:t.tap,maxPixelRatio:z(e.maxPixelRatio,.5,4,t.maxPixelRatio),respectReducedMotion:typeof e.respectReducedMotion=="boolean"?e.respectReducedMotion:t.respectReducedMotion}}function pa(e,t,n,a,i,l={x:.5,y:.5}){if(!(e>0&&t>0&&n>0&&a>0))return{scale:[1,1],offset:[0,0]};let c=e/t,o=n/a,f=o>c,d=i==="cover"?f?[c/o,1]:[1,o/c]:f?[1,o/c]:[c/o,1],m=i==="cover"?[(1-d[0])*l.x,(1-d[1])*l.y]:[(1-d[0])*.5,(1-d[1])*.5];return{scale:d,offset:m}}function ci(e,t,n,a,i,l,c=8){if(!(n>=16&&a>=16&&e>0&&t>0&&i>0))return 1;let o=l==="cover"?Math.min(e/n,t/a):Math.max(e/n,t/a),f=c/i/o;return f>.5?1:2**-Math.floor(Math.log2(1/f))}function ui(e,t,n,a,i,l,c){if(e!=="fill"||!(i>0&&l>0))return[c.width,c.height];let o=t*a,f=o*n;return[i/Math.max(1,Math.floor(i/f+1e-6)),l/Math.max(1,Math.floor(l/o+1e-6))]}function an(e,t,n,a){let i=Math.max(2,Math.round(e*n)),l=Math.max(2,Math.round(i*t)),c=Math.min(16,Math.max(1,a)),o=Math.ceil(a/c);return{width:l,height:i,columns:c,rows:o,atlasWidth:c*l,atlasHeight:o*i}}function yr(e){let t=e.replace("#",""),n=t.length===3?t.split("").map(i=>i+i).join(""):t,a=Number.parseInt(n,16);return Number.isFinite(a)&&n.length===6?[(a>>16&255)/255,(a>>8&255)/255,(a&255)/255]:[0,0,0]}function ga(e){let t=new Uint32Array(256),n=0;for(let c=0;c+3<e.length;c+=4)e[c+3]<8||(t[Math.round(.2126*e[c]+.7152*e[c+1]+.0722*e[c+2])]++,n++);if(!n)return[0,1];let a=c=>{let o=0;for(let f=0;f<256;f++)if(o+=t[f],o>=n*c)return f/255;return 1},i=a(.02),l=a(.98);return l-i<.08?[0,1]:[i,l]}var Jt=e=>e.hover==="fluid"&&!e.fluid?"none":e.hover;function fi(e,t,n=24,a=.12,i="ellipse"){return e.width>0&&e.height>0?{x:(t.left-n-e.left)/e.width,y:(t.top-n-e.top)/e.height,width:(t.width+n*2)/e.width,height:(t.height+n*2)/e.height,feather:a,shape:i}:!1}function hi(e){let t=Tt(e),n=[];for(let a=0;a<t.length&&n.length<16;){if(!t[a].trim()){a++;continue}let i=a;for(;a<t.length&&t[a].trim();)a++;n.push(i,a-i)}return n}function di(e,t,n=256){let a=Math.min(.16666666666666666,n/Math.max(1,e,t));return[Math.max(2,Math.round(e*a)),Math.max(2,Math.round(t*a))]}function mi(e,t,n,a,i=8,l=28,c=new Uint8Array(n*a)){let o=n*a;if(c.length!==o&&(c=new Uint8Array(o)),c.fill(0),!(t.width>0&&t.height>0)||!e.length)return c;let f=n/t.width,d=a/t.height,m=Math.max(0,Math.round(l/2.56*f)),g=i+l*.5;for(let x of e){if(!(x.width>0&&x.height>0))continue;let F=Math.max(0,Math.round((x.left-g-t.left)*f)),v=Math.min(n,Math.round((x.left+x.width+g-t.left)*f)),A=Math.max(0,Math.round((x.top-g-t.top)*d)),r=Math.min(a,Math.round((x.top+x.height+g-t.top)*d));for(let E=A;E<r;E++)c.fill(255,(a-1-E)*n+F,(a-1-E)*n+Math.max(F,v))}if(!m)return c;let w=new Float32Array(Math.max(n,a)),T=new Float32Array(Math.max(n,a)+1),M=(x,F,v)=>{for(let A=0;A<3;A++){for(let r=0;r<x;r++)w[r]=c[v+r*F];T[0]=0;for(let r=0;r<x;r++)T[r+1]=T[r]+w[r];for(let r=0;r<x;r++){let E=Math.max(0,r-m),L=Math.min(x,r+m+1);c[v+r*F]=Math.round((T[L]-T[E])/(L-E))}}};for(let x=0;x<a;x++)M(n,1,x*n);for(let x=0;x<n;x++)M(a,n,x);return c}var _l=20,Pl=3,Dl=.15,Gl=/\\.(mp4|webm|mov|m4v|ogv)(\\?|#|$)/i;var Il=()=>{let e=typeof navigator>"u"?void 0:navigator;return 1e3/(!!e&&(e.hardwareConcurrency>0&&e.hardwareConcurrency<=2||!!e.deviceMemory&&e.deviceMemory<=2||!!e.connection?.saveData)?30:60)-2},Ul=3840*2160;var pi=new WeakMap;function wt(e,t){let n=pi.get(e);(!n||n.length!==t.length)&&pi.set(e,n=new Float64Array(t.length).fill(NaN));let a=!1;for(let i=0;i<t.length;i++)n[i]!==t[i]&&(a=!0,n[i]=t[i]);return a}var Ol=[new Float64Array(1),new Float64Array(2),new Float64Array(3),new Float64Array(4)],Mr=(e,t,n,a)=>{let i=a!==void 0?4:n!==void 0?3:t!==void 0?2:1,l=Ol[i-1];return l[0]=e,i>1&&(l[1]=t),i>2&&(l[2]=n),i>3&&(l[3]=a),l},N=(e,t,n)=>{t&&wt(t,Mr(n))&&e.uniform1f(t,n)},Ae=(e,t,n)=>{t&&wt(t,Mr(n))&&e.uniform1i(t,n)},We=(e,t,n,a)=>{t&&wt(t,Mr(n,a))&&e.uniform2f(t,n,a)},Bl=(e,t,n,a,i)=>{t&&wt(t,Mr(n,a,i))&&e.uniform3f(t,n,a,i)},Ft=(e,t,n,a,i,l)=>{t&&wt(t,Mr(n,a,i,l))&&e.uniform4f(t,n,a,i,l)},Wl=(e,t,n)=>{t&&wt(t,n)&&e.uniform2fv(t,n)},Er=(e,t,n)=>{t&&wt(t,n)&&e.uniform3fv(t,n)},xa=(e,t,n)=>{t&&wt(t,n)&&e.uniform4fv(t,n)},va=0,Nl=2,Hl=1280*720,on={alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,powerPreference:"high-performance"},ya=(e,t)=>`${e.fontWeight} ${Math.max(1,t.height*e.glyphScale)}px ${e.font}`,gi=(e,t)=>`${nn(e.charset).join("")}\\0${ya(e,t)}\\0${t.width}x${t.height}x${t.columns}`;function Xl(e,t,n,a){let i=Math.min(globalThis.devicePixelRatio||1,e.maxPixelRatio,Math.sqrt(Ul/Math.max(1,t*n)));return a<1&&i>1?Math.max(1,i*a):i}var Ut={atlas:(e,t,n)=>xi(e,t,n),shapes:e=>zl(e)},bi=(e,t)=>gi(e,t);function xi(e,t,n){let a=Tt(e.charset),i=document.createElement("canvas");i.width=t.atlasWidth,i.height=t.atlasHeight;let l=i.getContext("2d");l.fillStyle="#fff",l.textAlign="center",l.textBaseline="alphabetic";let c=ya(e,t),o=Math.max(1,t.height*e.glyphScale),f=`${e.fontWeight} ${o}px ${ri}, ${e.font}`;l.font=c;let d=l.measureText("M"),m=d.actualBoundingBoxAscent||t.height*e.glyphScale*.7,g=d.actualBoundingBoxDescent||0,w=(t.height+m-g)/2;a.forEach((x,F)=>{let v=F%t.columns*t.width+t.width/2,A=Math.floor(F/t.columns)*t.height+w,r=$r(x);if(l.save(),l.beginPath(),l.rect(v-t.width/2,A-w,t.width,t.height),l.clip(),r){l.font=f;let E=l.measureText(x),L=Math.max(E.width,(E.actualBoundingBoxLeft||0)+(E.actualBoundingBoxRight||0)),Y=(E.actualBoundingBoxAscent||o*.88)+(E.actualBoundingBoxDescent||o*.12),Q=Math.min(1,t.width*.94/Math.max(1,L),t.height*.94/Math.max(1,Y));l.translate(v,Math.floor(F/t.columns)*t.height+t.height/2),l.scale(Q,Q),l.translate(((E.actualBoundingBoxLeft||0)-(E.actualBoundingBoxRight||0))/2,((E.actualBoundingBoxAscent||o*.88)-(E.actualBoundingBoxDescent||o*.12))/2),l.fillText(x,0,0),l.font=c}else{let E=l.measureText(x).width;l.translate(v,A),E>t.width*.96&&l.scale(t.width*.96/E,1),l.fillText(x,0,0)}l.restore()});let T=!0,M=document.fonts;try{T=M?.check?M.check(c,a.join("")):!0}catch{}return n&&queueMicrotask(()=>{i.width=i.height=1}),{image:i,final:T}}function zl(e){let t=Tt(e.charset),n=new Uint8Array(t.length*16),a=an(60,e.cellAspect,1,t.length);try{let{image:i}=xi(e,a,!1),l=i,c=l.width,o=l.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,l.width,l.height).data;l.width=l.height=1,t.forEach((f,d)=>{let m=d%a.columns*a.width,g=Math.floor(d/a.columns)*a.height,w=new Float64Array(15),T=new Float64Array(15),M=0;for(let x=0;x<a.height;x++)for(let F=0;F<a.width;F++){let v=o[((g+x)*c+m+F)*4+3]/255,A=Math.min(4,Math.floor(x*5/a.height))*3+Math.min(2,Math.floor(F*3/a.width));w[A]+=v,T[A]++,M+=v}for(let x=0;x<15;x++)n[d*16+x]=Math.round(255*w[x]/Math.max(1,T[x]));n[d*16+15]=Math.round(255*M/(a.width*a.height))})}catch{}return n}var ql=(e,t)=>e.length===t.length&&e.every((n,a)=>n===t[a]);function vi(e,t={}){let n=s=>typeof HTMLElement<"u"&&s instanceof HTMLElement,a=s=>{let u=s.clear;return i(u)?{element:null,rest:{...s,clear:!1}}:n(u)?{element:{element:u},rest:{...s,clear:void 0}}:u&&typeof u=="object"&&n(u.element)?{element:u,rest:{...s,clear:void 0}}:{element:null,rest:s}},i=s=>!!s&&typeof s=="object"&&"rects"in s,l=a(t).element,c=i(t.clear)?t.clear:null,o=ma(a(t).rest),f=t.onError,d=e.ownerDocument,m=!d||typeof document>"u"||d===document,g=t.context??"auto",w=()=>{let s=e.clientWidth||0,u=e.clientHeight||0,b=Math.min(globalThis.devicePixelRatio||1,o.maxPixelRatio);return s*u*b*b},M=!m||g==="own"||g==="auto"&&va<Nl&&w()>=Hl?e.getContext("webgl2",on):null,x=!M&&m?ei():null,F=x?e.getContext("2d",{alpha:!0}):null,v=!!(x&&F),A=v?x.gl:M??e.getContext("webgl2",on);if(!A)throw new Error("WebGL2 is not available for the glyph field.");let r=A;v||va++;let E=ca(r),L=v?null:r.getContextAttributes(),Y=!!L&&Object.keys(on).every(s=>L[s]===on[s]),Q=v?null:new xr(r,()=>{Lt()&&he()}),re=()=>v?x.frames:Q;v&&ti(e,!0),e.setAttribute("role","img"),e.setAttribute("aria-label",t.label??"ASCII artwork"),e.dataset.renderer="glyph-field";let J=!1,ne=v?null:r.getExtension("KHR_parallel_shader_compile"),_=null,ee=null,K=null,S,D,Z=null,q=null,C=[],U=[],H=null,te=!1,le=null,pe=null,De=[],V=0,ae=0,Re=1,Me=0,xe=an(o.cellSize,o.cellAspect,1,2),Le=2,Te=0,$e=0,tt=0,O=null,ve=!1,He=null,Ke=0,de=0,Ye=0,Xe=null,Fe=0,rt=0,ht=0,nt=!0,dt=0,at=[0,1],ot=-1/0,Tr=-1/0,Fr=!1,Bt=Il(),it=new Float32Array(16),Qe=!1,tr=0,mt=0,se=!0,Ve=!1,ke=!1,At=!1,h=!1,P=!0,R=(t.effects??[]).slice(0,4),ge=!!t.live,ce=[],j={target:null,at:[-1,-1],presence:0,data:new Float32Array(32)},ue=null,me=null,I=1/60,B=0,X=0,ie=[],fe=new Float32Array(16),Ce=()=>{if(!l)return;let{element:s,padding:u=32,feather:b=.16,shape:y="rect",pointer:p=0}=l,k=fi(e.getBoundingClientRect(),s.getBoundingClientRect(),u,b,y),$=k&&p>0?{...k,pointer:Math.min(1,Math.max(0,p))}:k,W=o.clear;JSON.stringify(W)!==JSON.stringify($)&&(o={...o,clear:$},se=!0)},Se=null,Ge=new Uint8Array(0),Ie=0,ze=0,_e=!1,lt=null,Ze=new Float64Array(0),st=!0,Ti=()=>{if(!c){_e&&(_e=!1,se=!0);return}let s=c.rects,u=typeof s=="function"?s():s;if(u===lt&&!st)return;lt=u;let b=e.getBoundingClientRect(),[y,p]=di(b.width,b.height),k=new Float64Array(u.length*4+6);k[0]=b.left,k[1]=b.top,k[2]=b.width,k[3]=b.height,k[4]=c.padding??8,k[5]=c.softness??28,u.forEach((W,oe)=>{k[6+oe*4]=W.left,k[7+oe*4]=W.top,k[8+oe*4]=W.width,k[9+oe*4]=W.height});let $=!st&&k.length===Ze.length&&k.every((W,oe)=>W===Ze[oe]);st=!1,!($&&_e)&&(Ze=k,Ge=mi(u,b,y,p,k[4],k[5],Ge),!ke&&(Se??(Se=Je(r.LINEAR)),r.bindTexture(r.TEXTURE_2D,Se),r.pixelStorei(r.UNPACK_ALIGNMENT,1),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),y!==Ie||p!==ze?r.texImage2D(r.TEXTURE_2D,0,r.R8,y,p,0,r.RED,r.UNSIGNED_BYTE,Ge):r.texSubImage2D(r.TEXTURE_2D,0,0,0,y,p,r.RED,r.UNSIGNED_BYTE,Ge),r.pixelStorei(r.UNPACK_ALIGNMENT,4),Ie=y,ze=p,_e=!0,se=!0))},Ta=()=>{se=!0,he()},Fa=!1,cn=()=>{let s=!!c&&typeof c.rects=="function"&&typeof window<"u"&&typeof window.addEventListener=="function";s!==Fa&&(Fa=s,s?window.addEventListener("scroll",Ta,{passive:!0,capture:!0}):window.removeEventListener("scroll",Ta,{capture:!0}))},un=s=>s==="lantern"||s==="loupe"||s==="reveal",we={target:null,at:null,strength:0,trail:[]},rr=new Float32Array(36),Ue=null,pt=null,wr=!1,wa=()=>{if(!V||!ae)return null;let s=V/ae,u=Math.round(s>=1?128:128*s),b=Math.round(s>=1?128/s:128);return(!Ue||Ue.width!==u||Ue.height!==b)&&(Ue=new Kr(u,b),pt||(pt=Je(r.LINEAR)),r.bindTexture(r.TEXTURE_2D,pt),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,u,b,0,r.RGBA,r.UNSIGNED_BYTE,Ue.pixels),wr=!0),Ue},Fi=s=>{let u=wa();return!u||!u.active?!1:(u.step(s),r.bindTexture(r.TEXTURE_2D,pt),r.texSubImage2D(r.TEXTURE_2D,0,0,0,u.width,u.height,r.RGBA,r.UNSIGNED_BYTE,u.pixels),wr=!0,!0)},be=null,Wt=null,fn=new Uint8Array(0),gt=!1,nr=null,Nt=null,hn=-1,ka=[-.5,-.8],kr=[0,0],Aa=()=>{if(!(!be||!O))try{if(Nt??(Nt=document.createElement("canvas").getContext("2d",{willReadFrequently:!0})),!Nt)return;let s=O instanceof HTMLVideoElement,u=s?be.cols>>1:be.cols,b=s?be.rows>>1:be.rows,y=Nt.canvas;y.width!==u||y.height!==b?(y.width=u,y.height=b):Nt.clearRect(0,0,u,b);let p=Ke||1,k=de||1;Nt.drawImage(O,et.offset[0]*p,et.offset[1]*k,et.scale[0]*p,et.scale[1]*k,0,0,u,b),nr=ai(Nt.getImageData(0,0,u,b).data,u,b,nr),kr[0]=u,kr[1]=b,ii(be,nr,ka,u,b)}catch{}},Ra=(s,u,b)=>{if(!V||!ae)return;let y=V/ae,p=Math.round(y>=1?128:128*y),k=Math.round(y>=1?128/y:128);(!be||be.cols!==p||be.rows!==k)&&(be=new en(p,k),nr=null,fn=new Uint8Array(p*k*4),Wt??(Wt=Je(r.LINEAR)),r.bindTexture(r.TEXTURE_2D,Wt),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,p,k,0,r.RGBA,r.UNSIGNED_BYTE,null)),be.base=Math.min(p,k)*1.1,be.mass=0,be.calm=7,be.fade=1.6,Aa(),hn=ht,be.drop(s*(p-1),u*(k-1),b,2.2),he()},wi=s=>{if(!be?.live||!Wt)return gt?(gt=!1,!0):!1;O instanceof HTMLVideoElement&&hn!==ht&&(Aa(),hn=ht),be.step(s,.45+.55*Math.exp(-be.age/.7));let u=Math.min(1,Math.exp(-(be.age-.9)/.5));return u<.02?(be.clear(),gt=!1,!0):(li(be,nr??new Float32Array(0),ka,fn,u,kr[0],kr[1]),r.bindTexture(r.TEXTURE_2D,Wt),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.texSubImage2D(r.TEXTURE_2D,0,0,0,be.cols,be.rows,r.RGBA,r.UNSIGNED_BYTE,fn),gt=!0,!0)},ki=(s,u)=>{let b=o.lantern,y=we.target;if(y){let k=we.at;if(!k)we.at=[y[0],y[1]];else if(bt())k[0]=y[0],k[1]=y[1];else{let oe=1-Math.exp(-b.follow*s);k[0]+=(y[0]-k[0])*oe,k[1]+=(y[1]-k[1])*oe}let $=we.at,W=we.trail[we.trail.length-1];b.trail>0&&(!W||u-W.born>28&&Math.hypot($[0]-W.x,$[1]-W.y)>.004)&&(we.trail.push({x:$[0],y:$[1],born:u}),we.trail.length>12&&we.trail.shift())}we.strength+=((y?1:0)-we.strength)*(1-Math.exp(-s*(y?9:5)));let p=we.trail;for(let k=p.length-1;k>=0;k--)b.trail>0&&u-p[k].born<b.trail*4e3||p.splice(k,1);rr.fill(0);for(let k=0;k<p.length;k++){let $=p[k];rr[k*3]=$.x,rr[k*3+1]=$.y,rr[k*3+2]=.55*Math.exp(-(u-$.born)/1e3/Math.max(.01,b.trail))}return we.strength>.003||p.length>0},dn=0,Sa=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):null,La=!!Sa?.matches,bt=()=>o.respectReducedMotion&&La,mn,Ai=new Promise(s=>{mn=s}),Rt=!0,Ht=s=>f?.(s instanceof Error?s:new Error(String(s))),Ca=(s,u)=>{let b=r.createShader(s);return De.push(b),r.shaderSource(b,u),r.compileShader(b),b},ar=s=>{if(v)return x.program(s);pe??(pe=Ca(r.VERTEX_SHADER,yo));let u=r.createProgram(),b=Ca(r.FRAGMENT_SHADER,s);return r.attachShader(u,pe),r.attachShader(u,b),r.linkProgram(u),{program:u,locations:null,fragment:b}},Ar=(s,u=!1)=>{if(s.locations)return!0;if(v)return x.linked(s,u);let{program:b,fragment:y}=s;if(!u&&ne&&!r.getProgramParameter(b,ne.COMPLETION_STATUS_KHR))return!1;if(!r.getProgramParameter(b,r.LINK_STATUS)){if(r.isContextLost())return!1;throw new Error(r.getShaderInfoLog(y)||r.getProgramInfoLog(b)||"Glyph field program failed to link.")}let p={};for(let k=r.getProgramParameter(b,r.ACTIVE_UNIFORMS)-1;k>=0;k--){let $=r.getActiveUniform(b,k).name.replace(/\\[0\\]$/,"");p[$]=r.getUniformLocation(b,$)}return s.locations=p,!0},pn=(s=!1)=>{if(!_||!ee)return!1;try{if(!Ar(_,s))return!1}catch(u){if(!R.length)throw u;let b=R.map(y=>y.name).join(", ");return Ln([]),Sr(),Ht(new Error(`Field effects (${b}) did not compile, so the field draws without them. ${u instanceof Error?u.message:String(u)}`)),!1}return Ar(ee,s)},Je=s=>{let u=r.createTexture();return r.bindTexture(r.TEXTURE_2D,u),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,s),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,s===r.LINEAR_MIPMAP_LINEAR?r.LINEAR:s),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),u},gn=()=>{q&&(r.deleteTexture(q.ink),r.deleteTexture(q.under),r.deleteFramebuffer(q.buffer),q.glow&&r.deleteTexture(q.glow),q=null)},_a=()=>ui(o.cellFit,o.cellSize,o.cellAspect,Re,V,ae,xe),Ri=()=>{let[s,u]=_a(),b=Math.ceil(V/s-1e-4),y=Math.ceil(ae/u-1e-4),p=o.post.bloom>0;if(q&&q.columns===b&&q.rows===y&&!!q.glow===p)return q;gn();let k=()=>{let ut=Je(r.NEAREST);return r.texStorage2D(r.TEXTURE_2D,1,J?r.RGBA8:r.RGBA16F,b,y),ut},$=k(),W=k(),oe=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,oe),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,$,0),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT1,r.TEXTURE_2D,W,0);let qe=null;return p&&(qe=Je(r.LINEAR_MIPMAP_LINEAR),r.texStorage2D(r.TEXTURE_2D,Math.floor(Math.log2(Math.max(b,y)))+1,r.RGBA8,b,y),r.bindFramebuffer(r.FRAMEBUFFER,oe),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT2,r.TEXTURE_2D,qe,0)),r.drawBuffers(qe?[r.COLOR_ATTACHMENT0,r.COLOR_ATTACHMENT1,r.COLOR_ATTACHMENT2]:[r.COLOR_ATTACHMENT0,r.COLOR_ATTACHMENT1]),q={ink:$,under:W,glow:qe,buffer:oe,columns:b,rows:y}},bn=()=>!!o.fluid&&Jt(o)==="fluid",xn=()=>{H?.release(),te=!1,C.forEach(s=>r.deleteTexture(s)),U.forEach(s=>r.deleteFramebuffer(s)),C=[],U=[]};function Pa(){K&&!v&&r.deleteProgram(K.program),K=ar(Mo(J)),v?H?.release():H?.dispose(),H=J?null:To(r,ar,s=>Ar(s))}let Da=()=>{xn();let s=o.fluid;if(!s||!bn()||!V||!ae)return;K||Pa();let u=s.resolution,b=V/ae;if(Te=b>=1?u:Math.max(8,Math.round(u*b)),$e=b>=1?Math.max(8,Math.round(u/b)):u,te=!!H&&H.resize(Te,$e),te){tt=0;return}let y=()=>{xn();for(let p=0;p<2;p++){let k=Je(r.LINEAR);r.texImage2D(r.TEXTURE_2D,0,J?r.RGBA8:r.RGBA16F,Te,$e,0,r.RGBA,J?r.UNSIGNED_BYTE:r.HALF_FLOAT,null);let $=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,$),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,k,0),C.push(k),U.push($)}return r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE};if(!y()){if(J)throw new Error("The glyph field could not allocate its fluid buffers.");J=!0,Sr(),Pa(),y()}for(let p of U)r.bindFramebuffer(r.FRAMEBUFFER,p),r.viewport(0,0,Te,$e),r.clearColor(J?.5:0,J?.5:0,0,1),r.clear(r.COLOR_BUFFER_BIT);r.bindFramebuffer(r.FRAMEBUFFER,null),tt=0},Rr=-1,or=!1,vn=s=>s.post.bloom>0||s.post.scanlines>0||s.post.grain>0||s.post.chroma>0||s.post.curvature>0;function Sr(){_&&!v&&r.deleteProgram(_.program),ee&&!v&&r.deleteProgram(ee.program),gn(),_=ar(Nr(J,R)),Rr=It.indexOf(o.mark),or=vn(o),ee=ar(fr(Rr,or)),(v?!x.canCompileInParallel:!ne)&&pn(!0)}let Ga=()=>ya(o,xe),yn=()=>{se=!0,he()},En=()=>gi(o,xe),Mn=()=>{if(Le=Tt(o.charset).length,xe=an(o.cellSize,o.cellAspect,Re,Le),Me=Re,v){let b=En();if(Z?.key!==b){let y=Z;Z=x.atlas(b,Tn,yn),x.releaseAtlas(y,yn),S=Z.texture}se=!0;return}let{image:u}=Tn();r.bindTexture(r.TEXTURE_2D,S),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,r.RGBA,r.UNSIGNED_BYTE,u),typeof u.getContext=="function"&&(u.width=u.height=1),se=!0};function Tn(){return Ut.atlas(o,xe,v)}let Ia=typeof document>"u"?void 0:document.fonts,Fn=()=>{if(!Ia?.load)return;let s=Ga();Ia.load(s,Tt(o.charset).join("")).then(()=>{if(!(Ve||ke||Ga()!==s)){if(_r++,!v){Mn(),he();return}Z&&!Z.final&&Z.key===En()&&x.paintAtlas(Z,Tn)}},()=>{})},Ua=s=>s.trim().replace(/^["\']|["\']$/g,"").toLowerCase(),Si=s=>{let u=s.fontfaces??[],b=o.font.split(",").map(Ua);u.some(y=>b.includes(Ua(y.family)))&&Fn()},wn=()=>{if(at=[0,1],Dr=!1,!(!O||o.levels==="none"))try{let s=document.createElement("canvas");s.width=s.height=64;let u=s.getContext("2d",{willReadFrequently:!0});O===Xe&&(u.imageSmoothingQuality="medium"),u.drawImage(O,0,0,64,64),at=ga(u.getImageData(0,0,64,64).data)}catch{at=[0,1]}},Xt=null,Lr=null,zt=!1,xt=-1/0,Cr=new Uint8Array(0),qt=null,kn=()=>{if(zt=!1,lr=!1,!O||o.scope==="all")return;let s=Ke||1,u=de||1,b=Math.max(8,Math.round(s>=u?96:96*s/u)),y=Math.max(8,Math.round(u>=s?96:96*u/s));try{if(qt??(qt=document.createElement("canvas").getContext("2d",{willReadFrequently:!0})),!qt)return;let p=qt.canvas;p.width!==b||p.height!==y?(p.width=b,p.height=y):qt.clearRect(0,0,b,y),qt.drawImage(O,0,0,b,y),Oa(qt.getImageData(0,0,b,y).data,b,y)}catch{return}},Oa=(s,u,b)=>{if(zt=!1,lr=!1,!(!O||o.scope==="all")&&(Lr=Yr(s,u,b,null,Lr),Lr.key!=="none")){Cr.length!==u*b*4&&(Cr=new Uint8Array(u*b*4));for(let y=0;y<u*b;y++)Cr[y*4+3]=Math.round(Lr.subject[y]*255);Xt??(Xt=Je(r.LINEAR)),r.bindTexture(r.TEXTURE_2D,Xt),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,u,b,0,r.RGBA,r.UNSIGNED_BYTE,Cr),zt=!0}},St=null,An="",_r=0,Ba="",Wa=null,Na=null,Ha=-1,vt=!1,Vt=null,ir={levels:!1,scope:!1},Pr=0,Rn=-1/0,ct,Dr=!1,lr=!1,Li=()=>{let s=Vt?.poll();s&&(ir.levels&&o.levels!=="none"&&(at=ga(s.data)),ir.scope&&Oa(s.data,s.width,s.height),(ir.levels||ir.scope)&&(se=!0))},Xa=null,za=0,qa=0,sr=()=>{if(!O)return;let s=performance.now(),u=O instanceof HTMLVideoElement||ge;u&&ct===void 0&&(ct=Ao(r));let b=u&&!!ct;u&&!b&&Li(),Pr++;let y=Pr-Rn>=8,p=!u||ot===-1/0?"now":s-ot>1500&&y&&o.levels!=="none"?"later":null,k=!u||xt===-1/0?"now":s-xt>160&&y&&o.scope!=="all"&&o.hover!=="none"?"later":null;!b&&p==="now"&&(wn(),ot=s),!b&&k==="now"&&(kn(),xt=s),r.bindTexture(r.TEXTURE_2D,D),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1);try{let $=O,W=$.videoWidth||$.naturalWidth||$.width,oe=$.videoHeight||$.naturalHeight||$.height;if(Xa===D&&za===W&&qa===oe&&W&&oe?r.texSubImage2D(r.TEXTURE_2D,0,0,0,r.RGBA,r.UNSIGNED_BYTE,O):(r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,r.RGBA,r.UNSIGNED_BYTE,O),Xa=D,za=W,qa=oe),u?vt=!0:(r.generateMipmap(r.TEXTURE_2D),vt=!1),rt=W*oe*4*4/3,b){let jt=!!p&&o.levels!=="none",ur=!!k&&o.scope!=="all"&&o.hover!=="none";(jt||ur)&&(vt&&(r.generateMipmap(r.TEXTURE_2D),vt=!1),jt&&(ct.measureLevels(D,W,oe),Dr=!0),ur&&(ct.measureScope(D,W,oe),lr=!0,zt=!0),Rn=Pr,se=!0),p&&(ot=s),k&&(xt=s);return}let qe=p==="later",ut=k==="later";(qe||ut)&&!Vt?.pending&&(Vt??(Vt=Fo(r)),vt&&(r.generateMipmap(r.TEXTURE_2D),vt=!1),Vt.request(D,W,oe,128)?(ir={levels:qe,scope:ut},Rn=Pr,qe&&(ot=s),ut&&(xt=s)):(qe&&(wn(),ot=s),ut&&(kn(),xt=s)))}catch($){Ht($)}},Va=()=>{Vt=null,St=null,An="",J=!r.getExtension("EXT_color_buffer_float")&&!r.getExtension("EXT_color_buffer_half_float"),Sr(),le=v?x.vertexArray():r.createVertexArray(),v||(S=Je(r.NEAREST)),D=Je(r.LINEAR_MIPMAP_LINEAR),r.bindTexture(r.TEXTURE_2D,D),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,1,1,0,r.RGBA,r.UNSIGNED_BYTE,new Uint8Array([0,0,0,255])),r.generateMipmap(r.TEXTURE_2D),V=ae=0,Me=0,Lt(),Fn(),O&&sr()};function Lt(){let s=e.clientWidth||e.clientHeight?{width:e.clientWidth,height:e.clientHeight}:e.getBoundingClientRect();Fr=!s.width||!s.height;let u=Xl(o,s.width,s.height,re().scale),b=Math.max(1,Math.round(s.width*u)),y=Math.max(1,Math.round(s.height*u));if(b===V&&y===ae&&u===Re)return!1;let p=!V||Math.abs(b/y-V/ae)>.01;return Re=u,V=b,ae=y,e.width=V,e.height=ae,Me!==Re&&Mn(),(p||bn()&&!C.length&&!te)&&Da(),se=!0,!0}let Ci=()=>h||X>=2&&!(O instanceof HTMLVideoElement)?!1:O instanceof HTMLVideoElement&&!O.paused&&!O.ended?!0:bt()?!1:!O&&o.scene!=="none"||o.drift>0||o.post.grain>0||R.some(u=>u.animate),_i=(s,u)=>{let b=o.fluid;if(!b||!U.length&&!te||(te?!H?.ready():!K||!Ar(K)))return;let y=V/ae,p=me;if(me=null,te&&H){let oe=5200*b.force*(bt()?.35:1);p&&(dn=u+Math.min(9,6/Math.max(.3,b.dissipation))*1e3),H.step(p?{from:p.from,to:p.to,force:[(p.to[0]-p.from[0])*oe,(p.to[1]-p.from[1])*oe]}:null,{dt:Math.min(s,1/60),radius:b.radius*1.1,curl:b.curl,dissipation:b.dissipation,aspect:y});return}let k=0,$=0;if(p){let oe=(bt()?1:3)*b.force;k=(p.to[0]-p.from[0])*y*oe*4,$=(p.to[1]-p.from[1])*oe*4,dn=u+7/Math.min(b.dissipation,b.dissipation*1.1)*1e3}let W=K.locations;r.bindFramebuffer(r.FRAMEBUFFER,U[1-tt]),r.viewport(0,0,Te,$e),r.useProgram(K.program),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,C[tt]),Ae(r,W.uPrevious,0),We(r,W.uSize,Te,$e),N(r,W.uAspect,y),N(r,W.uDt,s),N(r,W.uDecay,b.dissipation),N(r,W.uEnergyDecay,b.dissipation*1.1),N(r,W.uRadius,b.radius),N(r,W.uSplat,p?1:0),We(r,W.uFrom,p?.from[0]??0,p?.from[1]??0),We(r,W.uTo,p?.to[0]??0,p?.to[1]??0),We(r,W.uForce,k,$),r.drawArrays(r.TRIANGLES,0,3),tt=1-tt},ja=null,Gr=new Float32Array(18),cr=[0,0,0],$a=[1,1,1],Ka=[0,0,0,0],et=pa(1,1,1,1,"cover"),Ya=null,Qa=0,Za=0,Ja=0,eo=0,Pi=()=>{ja!==o&&(ja=o,cr=yr(o.ink),$a=yr(o.highlight==="auto"?"#ffffff":o.highlight),Ka=o.background==="transparent"?[0,0,0,0]:[...yr(o.background),1],Gr.fill(0),o.ramp.forEach((s,u)=>Gr.set(yr(s),u*3))),(Ya!==o||Qa!==V||Za!==ae||Ja!==Ke||eo!==de)&&(Ya=o,Qa=V,Za=ae,Ja=Ke,eo=de,et=pa(V,ae,Ke||1,de||1,o.fit,o.focus))},to=()=>{Pi(),v?x.begin(V,ae):Q.begin();let s=o.fluid,u=O&&Fe?xe.height/ae*Fe*et.scale[1]:1,b=o.sample==="point"?0:Math.max(0,Math.log2(Math.max(1,u))-.5);vt&&O&&(b>0||o.backdrop>0)&&(r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,D),r.generateMipmap(r.TEXTURE_2D),vt=!1);let y=Ri(),p=_.locations,k=ee.locations,$=Jt(o),W=!bt();r.bindFramebuffer(r.FRAMEBUFFER,y.buffer),r.viewport(0,0,y.columns,y.rows),r.useProgram(_.program),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,D),Ae(r,p.uSource,0),r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,(te?H?.velocity:C[tt])??D),Ae(r,p.uFluid,2),r.activeTexture(r.TEXTURE3),r.bindTexture(r.TEXTURE_2D,pt??D),Ae(r,p.uTrailMap,3),r.activeTexture(r.TEXTURE6),r.bindTexture(r.TEXTURE_2D,(lr?ct?.scope:Xt)??D),Ae(r,p.uScope,6);let oe=Dr&&O&&o.levels==="auto"?ct?.levels??null:null;r.activeTexture(r.TEXTURE11),r.bindTexture(r.TEXTURE_2D,oe??D),Ae(r,p.uLevelMap,11),N(r,p.uLevelsFromMap,oe?1:0),r.activeTexture(r.TEXTURE7),r.bindTexture(r.TEXTURE_2D,Wt??D),Ae(r,p.uTapMap,7),N(r,p.uTapOn,gt&&O&&ve?1:0),N(r,p.uScopeMode,zt&&o.scope!=="all"?o.scope==="subject"?1:2:0),N(r,p.uFluidMode,te?1:0),Ae(r,p.uHoverMode,$==="fluid"?1:$==="lantern"?2:$==="trail"&&wr?3:$==="loupe"?4:$==="reveal"?5:0),N(r,p.uTrailAmount,o.trail.strength),Bl(r,p.uLight,we.at?.[0]??-1,we.at?.[1]??-1,un($)?we.strength:0),Er(r,p.uTrail,rr),N(r,p.uLightRadius,o.lantern.radius),N(r,p.uLightGain,o.lantern.strength),N(r,p.uClock,performance.now()/1e3),N(r,p.uFlicker,W?1:0),We(r,p.uFluidTexel,1/Math.max(1,Te),1/Math.max(1,$e)),We(r,p.uResolution,V,ae);let[qe,ut]=_a();We(r,p.uCell,qe,ut),N(r,p.uCount,Le),N(r,p.uBlend,o.blend==="on"||Le<=9&&(o.blend==="coarse"||o.blend==="auto"&&ve)?1:0),Ft(r,p.uSourceMap,et.scale[0],et.scale[1],et.offset[0],et.offset[1]),Ae(r,p.uScene,O?0:vo(o.scene)),Ae(r,p.uMark,It.indexOf(o.mark)),N(r,p.uOrder,o.glyphOrder==="text"?1:o.glyphOrder==="scatter"&&o.mark==="glyph"?2:0);let jt=o.sample==="shape"&&!!O&&o.mark==="glyph"&&o.glyphOrder!=="text"&&o.glyphOrder!=="scatter"&&xe.height>=8;if(jt){(Wa!==o||Na!==xe||Ha!==_r)&&(Wa=o,Na=xe,Ha=_r,Ba=`${En()}|${_r}`);let _t=Ba;if(An!==_t||!St){An=_t;let Pt=Ut.shapes(o);r.activeTexture(r.TEXTURE9),St??(St=Je(r.NEAREST)),r.bindTexture(r.TEXTURE_2D,St),r.pixelStorei(r.UNPACK_ALIGNMENT,1),r.texImage2D(r.TEXTURE_2D,0,r.R8,16,Math.max(1,Pt.length/16),0,r.RED,r.UNSIGNED_BYTE,Pt),r.pixelStorei(r.UNPACK_ALIGNMENT,4)}}r.activeTexture(r.TEXTURE9),r.bindTexture(r.TEXTURE_2D,jt&&St||D),Ae(r,p.uShapes,9),N(r,p.uShapeOn,jt?1:0),N(r,p.uShapeLod,Math.max(0,Math.log2(Math.max(1,u/5))-.5)),N(r,p.uShapeTone,_l),N(r,p.uShapeWindow,Pl),N(r,p.uShapeGate,Dl);let ur=o.glyphOrder==="text"&&o.textRepeat==="row"?hi(o.charset):[];it.fill(0),it.set(ur),Wl(r,p.uWords,it),N(r,p.uWordCount,ur.length/2),N(r,p.uScale,o.scale);let Pe=o.clear;Ft(r,p.uClear,Pe?Pe.x:0,Pe?Pe.y:0,Pe?Pe.width:0,Pe?Pe.height:0),N(r,p.uClearFeather,Pe?Pe.feather:.1),N(r,p.uClearShape,Pe&&Pe.shape==="rect"?1:0),N(r,p.uClearPointer,Pe?Pe.pointer??0:0),r.activeTexture(r.TEXTURE8),r.bindTexture(r.TEXTURE_2D,Se??D),Ae(r,p.uClearMap,8);let co=_e&&!!c&&!!Se;N(r,p.uClearMapOn,co?Math.min(1,Math.max(0,c.strength??.85)):0),N(r,p.uClearBend,co?Math.min(1,Math.max(0,c.bend??.5))*.035:0),We(r,p.uClearTexel,1/Math.max(1,Ie),1/Math.max(1,ze));let Xi=performance.now();fe.fill(0);for(let _t=0;_t<ie.length;_t++){let Pt=ie[_t],Ur=_t*4;fe[Ur]=Pt.x,fe[Ur+1]=Pt.y,fe[Ur+2]=(Xi-Pt.born)/1e3,fe[Ur+3]=Pt.strength}xa(r,p.uPulse,fe),Er(r,p.uInk,cr),Er(r,p.uRamp,Gr),N(r,p.uRampCount,o.color==="source"?0:o.ramp.length),Er(r,p.uHighlight,$a),N(r,p.uHighlightAuto,o.highlight==="auto"?1:0),xa(r,p.uBackground,Ka),N(r,p.uBrightness,o.brightness),N(r,p.uContrast,o.contrast),N(r,p.uGamma,o.gamma),N(r,p.uInvert,o.invert?1:0),N(r,p.uVignette,o.vignette),N(r,p.uSourceColor,o.color==="source"?1:0),N(r,p.uRefraction,s?s.refraction*(W?1:.25):0),N(r,p.uGlow,s?s.glow:0),N(r,p.uTime,mt),N(r,p.uDrift,W?o.drift:0),N(r,p.uFluidOn,s&&$==="fluid"&&(C.length||te)?1:0),N(r,p.uLod,b),N(r,p.uSaturation,o.saturation),N(r,p.uShade,o.shade),N(r,p.uBackdrop,O?o.backdrop:0),We(r,p.uLevels,O&&o.levels==="auto"?at[0]:0,O&&o.levels==="auto"?at[1]:1),R.length&&Gi(_.locations),r.bindVertexArray(le),r.drawArrays(r.TRIANGLES,0,3),y.glow&&(r.activeTexture(r.TEXTURE10),r.bindTexture(r.TEXTURE_2D,y.glow),r.generateMipmap(r.TEXTURE_2D)),r.bindFramebuffer(r.FRAMEBUFFER,null),r.viewport(0,0,V,ae),r.useProgram(ee.program),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,S),Ae(r,k.uAtlas,1),r.activeTexture(r.TEXTURE4),r.bindTexture(r.TEXTURE_2D,y.ink),Ae(r,k.uCells,4),r.activeTexture(r.TEXTURE5),r.bindTexture(r.TEXTURE_2D,y.under),Ae(r,k.uUnder,5),We(r,k.uResolution,V,ae),We(r,k.uCell,xe.width,xe.height),We(r,k.uPitch,qe,ut),N(r,k.uColumns,xe.columns),N(r,k.uDotScale,o.dotScale),We(r,k.uDir,Math.cos(o.markAngle*Math.PI/180),Math.sin(o.markAngle*Math.PI/180)),Ae(r,k.uMark,It.indexOf(o.mark)),Ft(r,k.uLine,o.linePitch,o.lineWeight,o.sparkle,0),Ft(r,k.uInlay,o.accents,o.shuffle,Math.floor(mt*7),nn(o.charset).length),N(r,k.uSourceColor,o.color==="source"?1:0),Er(r,k.uRamp,Gr),N(r,k.uRampCount,o.color==="source"?0:o.ramp.length),Ft(r,k.uFade,cr[0],cr[1],cr[2],o.mark==="inlay"||o.glyphOrder!=="tone"&&o.mark==="glyph"?1:0);let $t=o.post;r.activeTexture(r.TEXTURE10),r.bindTexture(r.TEXTURE_2D,y.glow??D),Ae(r,k.uGlow,10),Ft(r,k.uPost,y.glow?$t.bloom:0,$t.bloomRadius,$t.scanlines,$t.grain),Ft(r,k.uPost2,$t.chroma,$t.curvature,mt,2),r.drawArrays(r.TRIANGLES,0,3),v&&x.present(F,V,ae)},Sn=typeof document<"u"&&document.hidden,ro=()=>!Ve&&!ke&&!At&&!Fr&&(P||Rt)&&!Sn;function Ln(s){ce.forEach(b=>b()),R=s.slice(0,4);let u=()=>{se=!0,he()};ce=R.map(b=>b.subscribe(u)),R.length||(j.target=null,j.presence=0)}function Di(s){let u=j.target&&!h?1:0,b=!1;if(j.target){j.presence===0&&(j.at=[...j.target]);let y=1-Math.exp(-s/.035),p=j.target[0]-j.at[0],k=j.target[1]-j.at[1];Math.abs(p)+Math.abs(k)>1e-4&&(j.at=[j.at[0]+p*y,j.at[1]+k*y],b=!0)}if(j.presence!==u){let y=s/.15;j.presence=u>j.presence?Math.min(u,j.presence+y):Math.max(u,j.presence-y),b=!0}return b}function Gi(s){xa(r,s.uFx,bo(R,j.data)),Ft(r,s.uFxPointer,j.at[0],j.at[1],j.presence,bt()?0:1),N(r,s.uFxTime,mt)}Ln(R);let Ir=s=>{if(Qe=!1,!ro())return;let u=performance.now(),b=(s-tr)/1e3,y=Math.min(1/30,Math.max(1/480,b));tr=s,I=I*.9+Math.min(b,.25)*.1,B=I>1/24?B+1:0;try{re().overloaded&&X<2&&B>10&&(X=2),B>45&&X<2&&re().atMinimum&&(B=0,X++,X===1&&Re>1?(o={...o,maxPixelRatio:1},Lt()):X=2);let p=pn(),k=Ci();k&&(mt+=y*o.speed),ge&&O&&!(O instanceof HTMLVideoElement)&&!h&&(sr(),se=!0),O instanceof HTMLVideoElement&&O.readyState>=2&&nt&&("requestVideoFrameCallback"in O?nt=!1:nt=!0,sr(),ht++,se=!0);let $=Jt(o),W=$==="fluid"&&(me!==null||s<dn);if(W?_i(y,s):me=null,un($)&&(W=ki(y,s)||W),$==="trail"){let oe=!!Ue?.active;W=Fi(y)||W,oe&&!Ue?.active&&(se=!0)}if((be?.live||gt)&&(W=wi(y)||W,gt||(se=!0)),R.length&&Di(y)&&(W=!0),ie.length){for(let oe=ie.length-1;oe>=0;oe--)s-ie[oe].born>=2400&&ie.splice(oe,1);W=!0,ie.length||(se=!0)}c&&Ti(),p&&(W||se||k&&s-Tr>=Bt*Xo())&&(to(),Tr=s,se=!1,Rt&&(!Ye||O)&&(Rt=!1,mn())),(k||W||me||!p||ge&&O&&!h)&&(Qe=!0,aa(Ir)),Q&&!ke&&Q.end(s,performance.now()-u)}catch(p){At=!0,Ht(p)}};function he(){Qe||!ro()||(tr=performance.now(),Qe=!0,aa(Ir))}let Cn=(s,u)=>{let b=e.getBoundingClientRect();if(!b.width||!b.height)return null;let y=(s-b.left)/b.width,p=(u-b.top)/b.height;return y<-.05||y>1.05||p<-.05||p>1.05?null:[y,1-p]},_n=s=>{R.length&&!h&&(j.target=s?[s[0],1-s[1]]:null,he());let u=Jt(o);if(u==="none"||h){ue=null,we.target=null;return}if(un(u)){we.target=s?[s[0],1-s[1]]:null,ue=null,he();return}if(u==="trail"){let b=wa();if(!b)return;s?b.move(s[0],1-s[1],o.trail.radius,performance.now()):b.leave(),ue=null,he();return}if(!s){ue=null;return}ue&&(me=me?{from:me.from,to:s}:{from:ue,to:s}),ue=s,he()},Ii=s=>{s.type==="pointerdown"&&Oi(s);let u=Cn(s.clientX,s.clientY);no===window&&(ao.inside=!!u),_n(u)},Ui=()=>{ue=null,Ue?.leave(),j.target&&(j.target=null,he()),we.target&&(we.target=null,he())},no=t.interactionTarget??window,ao={target:no,move:Ii,leave:Ui,near:()=>P},Ct=[Vo(ao)];function Oi(s){if(o.tap==="none"||!O||!ve||h||Ve||bt()||s.button!==0||typeof Element<"u"&&s.target instanceof Element&&s.target.closest("button, a, input, select, summary, textarea, label"))return;let u=Cn(s.clientX,s.clientY);!u||u[0]<0||u[0]>1||u[1]<0||u[1]>1||(o.tap==="surface"?Ra(u[0],1-u[1],1):(ie=[...ie,{x:u[0],y:1-u[1],born:performance.now(),strength:1}].slice(-4),he()))}let Pn=()=>{let s=Lt();Ce(),c&&(st=!0,se=!0),(s||se)&&he()},Dn=l?jr(l.element,Pn):()=>{};Ct.push(jr(e,Pn),()=>Dn()),Ct.push(Jo(e,"25% 0px",s=>{P=s.isIntersecting,P&&(se=!0,he())})),Ct.push(jo(()=>{Sn=document.hidden,Sn||(se=!0,he())})),Ct.push($o(()=>{La=!!Sa?.matches,se=!0,he()})),Ct.push(Ko(Si)),cn(),Ct.push(()=>{c=null,cn()});let Gn=s=>{s?.preventDefault(),ke=!0,v||E(),Qe&&oa(Ir),Qe=!1},In=()=>{ke=!1,v?r=x.gl:E(),Q?.reset(),De.length=0,pe=null,Z=null,_=ee=K=null,q=null,C=[],U=[],H=null,te=!1,pt=null,Ue=null,wr=!1,Xt=null,zt=!1,Wt=null,be=null,gt=!1,ko(r),ct=void 0,Dr=lr=!1,Se=null,_e=!1,Ie=ze=0,st=!0;try{Va(),se=!0,he()}catch(s){Ht(s)}},oo={lost:()=>Gn(),restored:In,rescale:()=>{Lt()&&he()},size:()=>[V,ae],bytes:()=>{let s=J?4:8;return V*ae*4+rt+(q?q.columns*q.rows*(s*2+(q.glow?16/3:0)):0)+Te*$e*s*(te?6:C.length)+(Ue?Ue.width*Ue.height*4:0)}};v?x.join(oo):(e.addEventListener("webglcontextlost",Gn),e.addEventListener("webglcontextrestored",In));let Un=()=>{He&&(He.pause(),He.removeAttribute("src"),He.load(),He=null),dt&&O instanceof HTMLVideoElement&&"cancelVideoFrameCallback"in O&&O.cancelVideoFrameCallback(dt),dt=0},On=()=>{Xe?.close(),Xe=null},Bi=s=>{let u=s;if(!u.requestVideoFrameCallback)return;let b=()=>{Ve||O!==s||(nt=!0,he(),dt=u.requestVideoFrameCallback(b))};dt=u.requestVideoFrameCallback(b)},Wi=async s=>{let u=await createImageBitmap(s,{premultiplyAlpha:"none"}),b=[u.width,u.height],y=ci(u.width,u.height,V,ae,xe.height,o.fit);if(y===1)return{element:u,owned:!0,natural:b};try{return{element:await createImageBitmap(u,{resizeWidth:Math.max(1,Math.round(u.width*y)),resizeHeight:Math.max(1,Math.round(u.height*y)),resizeQuality:"medium",premultiplyAlpha:"none"}),owned:!0,natural:b}}finally{u.close()}},Bn=s=>new Promise((u,b)=>{let y=new Image;y.crossOrigin="anonymous",y.decoding="async",y.onload=()=>u({element:y,owned:!1}),y.onerror=()=>b(new Error("The glyph field could not load this image.")),y.src=s}),Ni=async s=>{if(typeof s!="string")return s instanceof HTMLImageElement&&!s.complete?s.decode().then(()=>({element:s,owned:!1})):s instanceof HTMLVideoElement&&s.readyState<2?new Promise((y,p)=>{s.addEventListener("loadeddata",()=>y({element:s,owned:!1}),{once:!0}),s.addEventListener("error",()=>p(new Error("The glyph field could not load this video.")),{once:!0})}):{element:s,owned:!1};if(Gl.test(s))return new Promise((y,p)=>{let k=document.createElement("video");k.crossOrigin="anonymous",k.muted=!0,k.loop=!0,k.playsInline=!0,k.preload="auto",k.addEventListener("loadeddata",()=>{k.play().catch(()=>{}),y({element:k,owned:!0})},{once:!0}),k.addEventListener("error",()=>p(new Error("The glyph field could not load this video.")),{once:!0}),k.src=s});if(typeof createImageBitmap!="function"||typeof fetch!="function")return Bn(s);let u;try{u=await(await fetch(s).then(y=>{if(!y.ok)throw new Error("The glyph field could not load this image.");return y})).blob()}catch(y){if(y instanceof Error&&y.message.startsWith("The glyph field"))throw y;return Bn(s)}if(!/svg/i.test(u.type))try{return await Wi(u)}catch{}let b=URL.createObjectURL(u);try{return await Bn(b)}finally{URL.revokeObjectURL(b)}},io=(s,u,b)=>{let{element:y,owned:p}=s;if(Ve||b!==Ye){p&&y instanceof HTMLVideoElement?(y.pause(),y.removeAttribute("src"),y.load()):p&&y.close();return}y!==O&&(Un(),On()),He=p&&y instanceof HTMLVideoElement?y:null,p&&!(y instanceof HTMLVideoElement)&&(Xe=y);let k=y!==O;O=y,ve=typeof u=="string"||u instanceof HTMLImageElement||u instanceof HTMLVideoElement,Fe=y instanceof HTMLVideoElement?y.videoHeight:y instanceof HTMLImageElement?y.naturalHeight:y.height,Ke=s.natural?.[0]??(y instanceof HTMLVideoElement?y.videoWidth:y instanceof HTMLImageElement?y.naturalWidth:y.width),de=s.natural?.[1]??Fe,nt=!0,k&&(ot=xt=-1/0),y instanceof HTMLVideoElement&&k&&Bi(y),ke||sr(),se=!0,he()},lo=(s,u)=>{Rt&&s===Ye&&(Rt=!1,mn()),Ht(u)},Hi=s=>typeof s!="string"&&!(s instanceof HTMLImageElement&&!s.complete)&&!(s instanceof HTMLVideoElement&&s.readyState<2),Wn=s=>{let u=++Ye;if(!s)return Un(),On(),O=null,Ke=de=Fe=rt=0,ve=!1,se=!0,he(),Promise.resolve();if(Hi(s)){try{io({element:s,owned:!1},s,u)}catch(b){lo(u,b)}return Promise.resolve()}return Ni(s).then(b=>io(b,s,u),b=>lo(u,b))};Va(),Ce();let so=t.source??null;return so?(Ye=1,Wn(so)):he(),{canvas:e,ready:Ai,get settings(){return o},update(s){let u=o,{element:b,rest:y}=a(s);if("clear"in s&&l?.element!==b?.element?(Dn(),l=b,Dn=b?jr(b.element,Pn):()=>{}):"clear"in s&&(l=b),"clear"in s){let $=i(s.clear)?s.clear:null;$!==c&&(c=$,st=!0,se=!0,cn(),he())}o=ma(b?{...y,clear:o.clear}:y,o),Ce(),s.label&&e.setAttribute("aria-label",s.label),o.maxPixelRatio!==u.maxPixelRatio&&Lt(),(o.charset!==u.charset||o.cellSize!==u.cellSize||o.cellAspect!==u.cellAspect||o.font!==u.font||o.fontWeight!==u.fontWeight||o.glyphScale!==u.glyphScale)&&(Mn(),Fn()),o.levels!==u.levels&&wn(),o.scope!==u.scope&&!ke&&(kn(),xt=performance.now()),((!!u.fluid&&Jt(u)==="fluid")!==bn()||o.fluid&&u.fluid&&o.fluid.resolution!==u.fluid.resolution)&&Da(),"source"in s&&Wn(s.source??null),"live"in s&&(ge=!!s.live),"effects"in s&&!ql(s.effects??[],R)?(Ln(s.effects??[]),ke||Sr()):(o.mark!==u.mark||vn(o)!==or)&&!ke&&(ee&&!v&&r.deleteProgram(ee.program),Rr=It.indexOf(o.mark),or=vn(o),ee=ar(fr(Rr,or))),se=!0,he()},setSource:Wn,pointer(s,u=0){if(s===null){_n(null);return}let b=e.getBoundingClientRect();_n(Cn(b.left+s,b.top+u))},redraw(){if(!(Ve||ke||At||!V))try{pn(!(Rt&&(v?x.canCompileInParallel:ne)))&&(ge&&O&&!(O instanceof HTMLVideoElement)&&sr(),to(),Rt||(se=!1))}catch(s){At=!0,Ht(s)}},pulse(s={}){if(Ve||bt())return;let u=e.getBoundingClientRect();if(!u.width||!u.height)return;let b=s.x??u.width/2,y=s.y??u.height/2;if(s.element){let k=s.element.getBoundingClientRect();b=k.left+k.width/2-u.left,y=k.top+k.height/2-u.top}let p=Math.max(0,Math.min(2,s.strength??1));if(o.tap==="surface"&&O&&ve){Ra(b/u.width,y/u.height,p);return}ie=[...ie,{x:b/u.width,y:y/u.height,born:performance.now(),strength:p}].slice(-4),he()},play(){h=!1,O instanceof HTMLVideoElement&&O.play().catch(()=>{}),se=!0,he()},pause(){h=!0,O instanceof HTMLVideoElement&&O.pause()},resize(){Lt()&&he()},destroy(){if(!Ve){if(Ve=!0,v||va--,Qe&&oa(Ir),Qe=!1,Ct.forEach(s=>s()),ce.forEach(s=>s()),v?x.leave(oo):(e.removeEventListener("webglcontextlost",Gn),e.removeEventListener("webglcontextrestored",In)),Un(),On(),O=null,!ke)if(xn(),gn(),r.deleteTexture(D),pt&&r.deleteTexture(pt),Xt&&r.deleteTexture(Xt),Vt?.dispose(),ct?.dispose(),St&&r.deleteTexture(St),Se&&r.deleteTexture(Se),v)x.releaseAtlas(Z,yn),H?.release();else{r.deleteTexture(S);for(let s of[_,ee,K])s&&r.deleteProgram(s.program);H?.dispose(),De.forEach(s=>r.deleteShader(s)),le&&r.deleteVertexArray(le),Y&&r.getExtension("WEBGL_lose_context")?.loseContext()}Z=null}}}}var kt=(e,t=[])=>self.postMessage(e,t),Ne=null,Ot=null,yi=null,er=!1,ln=new Map,Mi=new Map,sn=new Set,Vl=e=>`${e.charset}\\0${e.fontWeight} ${e.font}\\0${e.glyphScale}`,jl=Ut.atlas,$l=Ut.shapes;Ut.atlas=(e,t,n)=>{let a=bi(e,t),i=ln.get(a);return i?{image:i,final:!0}:(sn.has(a)||(sn.add(a),kt({type:"atlas",key:a,settings:e,layout:t})),{...jl(e,t,n),final:!1})};Ut.shapes=e=>{let t=Vl(e),n=Mi.get(t);return n||(sn.has(`shapes:${t}`)||(sn.add(`shapes:${t}`),kt({type:"shapes",key:t,settings:e})),$l(e))};var Ei=()=>{let e=Ne?.settings.font.split(",")[0]?.trim().replace(/^["\']|["\']$/g,"");e&&Xn.announce(e)},Kl=e=>{let t="displayWidth"in e?e.displayWidth:e.width,n="displayHeight"in e?e.displayHeight:e.height;Ot??(Ot=new OffscreenCanvas(t,n)),(Ot.width!==t||Ot.height!==n)&&(Ot.width=t,Ot.height=n),yi??(yi=Ot.getContext("2d")),yi?.drawImage(e,0,0),e.close()};self.onmessage=({data:e})=>{try{switch(e.type){case"init":{self.devicePixelRatio=e.ratio,$n(...e.box),qn(e.hidden),Vn(e.reducedMotion,e.darkScheme),Kn(e.visible),er=e.streaming;let t=po(e.canvas);Ne=vi(t,{...e.options,context:"own",live:er,source:e.url??null,onError:n=>kt({type:"error",message:n.message})}),Ne.ready.then(()=>kt({type:"ready"}),n=>kt({type:"error",message:String(n?.message??n)}));break}case"box":$n(...e.box);break;case"visible":Kn(e.value);break;case"hidden":qn(e.value);break;case"media":Vn(e.reducedMotion,e.darkScheme);break;case"ratio":self.devicePixelRatio=e.value,Ne?.resize();break;case"pointer":mo(e.event,{clientX:e.clientX,clientY:e.clientY,pointerType:e.pointerType,buttons:e.buttons});break;case"frame":{if(Kl(e.frame),Ma||(Ma=!0,requestAnimationFrame(()=>requestAnimationFrame(()=>{Ma=!1,kt({type:"took"})}))),!Ne)break;e.streaming!==er&&(er=e.streaming,Ne.update({live:er})),(!er||!Ea)&&(Ne.setSource(Ot),Ea=!0);break}case"url":Ea=!1,Ne?.setSource(e.url);break;case"update":Ne?.update(e.options);break;case"call":{Ne?.[e.method]?.apply(Ne,e.args);break}case"atlas":ln.set(e.key,e.image),Ei();break;case"shapes":Mi.set(e.key,e.data),Ei();break;case"destroy":Ne?.destroy(),Ne=null;for(let t of ln.values())t.close();ln.clear(),self.close();break}}catch(t){kt({type:"error",message:String(t?.message??t)})}};var Ea=!1,Ma=!1;kt({type:"loaded"});})();\n';
    }
  });

  // node_modules/asciify-engine/dist/field.js
  function u(e2) {
    const t = String(e2.name ?? "").trim();
    if (!/^[\w-]+$/.test(t)) throw new Error(`A field effect needs a name of letters, digits and dashes (got "${e2.name}").`);
    const n = { ...e2.params ?? {} }, a2 = Object.keys(n);
    if (a2.length > 8) throw new Error(`Field effect "${t}" has ${a2.length} params; the limit is 8.`);
    for (const e3 of a2) {
      if (!s.test(e3) || c.has(e3)) throw new Error(`Field effect "${t}": "${e3}" cannot be a param name; use a plain identifier.`);
      if ("number" != typeof n[e3] || !Number.isFinite(n[e3])) throw new Error(`Field effect "${t}": param "${e3}" must be a finite number.`);
    }
    const r = e2.displace?.trim() ?? "", o = e2.shade?.trim() ?? "";
    if (!r && !o) throw new Error(`Field effect "${t}" needs a displace or a shade snippet.`);
    for (const e3 of [r, o]) {
      let n2 = 0;
      for (const t2 of e3) if ("{" === t2) n2++;
      else if ("}" === t2 && --n2 < 0) break;
      if (0 !== n2) throw new Error(`Field effect "${t}" has unbalanced braces.`);
      if (/#\s*version|\bvoid\s+main\b/.test(e3)) throw new Error(`Field effect "${t}": a snippet is statements, not a whole shader.`);
    }
    const i3 = /* @__PURE__ */ new Set();
    return { name: t, params: new Proxy(n, { set(e3, t2, n2) {
      if ("string" != typeof t2 || !a2.includes(t2)) return Reflect.set(e3, t2, n2);
      const r2 = Number(n2);
      return !Number.isFinite(r2) || (e3[t2] !== r2 && (e3[t2] = r2, i3.forEach((e4) => e4())), true);
    }, deleteProperty: () => false }), displace: r, shade: o, animate: !!e2.animate, subscribe: (e3) => (i3.add(e3), () => {
      i3.delete(e3);
    }) };
  }
  function f(e2) {
    if (!e2.length) return null;
    const t = e2.map((e3, t2) => {
      const n2 = h(e3);
      return `struct Fx${t2}Params{${n2.length ? n2.map((e4) => `float ${e4};`).join("") : "float unused;"}};`;
    }).join("\n"), n = { displace: ["vec2 at=sampleAt;", "sampleAt=at;"], shade: ["vec3 color=rgb;vec3 ink=fxInk;float inkAmount=fxInkAmount;float glyph=fxGlyph;", "fxInk=ink;fxInkAmount=inkAmount;fxGlyph=glyph;"] }, a2 = (t2) => e2.map((e3, a3) => e3[t2] ? `{// effect "${e3.name}"
${((e4, t3) => {
      const n2 = h(e4), a4 = n2.length ? n2.map((e5, n3) => `uFx[${2 * t3 + (n3 >> 2)}].${"xyzw"[3 & n3]}`).join(",") : "0.";
      return `Fx${t3}Params params=Fx${t3}Params(${a4});`;
    })(e3, a3)}${n[t2][0]}
${e3[t2]}
${n[t2][1]}}` : "").filter(Boolean).join("\n");
    return { declarations: `uniform vec4 uFx[8];
uniform vec4 uFxPointer;
uniform float uFxTime;
${t}`, displace: a2("displace"), shade: a2("shade") };
  }
  function x(e2, t = false) {
    const n = `${e2}${t ? "p" : ""}`;
    let a2 = v.get(n);
    return a2 || (a2 = g.replace("uniform int uMark;", `const int uMark=${e2};`), t || (a2 = a2.replace("uniform vec4 uPost, uPost2;", "const vec4 uPost=vec4(0.), uPost2=vec4(0.,0.,0.,2.);")), v.set(n, a2)), a2;
  }
  function F(e2, t, n) {
    let a2 = 0;
    for (; Math.max(e2 >> a2, t >> a2) > n && e2 >> a2 + 1 >= 1 && t >> a2 + 1 >= 1; ) a2++;
    return { level: a2, width: Math.max(1, e2 >> a2), height: Math.max(1, t >> a2) };
  }
  function j(e2) {
    U = 0, q && e2 > q && (O[H % N] = e2 - q, H++, G < N && G++), q = e2, I = performance.now();
    const t = C;
    C = D, D = t;
    for (const n2 of t) try {
      n2(e2);
    } catch (e3) {
      "undefined" != typeof console && console.error(e3);
    }
    t.clear(), Ie?.endFrame(e2);
    const n = performance.now() - I;
    if (W = 0.9 * W + 0.1 * n, e2 - V > 500) {
      V = e2;
      const t2 = Z(), n2 = !!Ie?.overloaded;
      (W > 0.5 * t2 || n2) && z < 3 ? z++ : W < 0.2 * t2 && !n2 && z > 1 && z--;
    }
    C.size || (q = 0);
  }
  function Y(e2) {
    C.add(e2), U && B !== requestAnimationFrame && (U = 0), U || (B = requestAnimationFrame, U = requestAnimationFrame(j));
  }
  function K(e2) {
    C.delete(e2), !C.size && U && (cancelAnimationFrame(U), U = 0, q = 0);
  }
  function Z() {
    if (G < 20) return 1e3 / 60;
    if (H - J < 15) return Q;
    J = H;
    const e2 = X().sort((e3, t) => e3 - t);
    return Q = Math.min(1e3 / 60, Math.max(1e3 / 360, e2[Math.floor(0.2 * e2.length)]));
  }
  function ge() {
    const e2 = ee.size + te.size + ne.size + ae.size + re.size > 0;
    if ("undefined" == typeof document) return;
    if (ie !== document && (oe = false, ie = document, le = se = null, ce = null), e2 === oe) return;
    oe = e2;
    const t = e2 ? "addEventListener" : "removeEventListener";
    if ("undefined" != typeof window && (window[t]?.("pointermove", ue, { capture: true, passive: true }), window[t]?.("pointerdown", ue, { capture: true, passive: true })), document[t]?.("pointerleave", he), document[t]?.("visibilitychange", fe), ("undefined" == typeof document ? void 0 : document.fonts)?.[t]?.("loadingdone", pe), le ?? (le = "function" == typeof matchMedia ? matchMedia("(prefers-reduced-motion: reduce)") : null), se ?? (se = "function" == typeof matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null), le?.[t]?.("change", de), se?.[t]?.("change", me), e2) {
      ce ?? (ce = "function" == typeof MutationObserver ? new MutationObserver(me) : null);
      for (const e3 of [document.documentElement, document.body]) e3 && ce?.observe(e3, { attributes: true, attributeFilter: ["class", "data-theme", "data-mode", "style"] });
    } else ce?.disconnect();
  }
  function xe(e2) {
    const t = e2.target;
    if ("undefined" == typeof window || t === window || "undefined" == typeof document) return ve(ee, e2);
    const n = t, a2 = n.getRootNode?.();
    if (n.ownerDocument === document && (!a2 || a2 === document)) return ve(ee, e2);
    const r = e2.move, o = () => e2.leave();
    return n.addEventListener("pointermove", r, { passive: true }), n.addEventListener("pointerdown", r, { passive: true }), n.addEventListener("pointerleave", o), () => {
      n.removeEventListener("pointermove", r), n.removeEventListener("pointerdown", r), n.removeEventListener("pointerleave", o);
    };
  }
  function Fe(e2, t) {
    return "function" != typeof ResizeObserver ? () => {
    } : (Ee ?? (Ee = new ResizeObserver(Re(be))), ke(be, e2, t) ? Ee.observe(e2) : queueMicrotask(() => {
      be.get(e2)?.has(t) && t({ target: e2 });
    }), () => {
      Ae(be, e2, t) && Ee?.unobserve(e2), be.size || (Ee?.disconnect(), Ee = null);
    });
  }
  function Se(e2, t, n) {
    if ("function" != typeof IntersectionObserver) return () => {
    };
    let a2 = Te.get(t);
    if (!a2) {
      const e3 = /* @__PURE__ */ new Map();
      a2 = { observer: new IntersectionObserver(Re(e3), { rootMargin: t }), watch: e3 }, Te.set(t, a2);
    }
    const { observer: r, watch: o } = a2;
    return ke(o, e2, n) || r.unobserve(e2), r.observe(e2), () => {
      Ae(o, e2, n) && r.unobserve(e2), o.size || (r.disconnect(), Te.delete(t));
    };
  }
  function Le(e2) {
    const t = _e.get(e2);
    if (t) return t;
    const n = { activeTexture: e2.activeTexture.bind(e2), bindTexture: e2.bindTexture.bind(e2), deleteTexture: e2.deleteTexture.bind(e2), useProgram: e2.useProgram.bind(e2), deleteProgram: e2.deleteProgram.bind(e2), bindFramebuffer: e2.bindFramebuffer.bind(e2), deleteFramebuffer: e2.deleteFramebuffer.bind(e2), viewport: e2.viewport.bind(e2), pixelStorei: e2.pixelStorei.bind(e2) }, a2 = e2.TEXTURE0, r = e2.TEXTURE_2D, o = e2.FRAMEBUFFER, i3 = [];
    let l, s2, c3 = -1, u4 = "";
    const h3 = /* @__PURE__ */ new Map(), f4 = () => {
      i3.length = 0, c3 = -1, l = void 0, s2 = void 0, u4 = "", h3.clear();
    }, d3 = e2;
    return d3.activeTexture = (e3) => {
      const t2 = e3 - a2;
      t2 !== c3 && (c3 = t2, n.activeTexture(e3));
    }, d3.bindTexture = (e3, t2) => {
      if (e3 === r && c3 >= 0) {
        if (i3[c3] === t2) return;
        i3[c3] = t2;
      } else e3 === r && (i3.length = 0);
      n.bindTexture(e3, t2);
    }, d3.deleteTexture = (e3) => {
      for (let t2 = 0; t2 < i3.length; t2++) i3[t2] === e3 && (i3[t2] = void 0);
      n.deleteTexture(e3);
    }, d3.useProgram = (e3) => {
      e3 !== l && (l = e3, n.useProgram(e3));
    }, d3.deleteProgram = (e3) => {
      e3 === l && (l = void 0), n.deleteProgram(e3);
    }, d3.bindFramebuffer = (e3, t2) => {
      if (e3 === o) {
        if (t2 === s2) return;
        s2 = t2;
      } else s2 = void 0;
      n.bindFramebuffer(e3, t2);
    }, d3.deleteFramebuffer = (e3) => {
      e3 === s2 && (s2 = void 0), n.deleteFramebuffer(e3);
    }, d3.pixelStorei = (e3, t2) => {
      h3.get(e3) !== t2 && (h3.set(e3, t2), n.pixelStorei(e3, t2));
    }, d3.viewport = (e3, t2, a3, r2) => {
      const o2 = `${e3},${t2},${a3},${r2}`;
      o2 !== u4 && (u4 = o2, n.viewport(e3, t2, a3, r2));
    }, _e.set(e2, f4), f4;
  }
  function Ne() {
    if (Ie || Be) return Ie;
    try {
      Ie = new Ue();
    } catch {
      Be = true;
    }
    return Ie;
  }
  function We(e2, t, n, a2, r) {
    if (!(r < 1)) for (let o = 0; o < 2; o++) {
      for (let o2 = 0; o2 < a2; o2++) {
        let a3 = 0;
        const i3 = o2 * n;
        for (let t2 = -r; t2 <= r; t2++) a3 += e2[i3 + Math.max(0, Math.min(n - 1, t2))];
        for (let o3 = 0; o3 < n; o3++) t[i3 + o3] = a3 / (2 * r + 1), a3 += e2[i3 + Math.min(n - 1, o3 + r + 1)] - e2[i3 + Math.max(0, o3 - r)];
      }
      for (let o2 = 0; o2 < n; o2++) {
        let i3 = 0;
        for (let e3 = -r; e3 <= r; e3++) i3 += t[Math.max(0, Math.min(a2 - 1, e3)) * n + o2];
        for (let l = 0; l < a2; l++) e2[l * n + o2] = i3 / (2 * r + 1), i3 += t[Math.min(a2 - 1, l + r + 1) * n + o2] - t[Math.max(0, l - r) * n + o2];
      }
    }
  }
  function je(e2, t, n, a2, r) {
    const o = t * n, i3 = r && r.width === t && r.height === n ? r : { width: t, height: n, subject: new Float32Array(o), depth: new Float32Array(o), key: "none" }, { subject: l, depth: s2 } = i3;
    let c3 = 0;
    for (let t2 = 0; t2 < o; t2++) e2[4 * t2 + 3] < 250 && c3++;
    const u4 = (t2) => (0.2126 * e2[4 * t2] + 0.7152 * e2[4 * t2 + 1] + 0.0722 * e2[4 * t2 + 2]) / 255;
    let h3 = "none", f4 = 0;
    if (c3 > 0.01 * o) h3 = "alpha";
    else if (a2) h3 = "mask";
    else {
      let e3 = 0, a3 = 0, r2 = 0;
      const o2 = Math.max(1, Math.round(0.03 * Math.min(t, n)));
      for (let i4 = 0; i4 < n; i4++) for (let l2 = 0; l2 < t; l2++) {
        if (l2 >= o2 && i4 >= o2 && l2 < t - o2 && i4 < n - o2) continue;
        const s3 = u4(i4 * t + l2);
        e3 += s3, a3 += s3 * s3, r2++;
      }
      f4 = e3 / Math.max(1, r2);
      Math.sqrt(Math.max(0, a3 / Math.max(1, r2) - f4 * f4)) < 0.07 && (h3 = "ground");
    }
    for (let t2 = 0; t2 < o; t2++) {
      const n2 = e2[4 * t2 + 3] / 255, r2 = u4(t2);
      let o2 = 1;
      if ("alpha" === h3) o2 = n2;
      else if ("ground" === h3) {
        const e3 = Math.max(0, Math.min(1, (Math.abs(r2 - f4) - 0.035) / 0.12));
        o2 = e3 * e3 * (3 - 2 * e3);
      }
      l[t2] = o2 * (a2 ? Math.max(0, Math.min(1, a2[t2])) : 1), s2[t2] = r2 * n2;
    }
    i3.key = h3, Ve.length < o && (Ve = new Float32Array(o));
    const d3 = Ve;
    return We(l, d3, t, n, Math.max(1, Math.round(0.02 * Math.min(t, n)))), We(s2, d3, t, n, Math.max(1, Math.round(0.035 * Math.min(t, n)))), i3;
  }
  function Qe(e2, t, n = 256) {
    let a2 = 0;
    for (let t2 = 0; t2 < e2.length; t2++) e2[t2] > a2 && (a2 = e2[t2]);
    if (a2 <= 0) return 0;
    const r = new Uint32Array(n);
    for (let t2 = 0; t2 < e2.length; t2++) r[Math.min(n - 1, Math.floor(Math.max(0, e2[t2]) / a2 * n))]++;
    let o = 0;
    const i3 = e2.length * t;
    for (let e3 = 0; e3 < n; e3++) if (o += r[e3], o >= i3) return (e3 + 1) / n * a2;
    return a2;
  }
  function et(e2, t, n, a2, r) {
    const o = 2 * r + 1;
    for (let i3 = 0; i3 < a2; i3++) {
      const a3 = i3 * n;
      let l = 0;
      for (let t2 = -r; t2 <= r; t2++) l += e2[a3 + Math.max(0, Math.min(n - 1, t2))];
      for (let i4 = 0; i4 < n; i4++) t[a3 + i4] = l / o, l += e2[a3 + Math.min(n - 1, i4 + r + 1)] - e2[a3 + Math.max(0, i4 - r)];
    }
    for (let i3 = 0; i3 < n; i3++) {
      let l = 0;
      for (let e3 = -r; e3 <= r; e3++) l += t[Math.max(0, Math.min(a2 - 1, e3)) * n + i3];
      for (let s2 = 0; s2 < a2; s2++) e2[s2 * n + i3] = l / o, l += t[Math.min(a2 - 1, s2 + r + 1) * n + i3] - t[Math.max(0, s2 - r) * n + i3];
    }
  }
  function tt(e2, t, n, a2, r, o, i3) {
    const l = n * a2, s2 = i3.take(), c3 = i3.take(t), u4 = i3.take(e2), h3 = i3.take(), f4 = i3.take();
    for (let n2 = 0; n2 < l; n2++) h3[n2] = t[n2] * t[n2], f4[n2] = t[n2] * e2[n2];
    et(c3, s2, n, a2, r), et(u4, s2, n, a2, r), et(h3, s2, n, a2, r), et(f4, s2, n, a2, r);
    for (let e3 = 0; e3 < l; e3++) {
      const t2 = (f4[e3] - c3[e3] * u4[e3]) / (h3[e3] - c3[e3] * c3[e3] + o);
      h3[e3] = t2, f4[e3] = u4[e3] - t2 * c3[e3];
    }
    et(h3, s2, n, a2, r), et(f4, s2, n, a2, r);
    for (let n2 = 0; n2 < l; n2++) e2[n2] = h3[n2] * t[n2] + f4[n2];
  }
  function nt(e2, t, n, a2, r, o = 2) {
    for (let i3 = 0; i3 < o; i3++) {
      for (let o2 = 0; o2 < a2; o2++) for (let a3 = 0; a3 < n; a3++) {
        const i4 = o2 * n + a3;
        let l = e2[i4];
        a3 > 0 && (l = Math.max(l, Math.min(t[i4], e2[i4 - 1] * r))), o2 > 0 && (l = Math.max(l, Math.min(t[i4], e2[i4 - n] * r), a3 > 0 ? Math.min(t[i4], e2[i4 - n - 1] * r) : 0, a3 < n - 1 ? Math.min(t[i4], e2[i4 - n + 1] * r) : 0)), e2[i4] = l;
      }
      for (let o2 = a2 - 1; o2 >= 0; o2--) for (let i4 = n - 1; i4 >= 0; i4--) {
        const l = o2 * n + i4;
        let s2 = e2[l];
        i4 < n - 1 && (s2 = Math.max(s2, Math.min(t[l], e2[l + 1] * r))), o2 < a2 - 1 && (s2 = Math.max(s2, Math.min(t[l], e2[l + n] * r), i4 > 0 ? Math.min(t[l], e2[l + n - 1] * r) : 0, i4 < n - 1 ? Math.min(t[l], e2[l + n + 1] * r) : 0)), e2[l] = s2;
      }
    }
  }
  function at(e2, t, n, a2, r) {
    for (let o = 0; o < a2; o++) for (let a3 = 0; a3 < n; a3++) {
      let i3 = 1;
      for (let t2 = Math.max(0, a3 - r); t2 <= Math.min(n - 1, a3 + r); t2++) i3 = Math.min(i3, e2[o * n + t2]);
      t[o * n + a3] = i3;
    }
    for (let o = 0; o < a2; o++) for (let i3 = 0; i3 < n; i3++) {
      let l = 1;
      for (let e3 = Math.max(0, o - r); e3 <= Math.min(a2 - 1, o + r); e3++) l = Math.min(l, t[e3 * n + i3]);
      e2[o * n + i3] = l;
    }
  }
  function rt(e2, t, n, a2, r) {
    const o = n * a2, i3 = Math.min(n, a2), l = r.take(), s2 = r.take(), c3 = r.take(), u4 = r.take(), h3 = r.take();
    for (let n2 = 0; n2 < o; n2++) {
      const a3 = e2[4 * n2 + 3] / 255;
      h3[n2] = a3, l[n2] = t[4 * n2] / 255 * a3, s2[n2] = t[4 * n2 + 1] / 255 * a3, c3[n2] = t[4 * n2 + 2] / 255 * a3, u4[n2] = (0.299 * e2[4 * n2] + 0.587 * e2[4 * n2 + 1] + 0.114 * e2[4 * n2 + 2]) / 255 * a3;
    }
    const f4 = r.take(), d3 = (e3, t2) => {
      const o2 = r.take(e3);
      return We(o2, f4, n, a2, t2), o2;
    }, m4 = Math.max(2, Math.round(0.04 * i3)), p4 = Math.max(m4 + 2, Math.round(0.12 * i3)), g4 = Math.max(2, Math.round(0.05 * i3)), v5 = d3(u4, 1), x5 = d3(u4, m4), y6 = d3(u4, p4), M4 = r.take(), w4 = r.take(), b5 = r.take(), E3 = r.take(), T5 = r.take();
    for (let e3 = 0; e3 < a2; e3++) for (let t2 = 0; t2 < n; t2++) {
      const r2 = e3 * n + t2;
      M4[r2] = Math.abs(u4[r2] - v5[r2]), w4[r2] = Math.abs(v5[r2] - x5[r2]), b5[r2] = Math.abs(x5[r2] - y6[r2]), E3[r2] = Math.abs(u4[e3 * n + Math.min(n - 1, t2 + 1)] - u4[e3 * n + Math.max(0, t2 - 1)]), T5[r2] = Math.abs(u4[Math.min(a2 - 1, e3 + 1) * n + t2] - u4[Math.max(0, e3 - 1) * n + t2]);
    }
    We(M4, f4, n, a2, g4), We(w4, f4, n, a2, g4), We(b5, f4, n, a2, g4), We(E3, f4, n, a2, 2), We(T5, f4, n, a2, 2);
    const R5 = Math.max(0.01, Qe(M4, 0.9) + Qe(w4, 0.9)), k4 = d3(l, 1), A4 = d3(s2, 1), F4 = d3(c3, 1), S5 = r.take(), _3 = r.take(), L5 = r.take();
    let P3 = 0;
    for (let e3 = 0; e3 < o; e3++) {
      const t2 = k4[e3], n2 = A4[e3], a3 = F4[e3], r2 = Math.max(t2, n2, a3), o2 = r2 - Math.min(t2, n2, a3);
      L5[e3] = r2, _3[e3] = r2 > 1e-3 ? o2 / r2 : 0, P3 += o2;
      let i4 = 0;
      o2 > 1e-4 && (i4 = r2 === t2 ? ((n2 - a3) / o2 + 6) % 6 : r2 === n2 ? (a3 - t2) / o2 + 2 : (t2 - n2) / o2 + 4), S5[e3] = 60 * i4;
    }
    const C5 = Ke(0.02, 0.07, P3 / o), D4 = Math.max(2, Math.round(0.06 * a2)), U4 = new Float32Array(a2);
    for (let e3 = 0; e3 < a2; e3++) {
      let t2 = 0;
      for (let a3 = 0; a3 < n; a3++) t2 += M4[e3 * n + a3] + w4[e3 * n + a3];
      U4[e3] = t2 / n;
    }
    let I5 = 0.5, B5 = 0;
    for (let e3 = Math.max(D4, Math.round(0.12 * a2)); e3 <= Math.min(a2 - D4, Math.round(0.88 * a2)); e3++) {
      let t2 = 0, r2 = 0, o2 = 0, i4 = 0;
      for (let a3 = 0; a3 < n; a3++) {
        let o3 = 0, i5 = 0, l3 = 0, s4 = 0, c5 = 0, u6 = 0;
        for (let t3 = 1; t3 <= D4; t3++) {
          const r3 = (e3 - t3) * n + a3, h6 = (e3 + t3 - 1) * n + a3;
          o3 += k4[r3], i5 += A4[r3], l3 += F4[r3], s4 += k4[h6], c5 += A4[h6], u6 += F4[h6];
        }
        const h5 = (Math.abs(o3 - s4) + Math.abs(i5 - c5) + Math.abs(l3 - u6)) / D4;
        t2 += h5, r2 += h5 > 0.12 ? 1 : 0;
      }
      const l2 = Math.max(2, Math.round(0.15 * a2)), s3 = Math.max(0, e3 - l2), c4 = Math.min(a2, e3 + l2);
      for (let t3 = s3; t3 < e3; t3++) o2 += U4[t3];
      for (let t3 = e3; t3 < c4; t3++) i4 += U4[t3];
      o2 /= e3 - s3, i4 /= c4 - e3;
      const u5 = Ke(-0.05, 0.3, (i4 - o2) / (i4 + o2 + 1e-4)), h4 = Ke(0.08, 0.35, t2 / n) * (r2 / n) * u5;
      h4 > B5 && (B5 = h4, I5 = e3 / a2);
    }
    const N4 = Ke(0.15, 0.45, B5), O3 = r.take(), G3 = r.take(), X3 = r.take();
    for (let e3 = 0; e3 < o; e3++) O3[e3] = Math.min(l[e3], s2[e3], c3[e3]);
    at(O3, f4, n, a2, 1), We(O3, f4, n, a2, m4);
    for (let e3 = 0; e3 < o; e3++) G3[e3] = w4[e3] + b5[e3];
    let q5 = 0, H4 = 0, z5 = 0;
    for (let e3 = 0; e3 < o; e3++) q5 += k4[e3], H4 += A4[e3], z5 += F4[e3];
    q5 /= o, H4 /= o, z5 /= o;
    const W3 = d3(k4, m4), V3 = d3(A4, m4), j4 = d3(F4, m4), $3 = d3(k4, p4), Y4 = d3(A4, p4), K4 = d3(F4, p4);
    for (let e3 = 0; e3 < o; e3++) {
      const t2 = Math.hypot(W3[e3] - q5, V3[e3] - H4, j4[e3] - z5), n2 = Math.hypot(W3[e3] - $3[e3], V3[e3] - Y4[e3], j4[e3] - K4[e3]);
      X3[e3] = (t2 + 1.5 * n2) * (0.4 + 0.6 * _3[e3] * C5 + 0.4 * (1 - C5));
    }
    const Q3 = r.take(), J3 = r.take(), Z3 = r.take(), ee3 = r.take(), te3 = r.take(), ne3 = r.take(), ae3 = r.take(), re3 = r.take(), oe3 = r.take(), ie3 = r.take();
    for (let e3 = 0; e3 < a2; e3++) for (let t2 = 0; t2 < n; t2++) ie3[e3 * n + t2] = Math.abs(u4[Math.min(a2 - 1, e3 + 1) * n + t2] - u4[Math.max(0, e3 - 1) * n + t2]);
    We(ie3, f4, n, a2, 1);
    for (let e3 = 0; e3 < a2; e3++) for (let t2 = 0; t2 < n; t2++) {
      const r2 = e3 * n + t2, o2 = (e3 + 0.5) / a2, i4 = S5[r2], l2 = _3[r2] * C5, s3 = L5[r2], c4 = M4[r2] + w4[r2], u5 = Ke(175, 200, i4) * (1 - Ke(250, 275, i4)) * Ke(0.08, 0.25, l2), h4 = (1 - Ke(45, 65, i4) + Ke(290, 330, i4)) * Ke(0.2, 0.45, l2) * Ke(0.3, 0.55, s3), f5 = (1 - Ke(0.15, 0.35, l2)) * Ke(0.45, 0.7, s3) * N4, d4 = (1 - Ke(0.08, 0.2, s3)) * N4, m5 = N4 > 0.3 ? 1 - Ke(I5, I5 + 0.1, o2) : 1 - Ke(0.4, 0.8, o2), p5 = 1 - Ke(0.02, 0.06, c4), g5 = 1 - Ke(0.03, 0.09, c4);
      J3[r2] = Math.max(u5 * p5, 0.7 * d4 * (1 - Ke(8e-3, 0.025, c4)), h4 * g5 * 0.9) * m5, Z3[r2] = Math.max(J3[r2], f5 * p5 * m5), Q3[r2] = 0 === e3 ? J3[r2] : 0, ee3[r2] = Ke(150, 172, i4) * (1 - Ke(232, 250, i4)) * Ke(0.25, 0.45, l2), ae3[r2] = Ke(1.3, 2.2, (E3[r2] + 4e-3) / (T5[r2] + 4e-3)) * Ke(0.35, 0.55, v5[r2]) * (1 - Ke(0.1, 0.18, _3[r2] * C5)) * Ke(0.025, 0.07, c4) * Ke(0.025, 0.045, ie3[r2]);
      const x6 = 1 - Ke(0.18, 0.4, l2), y7 = Ke(0.55, 0.8, s3) * Ke(0.05, 0.12, c4);
      te3[r2] = Math.max(ee3[r2], 0.85 * x6, 0.8 * y7);
    }
    nt(Q3, J3, n, a2, 0.995, 1), nt(Q3, Z3, n, a2, 0.8, 1);
    let le3 = 0;
    for (let e3 = 0; e3 < o; e3++) le3 += Q3[e3];
    const se3 = le3 > 0.04 * o && N4 > 0.3;
    if (se3) for (let e3 = 0; e3 < a2; e3++) for (let t2 = 0; t2 < n; t2++) ee3[e3 * n + t2] *= Ke(I5, I5 + 0.05, (e3 + 0.5) / a2);
    if (se3) {
      const e3 = r.take(), t2 = r.take(), i4 = r.take();
      for (let t3 = 0; t3 < o; t3++) e3[t3] = 0.299 * W3[t3] + 0.587 * V3[t3] + 0.114 * j4[t3];
      for (let e4 = 0; e4 < a2; e4++) for (let r2 = 0; r2 < n; r2++) t2[e4 * n + r2] = v5[Math.min(a2 - 1, e4 + 1) * n + r2] - v5[Math.max(0, e4 - 1) * n + r2];
      const l2 = new Uint8Array(o);
      for (let e4 = 1; e4 < a2 - 1; e4++) for (let r2 = 0; r2 < n; r2++) {
        const o2 = Math.abs(t2[e4 * n + r2]);
        let i5 = o2 > 0.03;
        for (let l3 = -3; l3 <= 3 && i5; l3++) l3 && e4 + l3 >= 0 && e4 + l3 < a2 && Math.abs(t2[(e4 + l3) * n + r2]) > o2 && (i5 = false);
        l2[e4 * n + r2] = i5 ? 1 : 0;
      }
      const s3 = (t3, n2, a3, r2 = true) => {
        const o2 = W3[n2] + V3[n2] + j4[n2] + 0.05, i5 = W3[a3] + V3[a3] + j4[a3] + 0.05, l3 = Math.abs(W3[n2] / o2 - W3[a3] / i5) + Math.abs(V3[n2] / o2 - V3[a3] / i5) + Math.abs(j4[n2] / o2 - j4[a3] / i5), s4 = Math.min(Math.abs(S5[n2] - S5[a3]), 360 - Math.abs(S5[n2] - S5[a3])), c5 = Math.max(1 - Ke(0.1, 0.25, l3), (1 - Ke(15, 35, s4)) * Ke(0.15, 0.3, Math.min(_3[n2], _3[a3]))), u6 = Math.max(Ke(2, 3, (T5[n2] + 4e-3) / (E3[n2] + 4e-3)) * Ke(0.015, 0.04, M4[n2] + w4[n2]) * Ke(0.4, 0.55, M4[n2] / (M4[n2] + w4[n2] + 1e-4)), 1 - Ke(0.12, 0.25, e3[n2]));
        return c5 * (r2 ? u6 : 1) * (1 - Ke(0.82 * e3[a3] + 0.02, 1.02 * e3[a3] + 0.05, e3[n2]));
      };
      let c4 = 0, u5 = 0;
      for (let e4 = Math.max(3, Math.round(a2 * Math.max(0.25, I5))); e4 < Math.round(0.88 * a2); e4++) {
        let t3 = 0;
        for (let a3 = 0; a3 < n; a3++) (l2[(e4 - 1) * n + a3] || l2[e4 * n + a3] || l2[(e4 + 1) * n + a3]) && t3++;
        if (t3 < 0.5 * n) continue;
        let r2 = 0;
        for (let t4 = e4 + 1; t4 < Math.min(a2, 2 * e4); t4++) for (let a3 = 0; a3 < n; a3++) r2 += s3(e4, t4 * n + a3, (2 * e4 - t4) * n + a3);
        r2 > u5 && (u5 = r2, c4 = e4);
      }
      const h4 = Ke(0.05, 0.1, u5 / o);
      if (h4 > 0) for (let e4 = c4 + 1; e4 < Math.min(a2, 2 * c4); e4++) for (let t3 = 0; t3 < n; t3++) {
        const a3 = e4 * n + t3;
        re3[a3] = s3(c4, a3, (2 * c4 - e4) * n + t3) * h4, oe3[a3] = s3(c4, a3, (2 * c4 - e4) * n + t3, false) * h4, i4[a3] = re3[a3];
      }
      We(i4, f4, n, a2, 1);
      for (let e4 = 0; e4 < o; e4++) re3[e4] = Math.max(re3[e4], i4[e4]), ee3[e4] = Math.max(ee3[e4], re3[e4]);
    }
    const ce3 = d3(ee3, p4);
    for (let e3 = 0; e3 < o; e3++) ee3[e3] *= Ke(0.15, 0.35, ce3[e3]);
    const ue3 = d3(ee3, m4);
    for (let e3 = 0; e3 < o; e3++) {
      ee3[e3] *= 1 - 0.8 * J3[e3];
      const t2 = Math.min(Math.abs(S5[e3] - 200), 360 - Math.abs(S5[e3] - 200));
      ne3[e3] = Ke(0.28, 0.45, _3[e3] * C5) * Ke(55, 80, t2) * (1 - Ke(0.3, 0.6, oe3[e3]));
    }
    const he3 = d3(ne3, m4);
    for (let e3 = 0; e3 < o; e3++) ne3[e3] = Math.max(ne3[e3] * (1 - (1 - Ke(0.15, 0.3, he3[e3])) * Ke(0.55, 0.7, L5[e3]) * Ke(0.5, 0.65, _3[e3])), 1 - h3[e3]), te3[e3] = Math.min(Math.max(te3[e3], 0.9 * oe3[e3]), Math.max(ee3[e3], Ke(0.25, 0.6, ue3[e3]))) * (1 - Q3[e3]) * (1 - ne3[e3]);
    nt(ee3, te3, n, a2, 0.97);
    const fe3 = r.take(ae3), de3 = Math.max(2, Math.round(0.12 * a2));
    for (let e3 = 0; e3 < n; e3++) {
      let t2 = 0;
      for (let r2 = -de3; r2 <= de3; r2++) t2 += ae3[Math.max(0, Math.min(a2 - 1, r2)) * n + e3];
      for (let r2 = 0; r2 < a2; r2++) fe3[r2 * n + e3] = t2 / (2 * de3 + 1), t2 += ae3[Math.min(a2 - 1, r2 + de3 + 1) * n + e3] - ae3[Math.max(0, r2 - de3) * n + e3];
    }
    We(fe3, f4, n, a2, 1);
    for (let e3 = 0; e3 < o; e3++) ae3[e3] = Ke(0.2, 0.45, fe3[e3]) * Ke(0.2, 0.5, ae3[e3] + 0.5 * fe3[e3]) * (1 - Q3[e3]);
    tt(Q3, u4, n, a2, Math.max(2, Math.round(0.04 * i3)), 2e-3, r), tt(ee3, u4, n, a2, Math.max(2, Math.round(0.04 * i3)), 2e-3, r), tt(ae3, u4, n, a2, Math.max(2, Math.round(0.03 * i3)), 2e-3, r), We(ne3, f4, n, a2, 1);
    for (let e3 = 0; e3 < o; e3++) Q3[e3] = Ke(0.3, 0.7, Q3[e3]) * h3[e3], ae3[e3] = Ke(0.3, 0.7, ae3[e3]) * h3[e3] * (1 - Q3[e3]), ee3[e3] = Ke(0.3, 0.7, ee3[e3]) * (1 - Q3[e3]) * (1 - ae3[e3]) * (1 - Ke(0.15, 0.4, ne3[e3]));
    at(Q3, f4, n, a2, 2), at(ee3, f4, n, a2, 2), at(ae3, f4, n, a2, 1), We(Q3, f4, n, a2, 1), We(ee3, f4, n, a2, 1), We(ae3, f4, n, a2, 1);
    const me3 = 1 / Math.max(0.02, Qe(X3, 0.97)), pe3 = 1 / Math.max(0.01, Qe(G3, 0.9)), ge3 = Qe(O3, 0.97), ve3 = Qe(O3, 0.1), xe2 = Ke(0.06, 0.25, ge3 - ve3), ye3 = r.take();
    for (let e3 = 0; e3 < a2; e3++) for (let t2 = 0; t2 < n; t2++) {
      const r2 = e3 * n + t2, o2 = (t2 + 0.5) / n, i4 = (e3 + 0.5) / a2, l2 = Math.max(Q3[r2], ee3[r2]), s3 = M4[r2] + w4[r2] + b5[r2], c4 = 0.6 * Ye(((M4[r2] + 0.6 * w4[r2]) / (s3 + 4e-3) - 0.25) / 0.55) + 0.4 * Ye((M4[r2] + w4[r2]) / R5), u5 = Ke(0.04, 0.35, s3 / R5) * (1 - l2), h4 = 0.55 * Ye((O3[r2] - ve3) / Math.max(0.05, ge3 - ve3)) + 0.25 * (1 - Ye(G3[r2] * pe3)) + 0.2 * Ye(2 * (F4[r2] - k4[r2]) + 0.3) * C5, f5 = xe2 * Ke(0.12, 0.35, x5[r2]) * (0.4 + 0.6 * N4), d4 = N4 * (i4 < I5 ? 0.45 : 0.45 + 0.55 * Ke(0, 1, (i4 - I5) / Math.max(0.15, 1 - I5))) + (1 - N4) * (0.5 + 0.4 * (i4 - 0.5)), m5 = M4[r2] / (M4[r2] + w4[r2] + 1e-4), p5 = Ke(0.2, 0.7, (M4[r2] + w4[r2]) / R5) * (0.35 + 0.65 * N4) * (1 - l2), g5 = 1 - Ye(1.5 * Math.hypot(1.2 * (o2 - 0.5), i4 - 0.52)), v6 = Ye(X3[r2] * me3) * (0.55 + 0.45 * g5), y7 = 0.3 * u5, E4 = 0.25 * f5, T6 = 0.12 + 0.45 * N4, A5 = 0.12 * p5, S6 = 0.35 * (1 - 0.4 * N4) * (1 - l2);
      ye3[r2] = (y7 * c4 + E4 * (1 - h4) + T6 * d4 + A5 * Ye(1.6 - 1.6 * m5) + S6 * v6 + 0.04) / (y7 + E4 + T6 + A5 + S6 + 0.08) * (1 - 0.85 * Q3[r2]) * (1 - 0.45 * ee3[r2] * (1 - N4));
    }
    const Me2 = je(e2, n, a2);
    if ("none" !== Me2.key) for (let e3 = 0; e3 < o; e3++) ye3[e3] = 0.7 * Me2.subject[e3] + 0.3 * ye3[e3];
    return We(ye3, f4, n, a2, Math.max(1, Math.round(0.03 * i3))), (function(e3, t2, n2, a3, r2, o2, i4, l2, s3) {
      const c4 = r2 * o2, u5 = s3.take(), h4 = (e4) => (et(e4, u5, r2, o2, i4), e4), f5 = (e4, t3) => {
        const n3 = s3.take();
        for (let a4 = 0; a4 < c4; a4++) n3[a4] = e4[a4] * t3[a4];
        return h4(n3);
      }, d4 = h4(s3.take(t2)), m5 = h4(s3.take(n2)), p5 = h4(s3.take(a3)), g5 = h4(s3.take(e3)), v6 = f5(t2, t2), x6 = f5(t2, n2), y7 = f5(t2, a3), M5 = f5(n2, n2), w5 = f5(n2, a3), b6 = f5(a3, a3), E4 = f5(t2, e3), T6 = f5(n2, e3), R6 = f5(a3, e3), k5 = s3.take(), A5 = s3.take(), F5 = s3.take(), S6 = s3.take();
      for (let e4 = 0; e4 < c4; e4++) {
        const t3 = E4[e4] - d4[e4] * g5[e4], n3 = T6[e4] - m5[e4] * g5[e4], a4 = R6[e4] - p5[e4] * g5[e4], r3 = v6[e4] - d4[e4] * d4[e4] + l2, o3 = x6[e4] - d4[e4] * m5[e4], i5 = y7[e4] - d4[e4] * p5[e4], s4 = M5[e4] - m5[e4] * m5[e4] + l2, c5 = w5[e4] - m5[e4] * p5[e4], u6 = b6[e4] - p5[e4] * p5[e4] + l2, h5 = s4 * u6 - c5 * c5, f6 = i5 * c5 - o3 * u6, _4 = o3 * c5 - i5 * s4, L6 = r3 * u6 - i5 * i5, P4 = o3 * i5 - r3 * c5, C6 = r3 * s4 - o3 * o3, D5 = r3 * h5 + o3 * f6 + i5 * _4, U5 = Math.abs(D5) > 1e-12 ? 1 / D5 : 0;
        k5[e4] = (h5 * t3 + f6 * n3 + _4 * a4) * U5, A5[e4] = (f6 * t3 + L6 * n3 + P4 * a4) * U5, F5[e4] = (_4 * t3 + P4 * n3 + C6 * a4) * U5, S6[e4] = g5[e4] - k5[e4] * d4[e4] - A5[e4] * m5[e4] - F5[e4] * p5[e4];
      }
      h4(k5), h4(A5), h4(F5), h4(S6);
      for (let r3 = 0; r3 < c4; r3++) e3[r3] = k5[r3] * t2[r3] + A5[r3] * n2[r3] + F5[r3] * a3[r3] + S6[r3];
    })(ye3, k4, A4, F4, n, a2, Math.max(2, Math.round(0.07 * i3)), 4e-3, r), { depth: ye3, water: ee3, sky: Q3, falls: ae3 };
  }
  function ot(e2, t, n, a2, r, o, i3) {
    if (t === o && n === i3) return e2[r * o + a2];
    const l = Math.max(0, Math.min(t - 1, (a2 + 0.5) * t / o - 0.5)), s2 = Math.max(0, Math.min(n - 1, (r + 0.5) * n / i3 - 0.5)), c3 = Math.min(t - 2, Math.floor(l)), u4 = Math.min(n - 2, Math.floor(s2)), h3 = l - c3, f4 = s2 - u4;
    if (c3 < 0 || u4 < 0) return e2[Math.round(s2) * t + Math.round(l)];
    const d3 = u4 * t + c3, m4 = d3 + t;
    return (e2[d3] * (1 - h3) + e2[d3 + 1] * h3) * (1 - f4) + (e2[m4] * (1 - h3) + e2[m4 + 1] * h3) * f4;
  }
  function st(e2, t, n, a2) {
    const r = new Float32Array(e2.length);
    for (let o = 0; o < 2; o++) {
      const i3 = o ? r : e2, l = o ? e2 : r;
      for (let e3 = 0; e3 < n; e3++) for (let r2 = 0; r2 < t; r2++) {
        let s2 = 0, c3 = 0;
        for (let l2 = -a2; l2 <= a2; l2++) {
          const a3 = o ? r2 : r2 + l2, u4 = o ? e3 + l2 : e3;
          a3 < 0 || u4 < 0 || a3 >= t || u4 >= n || (s2 += i3[u4 * t + a3], c3++);
        }
        l[e3 * t + r2] = s2 / c3;
      }
    }
  }
  function bt(e2) {
    return Tt(e2).slice();
  }
  function Tt(e2) {
    const t = Et.get(e2);
    if (t) return t;
    const n = (function(e3) {
      if (!Mt.test(e3) && void 0 === ct) {
        const e4 = Intl.Segmenter;
        ct = e4 ? new e4(void 0, { granularity: "grapheme" }) : null;
      }
      const t2 = ct && !Mt.test(e3) ? Array.from(ct.segment(e3), (e4) => e4.segment) : Array.from(e3);
      return t2.filter((e4) => "\n" !== e4 && "\r" !== e4 && "	" !== e4).slice(0, 256);
    })(e2);
    return Et.size >= 32 && Et.delete(Et.keys().next().value), Et.set(e2, n), n;
  }
  function Rt(e2) {
    const t = bt(e2).filter((e3) => e3.trim());
    return t.length > 0 && 2 * t.filter(He).length > t.length;
  }
  function Ft(e2 = {}, t = vt) {
    const n = "string" == typeof e2.charset && bt(e2.charset).length >= 2 ? e2.charset : t.charset, a2 = t.fluid || gt, r = void 0 === e2.fluid ? t.fluid : e2.fluid, o = false !== r && (() => {
      const e3 = true !== r && r ? { ...a2, ...r } : a2;
      return { radius: xt(e3.radius, 5e-3, 0.5, gt.radius), force: xt(e3.force, 0, 8, gt.force), dissipation: xt(e3.dissipation, 0.05, 20, gt.dissipation), refraction: xt(e3.refraction, 0, 0.5, gt.refraction), glow: xt(e3.glow, 0, 2, gt.glow), resolution: Math.round(xt(e3.resolution, 16, 512, gt.resolution)), curl: xt(e3.curl, 0, 80, gt.curl) };
    })(), i3 = ut.includes(e2.scene) ? e2.scene : t.scene, l = !!e2.clear && "object" == typeof e2.clear && ("element" in e2.clear || "nodeType" in e2.clear || "rects" in e2.clear), s2 = void 0 === e2.clear || l ? t.clear : e2.clear, c3 = !!s2 && { x: xt(s2.x, -0.5, 1.5, 0.25), y: xt(s2.y, -0.5, 1.5, 0.3), width: xt(s2.width, 0, 2, 0.5), height: xt(s2.height, 0, 2, 0.4), feather: xt(s2.feather, 5e-3, 1, 0.12), shape: "rect" === s2.shape ? "rect" : "ellipse", pointer: xt(s2.pointer, 0, 1, 0) };
    return { charset: n, cellSize: xt(e2.cellSize, 1, 96, t.cellSize), cellAspect: kt(e2.mark, t.mark, n) ? Math.max(1, xt(e2.cellAspect, 0.3, 2, t.cellAspect)) : xt(e2.cellAspect, 0.3, 2, t.cellAspect), cellFit: "fill" === e2.cellFit || "pixel" === e2.cellFit ? e2.cellFit : t.cellFit, font: "string" == typeof e2.font && e2.font.trim() ? e2.font : t.font, fontWeight: Math.round(xt(e2.fontWeight, 100, 900, t.fontWeight)), glyphScale: xt(e2.glyphScale, 0.3, 1.6, t.glyphScale), mark: ht.includes(e2.mark) ? e2.mark : t.mark, dotScale: xt(e2.dotScale, 0.1, 1.4, t.dotScale), markAngle: xt(e2.markAngle, -360, 360, t.markAngle), accents: xt(e2.accents, 0, 0.3, t.accents), shuffle: xt(e2.shuffle, 0, 4, t.shuffle), sample: "point" === e2.sample || "area" === e2.sample || "shape" === e2.sample ? e2.sample : t.sample, linePitch: xt(e2.linePitch, 0.2, 4, t.linePitch), lineWeight: xt(e2.lineWeight, 0.2, 3, t.lineWeight), sparkle: xt(e2.sparkle, 0, 0.05, t.sparkle), textRepeat: "row" === e2.textRepeat || "flow" === e2.textRepeat ? e2.textRepeat : t.textRepeat, glyphOrder: "text" === e2.glyphOrder || "tone" === e2.glyphOrder || "scatter" === e2.glyphOrder ? e2.glyphOrder : t.glyphOrder, color: "source" === e2.color || "ink" === e2.color ? e2.color : t.color, ink: yt(e2.ink, t.ink), highlight: "auto" === e2.highlight ? "auto" : yt(e2.highlight, t.highlight), ramp: At(e2.ramp, t.ramp), background: "transparent" === e2.background ? "transparent" : yt(e2.background, t.background), brightness: xt(e2.brightness, -1, 1, t.brightness), contrast: xt(e2.contrast, 0, 4, t.contrast), gamma: xt(e2.gamma, 0.2, 5, t.gamma), invert: "boolean" == typeof e2.invert ? e2.invert : t.invert, levels: "none" === e2.levels || "auto" === e2.levels ? e2.levels : t.levels, blend: "auto" === e2.blend || "coarse" === e2.blend || "on" === e2.blend || "off" === e2.blend ? e2.blend : t.blend, saturation: xt(e2.saturation, 0, 3, t.saturation), shade: xt(e2.shade, 0, 1, t.shade), backdrop: xt(e2.backdrop, 0, 1, t.backdrop), fit: "contain" === e2.fit || "cover" === e2.fit ? e2.fit : t.fit, focus: { x: xt(e2.focus?.x, 0, 1, t.focus.x), y: xt(e2.focus?.y, 0, 1, t.focus.y) }, vignette: xt(e2.vignette, 0, 1, t.vignette), drift: xt(e2.drift, 0, 2, t.drift), scene: i3, scale: xt(e2.scale, 0.2, 6, t.scale), clear: c3, speed: xt(e2.speed, 0, 5, t.speed), hover: ft.some((t2) => t2.value === e2.hover) ? e2.hover : t.hover, fluid: o, lantern: { radius: xt(e2.lantern?.radius, 0.02, 0.6, t.lantern.radius), strength: xt(e2.lantern?.strength, 0, 1.5, t.lantern.strength), trail: xt(e2.lantern?.trail, 0, 3, t.lantern.trail), follow: xt(e2.lantern?.follow, 1, 60, t.lantern.follow) }, trail: { strength: xt(e2.trail?.strength, 0, 1, t.trail.strength), radius: xt(e2.trail?.radius, 0.1, 1, t.trail.radius) }, post: { bloom: xt(e2.post?.bloom, 0, 2, t.post.bloom), bloomRadius: xt(e2.post?.bloomRadius, 0.5, 8, t.post.bloomRadius), scanlines: xt(e2.post?.scanlines, 0, 1, t.post.scanlines), grain: xt(e2.post?.grain, 0, 1, t.post.grain), chroma: xt(e2.post?.chroma, 0, 1, t.post.chroma), curvature: xt(e2.post?.curvature, 0, 1, t.post.curvature) }, scope: void 0 === e2.scope ? t.scope : (u4 = e2.scope, "subject" === u4 || "outside" === u4 ? u4 : "all"), tap: "ring" === e2.tap || "none" === e2.tap || "surface" === e2.tap ? e2.tap : t.tap, maxPixelRatio: xt(e2.maxPixelRatio, 0.5, 4, t.maxPixelRatio), respectReducedMotion: "boolean" == typeof e2.respectReducedMotion ? e2.respectReducedMotion : t.respectReducedMotion };
    var u4;
  }
  function St(e2, t, n, a2, r, o = { x: 0.5, y: 0.5 }) {
    if (!(e2 > 0 && t > 0 && n > 0 && a2 > 0)) return { scale: [1, 1], offset: [0, 0] };
    const i3 = e2 / t, l = n / a2, s2 = l > i3, c3 = "cover" === r ? s2 ? [i3 / l, 1] : [1, l / i3] : s2 ? [1, l / i3] : [i3 / l, 1];
    return { scale: c3, offset: "cover" === r ? [(1 - c3[0]) * o.x, (1 - c3[1]) * o.y] : [0.5 * (1 - c3[0]), 0.5 * (1 - c3[1])] };
  }
  function _t(e2, t, n, a2) {
    const r = Math.max(2, Math.round(e2 * n)), o = Math.max(2, Math.round(r * t)), i3 = Math.min(16, Math.max(1, a2)), l = Math.ceil(a2 / i3);
    return { width: o, height: r, columns: i3, rows: l, atlasWidth: i3 * o, atlasHeight: l * r };
  }
  function Lt(e2) {
    const t = e2.replace("#", ""), n = 3 === t.length ? t.split("").map((e3) => e3 + e3).join("") : t, a2 = Number.parseInt(n, 16);
    return Number.isFinite(a2) && 6 === n.length ? [(a2 >> 16 & 255) / 255, (a2 >> 8 & 255) / 255, (255 & a2) / 255] : [0, 0, 0];
  }
  function Pt(e2) {
    const t = new Uint32Array(256);
    let n = 0;
    for (let a3 = 0; a3 + 3 < e2.length; a3 += 4) e2[a3 + 3] < 8 || (t[Math.round(0.2126 * e2[a3] + 0.7152 * e2[a3 + 1] + 0.0722 * e2[a3 + 2])]++, n++);
    if (!n) return [0, 1];
    const a2 = (e3) => {
      let a3 = 0;
      for (let r2 = 0; r2 < 256; r2++) if (a3 += t[r2], a3 >= n * e3) return r2 / 255;
      return 1;
    }, r = a2(0.02), o = a2(0.98);
    return o - r < 0.08 ? [0, 1] : [r, o];
  }
  function Dt(e2, t, n = 24, a2 = 0.12, r = "ellipse") {
    return e2.width > 0 && e2.height > 0 && { x: (t.left - n - e2.left) / e2.width, y: (t.top - n - e2.top) / e2.height, width: (t.width + 2 * n) / e2.width, height: (t.height + 2 * n) / e2.height, feather: a2, shape: r };
  }
  function Nt() {
    if (Ut) return Ut;
    if ("undefined" == typeof document || void 0 === globalThis.WebGL2RenderingContext) return Ut = "none";
    try {
      const e2 = Ne();
      if (e2) return Ut = Bt.test(e2.renderer) ? "software" : "gpu";
      const t = document.createElement("canvas").getContext("webgl2");
      if (!t) return Ut = "none";
      const n = t.getExtension("WEBGL_debug_renderer_info"), a2 = String(t.getParameter(n ? n.UNMASKED_RENDERER_WEBGL : t.RENDERER) ?? "");
      return t.getExtension("WEBGL_lose_context")?.loseContext(), Ut = Bt.test(a2) ? "software" : "gpu";
    } catch {
      return Ut = "none";
    }
  }
  function Gt(e2, t) {
    let n = Ot.get(e2);
    n && n.length === t.length || Ot.set(e2, n = new Float64Array(t.length).fill(NaN));
    let a2 = false;
    for (let e3 = 0; e3 < t.length; e3++) n[e3] !== t[e3] && (a2 = true, n[e3] = t[e3]);
    return a2;
  }
  function Zt(e2, t, n, a2) {
    const r = Math.min(globalThis.devicePixelRatio || 1, e2.maxPixelRatio, Math.sqrt(8294400 / Math.max(1, t * n)));
    return a2 < 1 && r > 1 ? Math.max(1, r * a2) : r;
  }
  function nn(e2, t, n) {
    const a2 = bt(e2.charset), r = document.createElement("canvas");
    r.width = t.atlasWidth, r.height = t.atlasHeight;
    const o = r.getContext("2d");
    o.fillStyle = "#fff", o.textAlign = "center", o.textBaseline = "alphabetic";
    const i3 = Qt(e2, t), l = Math.max(1, t.height * e2.glyphScale), s2 = `${e2.fontWeight} ${l}px "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", YuGothic, "Noto Sans JP", "Noto Sans CJK JP", Meiryo, sans-serif, ${e2.font}`;
    o.font = i3;
    const c3 = o.measureText("M"), u4 = c3.actualBoundingBoxAscent || t.height * e2.glyphScale * 0.7, h3 = c3.actualBoundingBoxDescent || 0, f4 = (t.height + u4 - h3) / 2;
    a2.forEach((e3, n2) => {
      const a3 = n2 % t.columns * t.width + t.width / 2, r2 = Math.floor(n2 / t.columns) * t.height + f4, c4 = He(e3);
      if (o.save(), o.beginPath(), o.rect(a3 - t.width / 2, r2 - f4, t.width, t.height), o.clip(), c4) {
        o.font = s2;
        const r3 = o.measureText(e3), c5 = Math.max(r3.width, (r3.actualBoundingBoxLeft || 0) + (r3.actualBoundingBoxRight || 0)), u5 = (r3.actualBoundingBoxAscent || 0.88 * l) + (r3.actualBoundingBoxDescent || 0.12 * l), h4 = Math.min(1, 0.94 * t.width / Math.max(1, c5), 0.94 * t.height / Math.max(1, u5));
        o.translate(a3, Math.floor(n2 / t.columns) * t.height + t.height / 2), o.scale(h4, h4), o.translate(((r3.actualBoundingBoxLeft || 0) - (r3.actualBoundingBoxRight || 0)) / 2, ((r3.actualBoundingBoxAscent || 0.88 * l) - (r3.actualBoundingBoxDescent || 0.12 * l)) / 2), o.fillText(e3, 0, 0), o.font = i3;
      } else {
        const n3 = o.measureText(e3).width;
        o.translate(a3, r2), n3 > 0.96 * t.width && o.scale(0.96 * t.width / n3, 1), o.fillText(e3, 0, 0);
      }
      o.restore();
    });
    let d3 = true;
    const m4 = document.fonts;
    try {
      d3 = !m4?.check || m4.check(i3, a2.join(""));
    } catch {
    }
    return n && queueMicrotask(() => {
      r.width = r.height = 1;
    }), { image: r, final: d3 };
  }
  function an(e2) {
    const t = bt(e2.charset), n = new Uint8Array(16 * t.length), a2 = _t(60, e2.cellAspect, 1, t.length);
    try {
      const { image: r } = nn(e2, a2, false), o = r, i3 = o.width, l = o.getContext("2d", { willReadFrequently: true }).getImageData(0, 0, o.width, o.height).data;
      o.width = o.height = 1, t.forEach((e3, t2) => {
        const r2 = t2 % a2.columns * a2.width, o2 = Math.floor(t2 / a2.columns) * a2.height, s2 = new Float64Array(15), c3 = new Float64Array(15);
        let u4 = 0;
        for (let e4 = 0; e4 < a2.height; e4++) for (let t3 = 0; t3 < a2.width; t3++) {
          const n2 = l[4 * ((o2 + e4) * i3 + r2 + t3) + 3] / 255, h3 = 3 * Math.min(4, Math.floor(5 * e4 / a2.height)) + Math.min(2, Math.floor(3 * t3 / a2.width));
          s2[h3] += n2, c3[h3]++, u4 += n2;
        }
        for (let e4 = 0; e4 < 15; e4++) n[16 * t2 + e4] = Math.round(255 * s2[e4] / Math.max(1, c3[e4]));
        n[16 * t2 + 15] = Math.round(255 * u4 / (a2.width * a2.height));
      });
    } catch {
    }
    return n;
  }
  function on(e2, t = {}) {
    if ("undefined" == typeof document || e2.ownerDocument !== document) return false;
    const n = e2.clientWidth, a2 = e2.clientHeight;
    if (!n || !a2) return false;
    const r = Ne();
    if (!r || r.lost) return false;
    const { clear: o, source: i3, interactionTarget: l, onError: s2, label: c3, ...u4 } = t, h3 = Ft(u4), f4 = _t(h3.cellSize, h3.cellAspect, Zt(h3, n, a2, r.scale), bt(h3.charset).length), d3 = Jt(h3, f4);
    if (r.hasAtlas(d3)) return false;
    try {
      r.releaseAtlas(r.atlas(d3, () => nn(h3, f4, true), rn), rn);
    } catch {
      return false;
    }
    return true;
  }
  function ln(e2 = {}) {
    const t = Nt();
    return "gpu" === t || "software" === t && !!e2.allowSoftware;
  }
  function sn(e2, t = {}) {
    const n = (e3) => "undefined" != typeof HTMLElement && e3 instanceof HTMLElement, a2 = (e3) => {
      const t2 = e3.clear;
      return r(t2) ? { element: null, rest: { ...e3, clear: false } } : n(t2) ? { element: { element: t2 }, rest: { ...e3, clear: void 0 } } : t2 && "object" == typeof t2 && n(t2.element) ? { element: t2, rest: { ...e3, clear: void 0 } } : { element: null, rest: e3 };
    }, r = (e3) => !!e3 && "object" == typeof e3 && "rects" in e3;
    let o = a2(t).element, i3 = r(t.clear) ? t.clear : null, l = Ft(a2(t).rest);
    const s2 = t.onError, c3 = e2.ownerDocument, u4 = !c3 || "undefined" == typeof document || c3 === document, f4 = t.context ?? "auto", g4 = !u4 || "own" === f4 || "auto" === f4 && Yt < 2 && (() => {
      const t2 = e2.clientWidth || 0, n2 = e2.clientHeight || 0, a3 = Math.min(globalThis.devicePixelRatio || 1, l.maxPixelRatio);
      return t2 * n2 * a3 * a3;
    })() >= 921600 ? e2.getContext("webgl2", Kt) : null, v5 = !g4 && u4 ? Ne() : null, y6 = v5 ? e2.getContext("2d", { alpha: true }) : null, S5 = !(!v5 || !y6), C5 = S5 ? v5.gl : g4 ?? e2.getContext("webgl2", Kt);
    if (!C5) throw new Error("WebGL2 is not available for the glyph field.");
    let D4 = C5;
    S5 || Yt++;
    const U4 = Le(D4), I5 = S5 ? null : D4.getContextAttributes(), B5 = !!I5 && Object.keys(Kt).every((e3) => I5[e3] === Kt[e3]), N4 = S5 ? null : new De(D4, () => {
      Ca() && Ka();
    }), O3 = () => S5 ? v5.frames : N4;
    S5 && ((e3) => {
      Ge.add(e3);
    })(e2), e2.setAttribute("role", "img"), e2.setAttribute("aria-label", t.label ?? "ASCII artwork"), e2.dataset.renderer = "glyph-field";
    let G3 = false;
    const X3 = S5 ? null : D4.getExtension("KHR_parallel_shader_compile");
    let q5, H4, z5 = null, W3 = null, V3 = null, j4 = null, Q3 = null, J3 = [], Z3 = [], ee3 = null, te3 = false, ne3 = null, ae3 = null;
    const oe3 = [];
    let ie3 = 0, le3 = 0, se3 = 1, ce3 = 0, ue3 = _t(l.cellSize, l.cellAspect, 1, 2), he3 = 2, fe3 = 0, de3 = 0, me3 = 0, pe3 = null, ge3 = false, we2 = null, be3 = 0, Ee2 = 0, Te2 = 0, Re2 = null, ke2 = 0, Ae2 = 0, _e2 = 0, Pe2 = true, Ce2 = 0, Ue2 = [0, 1], Ie2 = -1 / 0, Be2 = -1 / 0, Oe2 = false;
    const Xe2 = (() => {
      const e3 = "undefined" == typeof navigator ? void 0 : navigator;
      return 1e3 / (e3 && (e3.hardwareConcurrency > 0 && e3.hardwareConcurrency <= 2 || e3.deviceMemory && e3.deviceMemory <= 2 || e3.connection?.saveData) ? 30 : 60) - 2;
    })(), qe2 = new Float32Array(16);
    let He2 = false, Ve2 = 0, Ke2 = 0, et2 = true, tt2 = false, nt2 = false, at2 = false, ct2 = false, ut2 = true, ft2 = (t.effects ?? []).slice(0, 4), dt2 = !!t.live, mt2 = [];
    const pt2 = { target: null, at: [-1, -1], presence: 0, data: new Float32Array(32) };
    let gt2 = null, vt2 = null, xt2 = 1 / 60, yt2 = 0, Mt2 = 0, wt = [];
    const Et2 = new Float32Array(16), Rt2 = () => {
      if (!o) return;
      const { element: t2, padding: n2 = 32, feather: a3 = 0.16, shape: r2 = "rect", pointer: i4 = 0 } = o, s3 = Dt(e2.getBoundingClientRect(), t2.getBoundingClientRect(), n2, a3, r2), c4 = s3 && i4 > 0 ? { ...s3, pointer: Math.min(1, Math.max(0, i4)) } : s3, u5 = l.clear;
      JSON.stringify(u5) !== JSON.stringify(c4) && (l = { ...l, clear: c4 }, et2 = true);
    };
    let kt2 = null, At2 = new Uint8Array(0), Ut2 = 0, Bt2 = 0, Nt2 = false, Ot2 = null, Xt2 = new Float64Array(0), nn2 = true;
    const an2 = () => {
      if (!i3) return void (Nt2 && (Nt2 = false, et2 = true));
      const t2 = i3.rects, n2 = "function" == typeof t2 ? t2() : t2;
      if (n2 === Ot2 && !nn2) return;
      Ot2 = n2;
      const a3 = e2.getBoundingClientRect(), [r2, o2] = (function(e3, t3, n3 = 256) {
        const a4 = Math.min(1 / 6, n3 / Math.max(1, e3, t3));
        return [Math.max(2, Math.round(e3 * a4)), Math.max(2, Math.round(t3 * a4))];
      })(a3.width, a3.height), l2 = new Float64Array(4 * n2.length + 6);
      l2[0] = a3.left, l2[1] = a3.top, l2[2] = a3.width, l2[3] = a3.height, l2[4] = i3.padding ?? 8, l2[5] = i3.softness ?? 28, n2.forEach((e3, t3) => {
        l2[6 + 4 * t3] = e3.left, l2[7 + 4 * t3] = e3.top, l2[8 + 4 * t3] = e3.width, l2[9 + 4 * t3] = e3.height;
      });
      const s3 = !nn2 && l2.length === Xt2.length && l2.every((e3, t3) => e3 === Xt2[t3]);
      nn2 = false, s3 && Nt2 || (Xt2 = l2, At2 = (function(e3, t3, n3, a4, r3 = 8, o3 = 28, i4 = new Uint8Array(n3 * a4)) {
        const l3 = n3 * a4;
        if (i4.length !== l3 && (i4 = new Uint8Array(l3)), i4.fill(0), !(t3.width > 0 && t3.height > 0 && e3.length)) return i4;
        const s4 = n3 / t3.width, c4 = a4 / t3.height, u5 = Math.max(0, Math.round(o3 / 2.56 * s4)), h3 = r3 + 0.5 * o3;
        for (const r4 of e3) {
          if (!(r4.width > 0 && r4.height > 0)) continue;
          const e4 = Math.max(0, Math.round((r4.left - h3 - t3.left) * s4)), o4 = Math.min(n3, Math.round((r4.left + r4.width + h3 - t3.left) * s4)), l4 = Math.max(0, Math.round((r4.top - h3 - t3.top) * c4)), u6 = Math.min(a4, Math.round((r4.top + r4.height + h3 - t3.top) * c4));
          for (let t4 = l4; t4 < u6; t4++) i4.fill(255, (a4 - 1 - t4) * n3 + e4, (a4 - 1 - t4) * n3 + Math.max(e4, o4));
        }
        if (!u5) return i4;
        const f5 = new Float32Array(Math.max(n3, a4)), d3 = new Float32Array(Math.max(n3, a4) + 1), m4 = (e4, t4, n4) => {
          for (let a5 = 0; a5 < 3; a5++) {
            for (let a6 = 0; a6 < e4; a6++) f5[a6] = i4[n4 + a6 * t4];
            d3[0] = 0;
            for (let t5 = 0; t5 < e4; t5++) d3[t5 + 1] = d3[t5] + f5[t5];
            for (let a6 = 0; a6 < e4; a6++) {
              const r4 = Math.max(0, a6 - u5), o4 = Math.min(e4, a6 + u5 + 1);
              i4[n4 + a6 * t4] = Math.round((d3[o4] - d3[r4]) / (o4 - r4));
            }
          }
        };
        for (let e4 = 0; e4 < a4; e4++) m4(n3, 1, e4 * n3);
        for (let e4 = 0; e4 < n3; e4++) m4(a4, n3, e4);
        return i4;
      })(n2, a3, r2, o2, l2[4], l2[5], At2), nt2 || (kt2 ?? (kt2 = On(D4.LINEAR)), D4.bindTexture(D4.TEXTURE_2D, kt2), D4.pixelStorei(D4.UNPACK_ALIGNMENT, 1), D4.pixelStorei(D4.UNPACK_FLIP_Y_WEBGL, false), D4.pixelStorei(D4.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false), r2 !== Ut2 || o2 !== Bt2 ? D4.texImage2D(D4.TEXTURE_2D, 0, D4.R8, r2, o2, 0, D4.RED, D4.UNSIGNED_BYTE, At2) : D4.texSubImage2D(D4.TEXTURE_2D, 0, 0, 0, r2, o2, D4.RED, D4.UNSIGNED_BYTE, At2), D4.pixelStorei(D4.UNPACK_ALIGNMENT, 4), Ut2 = r2, Bt2 = o2, Nt2 = true, et2 = true));
    }, rn2 = () => {
      et2 = true, Ka();
    };
    let on2 = false;
    const ln2 = () => {
      const e3 = !!i3 && "function" == typeof i3.rects && "undefined" != typeof window && "function" == typeof window.addEventListener;
      e3 !== on2 && (on2 = e3, e3 ? window.addEventListener("scroll", rn2, { passive: true, capture: true }) : window.removeEventListener("scroll", rn2, { capture: true }));
    }, sn2 = (e3) => "lantern" === e3 || "loupe" === e3 || "reveal" === e3, cn2 = { target: null, at: null, strength: 0, trail: [] }, un2 = new Float32Array(36);
    let hn2 = null, fn2 = null, dn2 = false;
    const mn2 = () => {
      if (!ie3 || !le3) return null;
      const e3 = ie3 / le3, t2 = Math.round(e3 >= 1 ? 128 : 128 * e3), n2 = Math.round(e3 >= 1 ? 128 / e3 : 128);
      return hn2 && hn2.width === t2 && hn2.height === n2 || (hn2 = new ze(t2, n2), fn2 || (fn2 = On(D4.LINEAR)), D4.bindTexture(D4.TEXTURE_2D, fn2), D4.texImage2D(D4.TEXTURE_2D, 0, D4.RGBA8, t2, n2, 0, D4.RGBA, D4.UNSIGNED_BYTE, hn2.pixels), dn2 = true), hn2;
    };
    let pn2 = null, gn2 = null, vn = new Uint8Array(0), xn = false, yn = null, Mn = null, wn = -1;
    const bn = [-0.5, -0.8], En = [0, 0], Tn2 = () => {
      if (pn2 && pe3) try {
        if (Mn ?? (Mn = document.createElement("canvas").getContext("2d", { willReadFrequently: true })), !Mn) return;
        const e3 = pe3 instanceof HTMLVideoElement, t2 = e3 ? pn2.cols >> 1 : pn2.cols, n2 = e3 ? pn2.rows >> 1 : pn2.rows, a3 = Mn.canvas;
        a3.width !== t2 || a3.height !== n2 ? (a3.width = t2, a3.height = n2) : Mn.clearRect(0, 0, t2, n2);
        const r2 = be3 || 1, o2 = Ee2 || 1;
        Mn.drawImage(pe3, Oa.offset[0] * r2, Oa.offset[1] * o2, Oa.scale[0] * r2, Oa.scale[1] * o2, 0, 0, t2, n2), yn = (function(e4, t3, n3, a4, r3 = e4) {
          const o3 = t3 * n3, i4 = a4?.length === o3 * $e ? a4 : new Float32Array(o3 * $e);
          if (!o3) return i4;
          const l2 = Math.min(t3, n3), s3 = new Float32Array(o3), c4 = new Float32Array(o3), u5 = new Float32Array(o3), h3 = new Float32Array(o3), f5 = new Float32Array(o3), d3 = new Float32Array(o3);
          for (let t4 = 0; t4 < o3; t4++) {
            const n4 = e4[4 * t4 + 3] / 255;
            s3[t4] = (0.299 * e4[4 * t4] + 0.587 * e4[4 * t4 + 1] + 0.114 * e4[4 * t4 + 2]) / 255 * n4;
          }
          c4.set(s3), We(c4, d3, t3, n3, Math.max(1, Math.round(0.012 * l2))), u5.set(s3), We(u5, d3, t3, n3, Math.max(1, Math.round(0.03 * l2)));
          for (let e5 = 0; e5 < o3; e5++) {
            h3[e5] = Math.abs(s3[e5] - c4[e5]);
            const t4 = Math.max(0, s3[e5] - 0.55) / 0.45;
            f5[e5] = t4 * t4;
          }
          We(h3, d3, t3, n3, Math.max(1, Math.round(0.02 * l2)));
          const m4 = 1 / Math.max(0.02, Qe(h3, 0.95));
          We(f5, d3, t3, n3, Math.max(1, Math.round(0.05 * l2)));
          const p4 = 1 / Math.max(0.03, Qe(f5, 0.98)), g5 = Math.max(1, Math.ceil(Math.sqrt(o3 / 12e3))), v6 = Math.max(1, Math.floor(t3 / g5)), x5 = Math.max(1, Math.floor(n3 / g5)), y7 = v6 * x5;
          let M4 = e4, w4 = r3;
          if (g5 > 1) {
            const n4 = new Uint8ClampedArray(4 * y7), a5 = r3 === e4 ? n4 : new Uint8ClampedArray(4 * y7);
            for (let o4 = 0; o4 < x5; o4++) for (let i5 = 0; i5 < v6; i5++) {
              const l3 = [0, 0, 0, 0, 0, 0, 0];
              for (let s5 = o4 * g5; s5 < (o4 + 1) * g5; s5++) for (let o5 = i5 * g5; o5 < (i5 + 1) * g5; o5++) {
                const i6 = 4 * (s5 * t3 + o5);
                for (let t4 = 0; t4 < 4; t4++) l3[t4] += e4[i6 + t4];
                if (a5 !== n4) for (let e5 = 0; e5 < 3; e5++) l3[4 + e5] += r3[i6 + e5];
              }
              const s4 = 4 * (o4 * v6 + i5), c5 = g5 * g5;
              for (let e5 = 0; e5 < 4; e5++) n4[s4 + e5] = l3[e5] / c5;
              if (a5 !== n4) {
                for (let e5 = 0; e5 < 3; e5++) a5[s4 + e5] = l3[4 + e5] / c5;
                a5[s4 + 3] = n4[s4 + 3];
              }
            }
            M4 = n4, w4 = a5;
          }
          Ze?.n !== y7 && (Ze = new Je(y7)), Ze.reset();
          const { depth: b5, water: E3, sky: T5, falls: R5 } = rt(M4, w4, v6, x5, Ze), k4 = Qe(b5, 0.03), A4 = Qe(b5, 0.97), F4 = Math.max(0.05, A4 - k4);
          let S6 = 0, _3 = 0, L5 = 0;
          const P3 = new Float32Array(o3);
          for (let e5 = 0; e5 < n3; e5++) for (let a5 = 0; a5 < t3; a5++) {
            const r4 = e5 * t3 + a5, o4 = r4 * $e, l3 = Ye((ot(b5, v6, x5, a5, e5, t3, n3) - k4) / F4);
            i4[o4 + 1] = l3, i4[o4 + 8] = Ye(ot(E3, v6, x5, a5, e5, t3, n3)), i4[o4 + 9] = Ye(ot(T5, v6, x5, a5, e5, t3, n3)), i4[o4 + 10] = Ye(ot(R5, v6, x5, a5, e5, t3, n3));
            const c5 = l3 * l3 * l3 * (0.25 + s3[r4]);
            S6 += (a5 + 0.5) / t3 * c5, _3 += (e5 + 0.5) / n3 * c5, L5 += c5, P3[r4] = Math.hypot(u5[e5 * t3 + Math.min(t3 - 1, a5 + 1)] - u5[e5 * t3 + Math.max(0, a5 - 1)], u5[Math.min(n3 - 1, e5 + 1) * t3 + a5] - u5[Math.max(0, e5 - 1) * t3 + a5]);
          }
          S6 = L5 > 0 ? Math.max(0.3, Math.min(0.7, S6 / L5)) : 0.5, _3 = L5 > 0 ? Math.max(0.3, Math.min(0.7, _3 / L5)) : 0.5;
          const C6 = 1 / Math.max(4e-3, Qe(P3, 0.97));
          for (let e5 = 0; e5 < n3; e5++) for (let a5 = 0; a5 < t3; a5++) {
            const r4 = e5 * t3 + a5, o4 = r4 * $e, l3 = (u5[e5 * t3 + Math.min(t3 - 1, a5 + 1)] - u5[e5 * t3 + Math.max(0, a5 - 1)]) * C6, s4 = (u5[Math.min(n3 - 1, e5 + 1) * t3 + a5] - u5[Math.max(0, e5 - 1) * t3 + a5]) * C6;
            i4[o4] = u5[r4], i4[o4 + 2] = Math.min(1, f5[r4] * p4), i4[o4 + 3] = Math.min(1, h3[r4] * m4), i4[o4 + 4] = Math.max(-1, Math.min(1, -l3)), i4[o4 + 5] = Math.max(-1, Math.min(1, -s4)), i4[o4 + 6] = S6, i4[o4 + 7] = _3;
          }
          return i4;
        })(Mn.getImageData(0, 0, t2, n2).data, t2, n2, yn), En[0] = t2, En[1] = n2, (function(e4, t3, n3 = [-0.5, -0.8], a4 = e4.cols, r3 = e4.rows) {
          const { cols: o3, rows: i4, speed: l2, damp: s3, wall: c4 } = e4, u5 = $e;
          if (t3.length !== a4 * r3 * u5) return n3;
          let h3 = 0, f5 = 0, d3 = 0;
          for (let e5 = 0, n4 = 0; e5 < i4; e5++) {
            const m4 = Math.min(r3 - 1, e5 * r3 / i4 | 0);
            for (let p4 = 0; p4 < o3; p4++, n4++) {
              const g5 = Math.min(a4 - 1, p4 * a4 / o3 | 0), v6 = (m4 * a4 + g5) * u5, x5 = t3[v6 + 3], y7 = t3[v6 + 8], M4 = t3[v6 + 9], w4 = t3[v6 + 2], b5 = t3[v6 + 1], E3 = g5 < a4 - 1 ? u5 : 0, T5 = g5 > 0 ? -u5 : 0, R5 = m4 < r3 - 1 ? a4 * u5 : 0, k4 = m4 > 0 ? -a4 * u5 : 0, A4 = Math.hypot(t3[v6 + 1 + E3] - t3[v6 + 1 + T5], t3[v6 + 1 + R5] - t3[v6 + 1 + k4]), F4 = Math.hypot(t3[v6 + 4], t3[v6 + 5]), S6 = Math.max(y7, 0.9 * M4), _3 = 1 - it(0.2, 0.8, x5), L5 = Math.max(0.12, Math.max(S6, 0.2 + 0.65 * _3) * (1 - 0.45 * it(0.55, 0.95, b5) * (1 - y7)));
              l2[n4] = L5 * L5;
              const P3 = Math.max(0, 1 - S6);
              s3[n4] = 0.9 * y7 + 1.6 * M4 * (1 - y7) + P3 * (1.4 + 6.5 * it(0.25, 0.9, x5)), c4[n4] = Math.min(0.4, 0.35 * it(0.12, 0.35, A4) * (1 - 0.6 * y7) + 0.1 * it(0.6, 1, F4) * (1 - S6)), h3 += (p4 / (o3 - 1) - 0.5) * w4, f5 += (e5 / (i4 - 1) - 0.5) * w4, d3 += w4;
            }
          }
          if (st(l2, o3, i4, 2), st(s3, o3, i4, 1), d3 > 0.5) {
            const e5 = Math.hypot(h3, f5);
            e5 / d3 > 0.02 && (n3[0] = h3 / e5, n3[1] = f5 / e5);
          }
        })(pn2, yn, bn, t2, n2);
      } catch {
      }
    }, Rn2 = (e3, t2, n2) => {
      if (!ie3 || !le3) return;
      const a3 = ie3 / le3, r2 = Math.round(a3 >= 1 ? 128 : 128 * a3), o2 = Math.round(a3 >= 1 ? 128 / a3 : 128);
      pn2 && pn2.cols === r2 && pn2.rows === o2 || (pn2 = new lt(r2, o2), yn = null, vn = new Uint8Array(r2 * o2 * 4), gn2 ?? (gn2 = On(D4.LINEAR)), D4.bindTexture(D4.TEXTURE_2D, gn2), D4.texImage2D(D4.TEXTURE_2D, 0, D4.RGBA8, r2, o2, 0, D4.RGBA, D4.UNSIGNED_BYTE, null)), pn2.base = 1.1 * Math.min(r2, o2), pn2.mass = 0, pn2.calm = 7, pn2.fade = 1.6, Tn2(), wn = _e2, pn2.drop(e3 * (r2 - 1), t2 * (o2 - 1), n2, 2.2), Ka();
    }, kn2 = (e3) => {
      if (!pn2?.live || !gn2) return !!xn && (xn = false, true);
      pe3 instanceof HTMLVideoElement && wn !== _e2 && (Tn2(), wn = _e2), pn2.step(e3, 0.45 + 0.55 * Math.exp(-pn2.age / 0.7));
      const t2 = Math.min(1, Math.exp(-(pn2.age - 0.9) / 0.5));
      return t2 < 0.02 ? (pn2.clear(), xn = false, true) : ((function(e4, t3, n2, a3, r2 = 1, o2 = e4.cols, i4 = e4.rows) {
        const { cols: l2, rows: s3, h: c4, trace: u5 } = e4, h3 = r2 / Math.max(0.01, e4.front), f5 = n2[0], d3 = n2[1], m4 = t3.length === o2 * i4 * 11;
        for (let e5 = 0, n3 = 0; e5 < s3; e5++) {
          const r3 = Math.min(i4 - 1, e5 * i4 / s3 | 0);
          for (let i5 = 0; i5 < l2; i5++, n3++) {
            const p4 = c4[n3] * h3, g5 = 11 * (r3 * o2 + Math.min(o2 - 1, i5 * o2 / l2 | 0)), v6 = m4 ? t3[g5 + 9] : 0, x5 = m4 ? Math.max(t3[g5 + 8], 0.75 * (1 - it(0.1, 0.45, t3[g5 + 3])) * (1 - v6)) : 0, y7 = Math.max(0, 1 - Math.max(x5, v6)), M4 = 0.5 * (c4[i5 < l2 - 1 ? n3 + 1 : n3] - c4[i5 > 0 ? n3 - 1 : n3]) * h3, w4 = 0.5 * (c4[e5 < s3 - 1 ? n3 + l2 : n3] - c4[e5 > 0 ? n3 - l2 : n3]) * h3, b5 = (6 * -M4 + (m4 ? 0.35 * t3[g5 + 4] : 0)) * f5 + (6 * -w4 + (m4 ? 0.35 * t3[g5 + 5] : 0)) * d3, E3 = Math.max(-1, Math.min(1, b5)), T5 = p4 > 0 ? p4 : 0.45 * p4;
            let R5 = x5 * (0.8 * T5 + 0.4 * E3 * Math.min(1, 4 * Math.abs(p4))) + v6 * (0.3 * Math.min(1, u5[n3] * h3) + 0.15 * T5) + y7 * (0.55 * T5 + 0.25 * E3 * Math.min(1, 4 * Math.abs(p4)));
            const k4 = x5 * Math.max(0, E3) ** 3 * Math.min(1, 3 * Math.max(0, p4)) * 0.9 + y7 * Math.max(0, E3) ** 4 * Math.min(1, 3 * Math.max(0, p4)) * 0.25;
            R5 = Math.max(-1, Math.min(1, R5));
            const A4 = Math.round(32767 * R5 + 32768);
            a3[4 * n3] = A4 >>> 8, a3[4 * n3 + 1] = 255 & A4, a3[4 * n3 + 2] = Math.round(255 * Math.min(1, k4)), a3[4 * n3 + 3] = 255;
          }
        }
      })(pn2, yn ?? new Float32Array(0), bn, vn, t2, En[0], En[1]), D4.bindTexture(D4.TEXTURE_2D, gn2), D4.pixelStorei(D4.UNPACK_FLIP_Y_WEBGL, false), D4.pixelStorei(D4.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false), D4.texSubImage2D(D4.TEXTURE_2D, 0, 0, 0, pn2.cols, pn2.rows, D4.RGBA, D4.UNSIGNED_BYTE, vn), xn = true, true);
    };
    let An2 = 0;
    const Fn = "function" == typeof matchMedia ? matchMedia("(prefers-reduced-motion: reduce)") : null;
    let Sn = !!Fn?.matches;
    const _n = () => l.respectReducedMotion && Sn;
    let Ln;
    const Pn = new Promise((e3) => {
      Ln = e3;
    });
    let Cn = true;
    const Dn = (e3) => s2?.(e3 instanceof Error ? e3 : new Error(String(e3))), Un = (e3, t2) => {
      const n2 = D4.createShader(e3);
      return oe3.push(n2), D4.shaderSource(n2, t2), D4.compileShader(n2), n2;
    }, In = (e3) => {
      if (S5) return v5.program(e3);
      ae3 ?? (ae3 = Un(D4.VERTEX_SHADER, "#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}"));
      const t2 = D4.createProgram(), n2 = Un(D4.FRAGMENT_SHADER, e3);
      return D4.attachShader(t2, ae3), D4.attachShader(t2, n2), D4.linkProgram(t2), { program: t2, locations: null, fragment: n2 };
    }, Bn = (e3, t2 = false) => {
      if (e3.locations) return true;
      if (S5) return v5.linked(e3, t2);
      const { program: n2, fragment: a3 } = e3;
      if (!t2 && X3 && !D4.getProgramParameter(n2, X3.COMPLETION_STATUS_KHR)) return false;
      if (!D4.getProgramParameter(n2, D4.LINK_STATUS)) {
        if (D4.isContextLost()) return false;
        throw new Error(D4.getShaderInfoLog(a3) || D4.getProgramInfoLog(n2) || "Glyph field program failed to link.");
      }
      const r2 = {};
      for (let e4 = D4.getProgramParameter(n2, D4.ACTIVE_UNIFORMS) - 1; e4 >= 0; e4--) {
        const t3 = D4.getActiveUniform(n2, e4).name.replace(/\[0\]$/, "");
        r2[t3] = D4.getUniformLocation(n2, t3);
      }
      return e3.locations = r2, true;
    }, Nn = (e3 = false) => {
      if (!z5 || !W3) return false;
      try {
        if (!Bn(z5, e3)) return false;
      } catch (e4) {
        if (!ft2.length) throw e4;
        const t2 = ft2.map((e5) => e5.name).join(", ");
        return $a([]), Yn(), Dn(new Error(`Field effects (${t2}) did not compile, so the field draws without them. ${e4 instanceof Error ? e4.message : String(e4)}`)), false;
      }
      return Bn(W3, e3);
    }, On = (e3) => {
      const t2 = D4.createTexture();
      return D4.bindTexture(D4.TEXTURE_2D, t2), D4.texParameteri(D4.TEXTURE_2D, D4.TEXTURE_MIN_FILTER, e3), D4.texParameteri(D4.TEXTURE_2D, D4.TEXTURE_MAG_FILTER, e3 === D4.LINEAR_MIPMAP_LINEAR ? D4.LINEAR : e3), D4.texParameteri(D4.TEXTURE_2D, D4.TEXTURE_WRAP_S, D4.CLAMP_TO_EDGE), D4.texParameteri(D4.TEXTURE_2D, D4.TEXTURE_WRAP_T, D4.CLAMP_TO_EDGE), t2;
    }, Gn = () => {
      Q3 && (D4.deleteTexture(Q3.ink), D4.deleteTexture(Q3.under), D4.deleteFramebuffer(Q3.buffer), Q3.glow && D4.deleteTexture(Q3.glow), Q3 = null);
    }, Xn = () => (function(e3, t2, n2, a3, r2, o2, i4) {
      if ("fill" !== e3 || !(r2 > 0 && o2 > 0)) return [i4.width, i4.height];
      const l2 = t2 * a3, s3 = l2 * n2;
      return [r2 / Math.max(1, Math.floor(r2 / s3 + 1e-6)), o2 / Math.max(1, Math.floor(o2 / l2 + 1e-6))];
    })(l.cellFit, l.cellSize, l.cellAspect, se3, ie3, le3, ue3), qn = () => !!l.fluid && "fluid" === Ct(l), Hn = () => {
      ee3?.release(), te3 = false, J3.forEach((e3) => D4.deleteTexture(e3)), Z3.forEach((e3) => D4.deleteFramebuffer(e3)), J3 = [], Z3 = [];
    };
    function zn() {
      V3 && !S5 && D4.deleteProgram(V3.program), V3 = In(((e3) => `#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uPrevious;
uniform vec2 uSize;
uniform float uAspect, uDt, uDecay, uEnergyDecay, uRadius, uSplat;
uniform vec2 uFrom, uTo, uForce;
out vec4 outColor;
${m(e3)}
float segment(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-8),0.,1.);return length(pa-ba*h);}
void main(){
  vec2 uv=gl_FragCoord.xy/uSize;
  vec4 here=decodeFluid(texture(uPrevious,uv));
  vec4 state=decodeFluid(texture(uPrevious,uv-uDt*here.xy*vec2(1./uAspect,1.)));
  state.xy*=exp(-uDt*uDecay);
  state.z*=exp(-uDt*uEnergyDecay);
  if(uSplat>.5){
    vec2 scale=vec2(uAspect,1.);
    float d=segment(uv*scale,uFrom*scale,uTo*scale);
    float g=exp(-d*d/(uRadius*uRadius));
    state.xy+=uForce*g;
    state.z=min(1.,state.z+g*min(1.,length(uForce)*.5+.08));
  }
  float speed=length(state.xy);
  if(speed>5.)state.xy*=5./speed;
  outColor=encodeFluid(state);
}`)(G3)), S5 ? ee3?.release() : ee3?.dispose(), ee3 = G3 ? null : (function(e3, t2, n2) {
        const a3 = { splat: t2(M), curl: t2(w), vorticity: t2(b), divergence: t2(E), fade: t2(T), pressure: t2(R), gradient: t2(k), advect: t2(A) }, r2 = Object.values(a3);
        let o2 = 0, i4 = 0, l2 = [], s3 = [], c4 = null, u5 = null;
        const h3 = (t3) => {
          const n3 = e3.createTexture();
          e3.bindTexture(e3.TEXTURE_2D, n3), e3.texParameteri(e3.TEXTURE_2D, e3.TEXTURE_MIN_FILTER, t3), e3.texParameteri(e3.TEXTURE_2D, e3.TEXTURE_MAG_FILTER, t3), e3.texParameteri(e3.TEXTURE_2D, e3.TEXTURE_WRAP_S, e3.CLAMP_TO_EDGE), e3.texParameteri(e3.TEXTURE_2D, e3.TEXTURE_WRAP_T, e3.CLAMP_TO_EDGE), e3.texImage2D(e3.TEXTURE_2D, 0, e3.RGBA16F, o2, i4, 0, e3.RGBA, e3.HALF_FLOAT, null);
          const a4 = e3.createFramebuffer();
          return e3.bindFramebuffer(e3.FRAMEBUFFER, a4), e3.framebufferTexture2D(e3.FRAMEBUFFER, e3.COLOR_ATTACHMENT0, e3.TEXTURE_2D, n3, 0), e3.checkFramebufferStatus(e3.FRAMEBUFFER) !== e3.FRAMEBUFFER_COMPLETE ? (e3.deleteFramebuffer(a4), e3.deleteTexture(n3), null) : (e3.viewport(0, 0, o2, i4), e3.clearColor(0, 0, 0, 1), e3.clear(e3.COLOR_BUFFER_BIT), { texture: n3, buffer: a4 });
        }, f5 = (t3) => {
          t3 && (e3.deleteTexture(t3.texture), e3.deleteFramebuffer(t3.buffer));
        }, d3 = () => {
          [...l2, ...s3, c4, u5].forEach(f5), l2 = [], s3 = [], c4 = u5 = null;
        }, m4 = (t3, n3) => {
          const a4 = t3.locations;
          return e3.useProgram(t3.program), e3.bindFramebuffer(e3.FRAMEBUFFER, n3.buffer), e3.uniform2f(a4.uTexel, 1 / o2, 1 / i4), a4;
        }, p4 = (t3, n3, a4, r3) => {
          e3.activeTexture(e3.TEXTURE0 + a4), e3.bindTexture(e3.TEXTURE_2D, r3), e3.uniform1i(t3[n3], a4);
        }, g5 = () => e3.drawArrays(e3.TRIANGLES, 0, 3), v6 = (e4) => {
          const t3 = e4[0];
          e4[0] = e4[1], e4[1] = t3;
        };
        return { resize(t3, n3) {
          d3(), o2 = t3, i4 = n3;
          const a4 = [h3(e3.LINEAR), h3(e3.LINEAR), h3(e3.NEAREST), h3(e3.NEAREST), h3(e3.NEAREST), h3(e3.NEAREST)];
          return e3.bindFramebuffer(e3.FRAMEBUFFER, null), a4.some((e4) => !e4) ? (a4.forEach(f5), false) : (l2 = [a4[0], a4[1]], s3 = [a4[2], a4[3]], c4 = a4[4], u5 = a4[5], true);
        }, ready: () => r2.every(n2), step(t3, n3) {
          if (!l2.length || !c4 || !u5) return;
          let r3;
          e3.viewport(0, 0, o2, i4), t3 && (r3 = m4(a3.splat, l2[1]), p4(r3, "uVelocity", 0, l2[0].texture), e3.uniform2f(r3.uFrom, t3.from[0], t3.from[1]), e3.uniform2f(r3.uTo, t3.to[0], t3.to[1]), e3.uniform2f(r3.uForce, t3.force[0], t3.force[1]), e3.uniform1f(r3.uAspect, n3.aspect), e3.uniform1f(r3.uRadius, n3.radius), g5(), v6(l2)), n3.curl > 0 && (r3 = m4(a3.curl, u5), p4(r3, "uVelocity", 0, l2[0].texture), g5(), r3 = m4(a3.vorticity, l2[1]), p4(r3, "uVelocity", 0, l2[0].texture), p4(r3, "uCurl", 1, u5.texture), e3.uniform1f(r3.uStrength, n3.curl), e3.uniform1f(r3.uDt, n3.dt), g5(), v6(l2)), r3 = m4(a3.divergence, c4), p4(r3, "uVelocity", 0, l2[0].texture), g5(), r3 = m4(a3.fade, s3[1]), p4(r3, "uSource", 0, s3[0].texture), e3.uniform1f(r3.uAmount, 0.8), g5(), v6(s3);
          for (let e4 = 0; e4 < 20; e4++) r3 = m4(a3.pressure, s3[1]), p4(r3, "uPressure", 0, s3[0].texture), p4(r3, "uDivergence", 1, c4.texture), g5(), v6(s3);
          r3 = m4(a3.gradient, l2[1]), p4(r3, "uPressure", 0, s3[0].texture), p4(r3, "uVelocity", 1, l2[0].texture), g5(), v6(l2), r3 = m4(a3.advect, l2[1]), p4(r3, "uVelocity", 0, l2[0].texture), e3.uniform1f(r3.uDt, n3.dt), e3.uniform1f(r3.uDissipation, n3.dissipation), g5(), v6(l2), e3.bindFramebuffer(e3.FRAMEBUFFER, null);
        }, get velocity() {
          return l2[0]?.texture ?? null;
        }, get size() {
          return [o2, i4];
        }, release: d3, dispose() {
          d3(), r2.forEach(({ program: t3 }) => e3.deleteProgram(t3));
        } };
      })(D4, In, (e3) => Bn(e3));
    }
    const Wn = () => {
      Hn();
      const e3 = l.fluid;
      if (!(e3 && qn() && ie3 && le3)) return;
      V3 || zn();
      const t2 = e3.resolution, n2 = ie3 / le3;
      if (fe3 = n2 >= 1 ? t2 : Math.max(8, Math.round(t2 * n2)), de3 = n2 >= 1 ? Math.max(8, Math.round(t2 / n2)) : t2, te3 = !!ee3 && ee3.resize(fe3, de3), te3) return void (me3 = 0);
      const a3 = () => {
        Hn();
        for (let e4 = 0; e4 < 2; e4++) {
          const e5 = On(D4.LINEAR);
          D4.texImage2D(D4.TEXTURE_2D, 0, G3 ? D4.RGBA8 : D4.RGBA16F, fe3, de3, 0, D4.RGBA, G3 ? D4.UNSIGNED_BYTE : D4.HALF_FLOAT, null);
          const t3 = D4.createFramebuffer();
          D4.bindFramebuffer(D4.FRAMEBUFFER, t3), D4.framebufferTexture2D(D4.FRAMEBUFFER, D4.COLOR_ATTACHMENT0, D4.TEXTURE_2D, e5, 0), J3.push(e5), Z3.push(t3);
        }
        return D4.checkFramebufferStatus(D4.FRAMEBUFFER) === D4.FRAMEBUFFER_COMPLETE;
      };
      if (!a3()) {
        if (G3) throw new Error("The glyph field could not allocate its fluid buffers.");
        G3 = true, Yn(), zn(), a3();
      }
      for (const e4 of Z3) D4.bindFramebuffer(D4.FRAMEBUFFER, e4), D4.viewport(0, 0, fe3, de3), D4.clearColor(G3 ? 0.5 : 0, G3 ? 0.5 : 0, 0, 1), D4.clear(D4.COLOR_BUFFER_BIT);
      D4.bindFramebuffer(D4.FRAMEBUFFER, null), me3 = 0;
    };
    let Vn = -1, jn = false;
    const $n = (e3) => e3.post.bloom > 0 || e3.post.scanlines > 0 || e3.post.grain > 0 || e3.post.chroma > 0 || e3.post.curvature > 0;
    function Yn() {
      z5 && !S5 && D4.deleteProgram(z5.program), W3 && !S5 && D4.deleteProgram(W3.program), Gn(), z5 = In(p(G3, ft2)), Vn = ht.indexOf(l.mark), jn = $n(l), W3 = In(x(Vn, jn)), (S5 ? v5.canCompileInParallel : X3) || Nn(true);
    }
    const Kn = () => Qt(l, ue3), Qn = () => {
      et2 = true, Ka();
    }, Jn = () => Jt(l, ue3), Zn = () => {
      const e3 = bt(l.charset);
      if (he3 = e3.length, ue3 = _t(l.cellSize, l.cellAspect, se3, he3), ce3 = se3, S5) {
        const e4 = Jn();
        if (j4?.key !== e4) {
          const t3 = j4;
          j4 = v5.atlas(e4, ea, Qn), v5.releaseAtlas(t3, Qn), q5 = j4.texture;
        }
        return void (et2 = true);
      }
      const { image: t2 } = ea();
      D4.bindTexture(D4.TEXTURE_2D, q5), D4.pixelStorei(D4.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false), D4.texImage2D(D4.TEXTURE_2D, 0, D4.RGBA8, D4.RGBA, D4.UNSIGNED_BYTE, t2), "function" == typeof t2.getContext && (t2.width = t2.height = 1), et2 = true;
    };
    function ea() {
      return en(l, ue3, S5);
    }
    const ta = "undefined" == typeof document ? void 0 : document.fonts, na = () => {
      if (!ta?.load) return;
      const e3 = Kn();
      ta.load(e3, bt(l.charset).join("")).then(() => {
        if (!tt2 && !nt2 && Kn() === e3) {
          if (ga++, !S5) return Zn(), void Ka();
          j4 && !j4.final && j4.key === Jn() && v5.paintAtlas(j4, ea);
        }
      }, () => {
      });
    }, aa = (e3) => e3.trim().replace(/^["']|["']$/g, "").toLowerCase(), ra = () => {
      if (Ue2 = [0, 1], ka = false, pe3 && "none" !== l.levels) try {
        const e3 = document.createElement("canvas");
        e3.width = e3.height = 64;
        const t2 = e3.getContext("2d", { willReadFrequently: true });
        pe3 === Re2 && (t2.imageSmoothingQuality = "medium"), t2.drawImage(pe3, 0, 0, 64, 64), Ue2 = Pt(t2.getImageData(0, 0, 64, 64).data);
      } catch {
        Ue2 = [0, 1];
      }
    };
    let oa = null, ia = null, la = false, sa = -1 / 0, ca = new Uint8Array(0), ua = null;
    const ha = () => {
      if (la = false, Aa = false, !pe3 || "all" === l.scope) return;
      const e3 = be3 || 1, t2 = Ee2 || 1, n2 = Math.max(8, Math.round(e3 >= t2 ? 96 : 96 * e3 / t2)), a3 = Math.max(8, Math.round(t2 >= e3 ? 96 : 96 * t2 / e3));
      try {
        if (ua ?? (ua = document.createElement("canvas").getContext("2d", { willReadFrequently: true })), !ua) return;
        const e4 = ua.canvas;
        e4.width !== n2 || e4.height !== a3 ? (e4.width = n2, e4.height = a3) : ua.clearRect(0, 0, n2, a3), ua.drawImage(pe3, 0, 0, n2, a3), fa(ua.getImageData(0, 0, n2, a3).data, n2, a3);
      } catch {
        return;
      }
    }, fa = (e3, t2, n2) => {
      if (la = false, Aa = false, pe3 && "all" !== l.scope && (ia = je(e3, t2, n2, null, ia), "none" !== ia.key)) {
        ca.length !== t2 * n2 * 4 && (ca = new Uint8Array(t2 * n2 * 4));
        for (let e4 = 0; e4 < t2 * n2; e4++) ca[4 * e4 + 3] = Math.round(255 * ia.subject[e4]);
        oa ?? (oa = On(D4.LINEAR)), D4.bindTexture(D4.TEXTURE_2D, oa), D4.pixelStorei(D4.UNPACK_FLIP_Y_WEBGL, false), D4.pixelStorei(D4.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false), D4.texImage2D(D4.TEXTURE_2D, 0, D4.RGBA8, t2, n2, 0, D4.RGBA, D4.UNSIGNED_BYTE, ca), la = true;
      }
    };
    let da, ma = null, pa = "", ga = 0, va = "", xa = null, ya = null, Ma = -1, wa = false, ba = null, Ea = { levels: false, scope: false }, Ta = 0, Ra = -1 / 0, ka = false, Aa = false;
    let Fa = null, Sa = 0, _a = 0;
    const La = () => {
      if (!pe3) return;
      const e3 = performance.now(), t2 = pe3 instanceof HTMLVideoElement || dt2;
      t2 && void 0 === da && (da = (function(e4) {
        if (!e4.getExtension("EXT_color_buffer_float") || !e4.getExtension("EXT_float_blend")) return null;
        const t3 = (t4, n4 = "#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}") => {
          const a5 = (t5, n5) => {
            const a6 = e4.createShader(t5);
            return e4.shaderSource(a6, n5), e4.compileShader(a6), a6;
          }, r4 = e4.createProgram(), o4 = a5(e4.VERTEX_SHADER, n4), i5 = a5(e4.FRAGMENT_SHADER, t4);
          if (e4.attachShader(r4, o4), e4.attachShader(r4, i5), e4.linkProgram(r4), e4.deleteShader(o4), e4.deleteShader(i5), !e4.getProgramParameter(r4, e4.LINK_STATUS)) return e4.deleteProgram(r4), null;
          const l3 = /* @__PURE__ */ new Map();
          return { program: r4, at: (t5) => (l3.has(t5) || l3.set(t5, e4.getUniformLocation(r4, t5)), l3.get(t5)) };
        };
        let n3 = P.get(e4);
        n3 || P.set(e4, n3 = /* @__PURE__ */ new Map());
        const a4 = n3, r3 = (e5, t4) => {
          const n4 = a4.get(e5);
          if (n4) return n4;
          const r4 = t4();
          if (!r4) throw new Error("The glyph field could not build its GPU measure.");
          return a4.set(e5, r4), r4;
        }, o3 = [], i4 = (t4, n4, a5, r4) => {
          const i5 = e4.createTexture(), l3 = e4.createFramebuffer();
          e4.bindTexture(e4.TEXTURE_2D, i5);
          for (const [t5, n5] of [[e4.TEXTURE_MIN_FILTER, r4], [e4.TEXTURE_MAG_FILTER, r4], [e4.TEXTURE_WRAP_S, e4.CLAMP_TO_EDGE], [e4.TEXTURE_WRAP_T, e4.CLAMP_TO_EDGE]]) e4.texParameteri(e4.TEXTURE_2D, t5, n5);
          const s4 = { texture: i5, buffer: l3, width: 0, height: 0, format: t4, type: n4, base: a5 };
          return o3.push(s4), s4;
        }, l2 = (t4, n4, a5) => {
          const r4 = t4;
          t4.width === n4 && t4.height === a5 || (t4.width = n4, t4.height = a5, e4.bindTexture(e4.TEXTURE_2D, t4.texture), e4.texImage2D(e4.TEXTURE_2D, 0, r4.format, n4, a5, 0, r4.base, r4.type, null), e4.bindFramebuffer(e4.FRAMEBUFFER, t4.buffer), e4.framebufferTexture2D(e4.FRAMEBUFFER, e4.COLOR_ATTACHMENT0, e4.TEXTURE_2D, t4.texture, 0));
        };
        let s3 = null, c4 = null, u5 = null, h3 = null, f5 = null, d3 = null;
        const m4 = e4.createVertexArray(), p4 = (t4, n4) => {
          e4.bindFramebuffer(e4.FRAMEBUFFER, n4.buffer), e4.viewport(0, 0, n4.width, n4.height), e4.useProgram(t4.program);
        }, g5 = (t4, n4, a5) => {
          e4.activeTexture(e4.TEXTURE11), e4.bindTexture(e4.TEXTURE_2D, t4), e4.uniform1i(n4.at(a5), 11);
        };
        return { get levels() {
          return c4?.texture ?? null;
        }, get scope() {
          return d3?.texture ?? null;
        }, measureLevels(n4, a5, o4) {
          const u6 = F(a5, o4, 128), h4 = r3("histogram", () => t3("#version 300 es\nprecision highp float;\nout vec4 o;\nvoid main(){ o=vec4(1.); }", "#version 300 es\nprecision highp float;\nprecision highp int;\nuniform sampler2D uSource;\nuniform int uLevel, uWidth;\nvoid main(){\n  vec4 c=texelFetch(uSource,ivec2(gl_VertexID%uWidth,gl_VertexID/uWidth),uLevel);\n  float bin=floor(dot(c.rgb,vec3(.2126,.7152,.0722))*255.+.5);\n  gl_Position=c.a*255.<8.?vec4(2.,2.,0.,1.):vec4((bin+.5)/128.-1.,0.,0.,1.);\n  gl_PointSize=1.;\n}")), f6 = r3("levels", () => t3("#version 300 es\nprecision highp float;\nuniform sampler2D uHistogram;\nout vec4 o;\nvoid main(){\n  float count=0.;\n  for(int v=0;v<256;v++)count+=texelFetch(uHistogram,ivec2(v,0),0).r;\n  if(count<.5){o=vec4(0.,1.,0.,1.);return;}\n  float low=1.,high=1.,seen=0.;bool lowFound=false;\n  for(int v=0;v<256;v++){\n    seen+=texelFetch(uHistogram,ivec2(v,0),0).r;\n    if(!lowFound&&seen>=count*.02){low=float(v)/255.;lowFound=true;}\n    if(seen>=count*.98){high=float(v)/255.;break;}\n  }\n  o=high-low<.08?vec4(0.,1.,0.,1.):vec4(low,high,0.,1.);\n}"));
          s3 ?? (s3 = i4(e4.R32F, e4.FLOAT, e4.RED, e4.NEAREST)), c4 ?? (c4 = i4(e4.RGBA32F, e4.FLOAT, e4.RGBA, e4.NEAREST)), l2(s3, 256, 1), l2(c4, 1, 1), p4(h4, s3), e4.clearColor(0, 0, 0, 0), e4.clear(e4.COLOR_BUFFER_BIT), g5(n4, h4, "uSource"), e4.uniform1i(h4.at("uLevel"), u6.level), e4.uniform1i(h4.at("uWidth"), u6.width), e4.enable(e4.BLEND), e4.blendFunc(e4.ONE, e4.ONE), e4.bindVertexArray(m4), e4.drawArrays(e4.POINTS, 0, u6.width * u6.height), e4.disable(e4.BLEND), p4(f6, c4), g5(s3.texture, f6, "uHistogram"), e4.drawArrays(e4.TRIANGLES, 0, 3);
        }, measureScope(n4, a5, o4) {
          const s4 = F(a5, o4, 128), c5 = Math.min(128, s4.width), v6 = Math.min(128, s4.height), x5 = r3("stats", () => t3(_)), y7 = r3("subject", () => t3(L)), M4 = r3("blur", () => t3("#version 300 es\nprecision highp float;\nprecision highp int;\nuniform sampler2D uImage;\nuniform ivec2 uStep;\nuniform int uRadius;\nout vec4 o;\nvoid main(){\n  ivec2 at=ivec2(gl_FragCoord.xy),last=textureSize(uImage,0)-1;\n  float sum=0.,total=0.;\n  for(int k=-16;k<=16;k++){\n    if(k<-2*uRadius||k>2*uRadius)continue;\n    float w=float(2*uRadius+1-abs(k));\n    sum+=texelFetch(uImage,clamp(at+uStep*k,ivec2(0),last),0).a*w;total+=w;\n  }\n  o=vec4(texelFetch(uImage,at,0).r,0.,0.,sum/total);\n}"));
          u5 ?? (u5 = i4(e4.RGBA32F, e4.FLOAT, e4.RGBA, e4.NEAREST)), h3 ?? (h3 = i4(e4.RGBA8, e4.UNSIGNED_BYTE, e4.RGBA, e4.NEAREST)), f5 ?? (f5 = i4(e4.RGBA8, e4.UNSIGNED_BYTE, e4.RGBA, e4.NEAREST)), d3 ?? (d3 = i4(e4.RGBA8, e4.UNSIGNED_BYTE, e4.RGBA, e4.LINEAR)), l2(u5, 1, 1), l2(h3, c5, v6), l2(f5, c5, v6), l2(d3, c5, v6), e4.bindVertexArray(m4), p4(x5, u5), g5(n4, x5, "uSource"), e4.uniform1i(x5.at("uLevel"), s4.level), e4.uniform2i(x5.at("uSize"), c5, v6), e4.drawArrays(e4.TRIANGLES, 0, 3), p4(y7, h3), g5(n4, y7, "uSource"), e4.uniform1i(y7.at("uLevel"), s4.level), e4.activeTexture(e4.TEXTURE12), e4.bindTexture(e4.TEXTURE_2D, u5.texture), e4.uniform1i(y7.at("uStats"), 12), e4.drawArrays(e4.TRIANGLES, 0, 3);
          const w4 = Math.min(8, Math.max(1, Math.round(0.02 * Math.min(c5, v6))));
          p4(M4, f5), g5(h3.texture, M4, "uImage"), e4.uniform2i(M4.at("uStep"), 1, 0), e4.uniform1i(M4.at("uRadius"), w4), e4.drawArrays(e4.TRIANGLES, 0, 3), p4(M4, d3), g5(f5.texture, M4, "uImage"), e4.uniform2i(M4.at("uStep"), 0, 1), e4.drawArrays(e4.TRIANGLES, 0, 3);
        }, dispose() {
          for (const t4 of o3) e4.deleteTexture(t4.texture), e4.deleteFramebuffer(t4.buffer);
          m4 && e4.deleteVertexArray(m4), o3.length = 0, s3 = c4 = u5 = h3 = f5 = d3 = null;
        } };
      })(D4));
      const n2 = t2 && !!da;
      t2 && !n2 && (() => {
        const e4 = ba?.poll();
        e4 && (Ea.levels && "none" !== l.levels && (Ue2 = Pt(e4.data)), Ea.scope && fa(e4.data, e4.width, e4.height), (Ea.levels || Ea.scope) && (et2 = true));
      })(), Ta++;
      const a3 = Ta - Ra >= 8, r2 = t2 && Ie2 !== -1 / 0 ? e3 - Ie2 > 1500 && a3 && "none" !== l.levels ? "later" : null : "now", o2 = t2 && sa !== -1 / 0 ? e3 - sa > 160 && a3 && "all" !== l.scope && "none" !== l.hover ? "later" : null : "now";
      n2 || "now" !== r2 || (ra(), Ie2 = e3), n2 || "now" !== o2 || (ha(), sa = e3), D4.bindTexture(D4.TEXTURE_2D, H4), D4.pixelStorei(D4.UNPACK_FLIP_Y_WEBGL, false), D4.pixelStorei(D4.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      try {
        const a4 = pe3, i4 = a4.videoWidth || a4.naturalWidth || a4.width, s3 = a4.videoHeight || a4.naturalHeight || a4.height;
        if (Fa === H4 && Sa === i4 && _a === s3 && i4 && s3 ? D4.texSubImage2D(D4.TEXTURE_2D, 0, 0, 0, D4.RGBA, D4.UNSIGNED_BYTE, pe3) : (D4.texImage2D(D4.TEXTURE_2D, 0, D4.RGBA8, D4.RGBA, D4.UNSIGNED_BYTE, pe3), Fa = H4, Sa = i4, _a = s3), t2 ? wa = true : (D4.generateMipmap(D4.TEXTURE_2D), wa = false), Ae2 = i4 * s3 * 4 * 4 / 3, n2) {
          const t3 = !!r2 && "none" !== l.levels, n3 = !!o2 && "all" !== l.scope && "none" !== l.hover;
          return (t3 || n3) && (wa && (D4.generateMipmap(D4.TEXTURE_2D), wa = false), t3 && (da.measureLevels(H4, i4, s3), ka = true), n3 && (da.measureScope(H4, i4, s3), Aa = true, la = true), Ra = Ta, et2 = true), r2 && (Ie2 = e3), void (o2 && (sa = e3));
        }
        const c4 = "later" === r2, u5 = "later" === o2;
        !c4 && !u5 || ba?.pending || (ba ?? (ba = /* @__PURE__ */ (function(e4) {
          let t3 = null, n3 = null, a5 = null, r3 = 0, o3 = 0, i5 = 0, l2 = false, s4 = null, c5 = -1;
          return { get pending() {
            return !!a5;
          }, request(u6, h3, f5, d3) {
            if (a5 || l2 || !h3 || !f5) return false;
            const m4 = F(h3, f5, d3);
            try {
              t3 ?? (t3 = e4.createFramebuffer()), n3 ?? (n3 = e4.createBuffer());
              const h4 = e4.getParameter(e4.FRAMEBUFFER_BINDING);
              if (e4.bindFramebuffer(e4.FRAMEBUFFER, t3), e4.framebufferTexture2D(e4.FRAMEBUFFER, e4.COLOR_ATTACHMENT0, e4.TEXTURE_2D, u6, m4.level), s4 !== u6 || c5 !== m4.level) {
                if (e4.checkFramebufferStatus(e4.FRAMEBUFFER) !== e4.FRAMEBUFFER_COMPLETE) return e4.bindFramebuffer(e4.FRAMEBUFFER, h4), l2 = true, false;
                s4 = u6, c5 = m4.level;
              }
              const f6 = m4.width * m4.height * 4;
              return e4.bindBuffer(e4.PIXEL_PACK_BUFFER, n3), f6 !== r3 && (e4.bufferData(e4.PIXEL_PACK_BUFFER, f6, e4.STREAM_READ), r3 = f6), e4.pixelStorei(e4.PACK_ALIGNMENT, 4), e4.readPixels(0, 0, m4.width, m4.height, e4.RGBA, e4.UNSIGNED_BYTE, 0), e4.bindBuffer(e4.PIXEL_PACK_BUFFER, null), e4.framebufferTexture2D(e4.FRAMEBUFFER, e4.COLOR_ATTACHMENT0, e4.TEXTURE_2D, null, 0), e4.bindFramebuffer(e4.FRAMEBUFFER, h4), a5 = e4.fenceSync(e4.SYNC_GPU_COMMANDS_COMPLETE, 0), e4.flush(), o3 = m4.width, i5 = m4.height, !!a5;
            } catch {
              return l2 = true, false;
            }
          }, poll() {
            if (!a5) return null;
            const t4 = e4.clientWaitSync(a5, 0, 0);
            if (t4 !== e4.ALREADY_SIGNALED && t4 !== e4.CONDITION_SATISFIED) return t4 === e4.WAIT_FAILED && (e4.deleteSync(a5), a5 = null, l2 = true), null;
            e4.deleteSync(a5), a5 = null;
            const r4 = new Uint8Array(o3 * i5 * 4);
            return e4.bindBuffer(e4.PIXEL_PACK_BUFFER, n3), e4.getBufferSubData(e4.PIXEL_PACK_BUFFER, 0, r4), e4.bindBuffer(e4.PIXEL_PACK_BUFFER, null), { data: r4, width: o3, height: i5 };
          }, dispose() {
            a5 && e4.deleteSync(a5), t3 && e4.deleteFramebuffer(t3), n3 && e4.deleteBuffer(n3), a5 = t3 = n3 = null;
          } };
        })(D4)), wa && (D4.generateMipmap(D4.TEXTURE_2D), wa = false), ba.request(H4, i4, s3, 128) ? (Ea = { levels: c4, scope: u5 }, Ra = Ta, c4 && (Ie2 = e3), u5 && (sa = e3)) : (c4 && (ra(), Ie2 = e3), u5 && (ha(), sa = e3)));
      } catch (e4) {
        Dn(e4);
      }
    }, Pa = () => {
      ba = null, ma = null, pa = "", G3 = !D4.getExtension("EXT_color_buffer_float") && !D4.getExtension("EXT_color_buffer_half_float"), Yn(), ne3 = S5 ? v5.vertexArray() : D4.createVertexArray(), S5 || (q5 = On(D4.NEAREST)), H4 = On(D4.LINEAR_MIPMAP_LINEAR), D4.bindTexture(D4.TEXTURE_2D, H4), D4.texImage2D(D4.TEXTURE_2D, 0, D4.RGBA8, 1, 1, 0, D4.RGBA, D4.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255])), D4.generateMipmap(D4.TEXTURE_2D), ie3 = le3 = 0, ce3 = 0, Ca(), na(), pe3 && La();
    };
    function Ca() {
      const t2 = e2.clientWidth || e2.clientHeight ? { width: e2.clientWidth, height: e2.clientHeight } : e2.getBoundingClientRect();
      Oe2 = !t2.width || !t2.height;
      const n2 = Zt(l, t2.width, t2.height, O3().scale), a3 = Math.max(1, Math.round(t2.width * n2)), r2 = Math.max(1, Math.round(t2.height * n2));
      if (a3 === ie3 && r2 === le3 && n2 === se3) return false;
      const o2 = !ie3 || Math.abs(a3 / r2 - ie3 / le3) > 0.01;
      return se3 = n2, ie3 = a3, le3 = r2, e2.width = ie3, e2.height = le3, ce3 !== se3 && Zn(), (o2 || qn() && !J3.length && !te3) && Wn(), et2 = true, true;
    }
    let Da = null;
    const Ua = new Float32Array(18);
    let Ia = [0, 0, 0], Ba = [1, 1, 1], Na = [0, 0, 0, 0], Oa = St(1, 1, 1, 1, "cover"), Ga = null, Xa = 0, qa = 0, Ha = 0, za = 0;
    const Wa = () => {
      Da !== l && (Da = l, Ia = Lt(l.ink), Ba = Lt("auto" === l.highlight ? "#ffffff" : l.highlight), Na = "transparent" === l.background ? [0, 0, 0, 0] : [...Lt(l.background), 1], Ua.fill(0), l.ramp.forEach((e4, t3) => Ua.set(Lt(e4), 3 * t3))), Ga === l && Xa === ie3 && qa === le3 && Ha === be3 && za === Ee2 || (Ga = l, Xa = ie3, qa = le3, Ha = be3, za = Ee2, Oa = St(ie3, le3, be3 || 1, Ee2 || 1, l.fit, l.focus)), S5 ? v5.begin(ie3, le3) : N4.begin();
      const e3 = l.fluid, t2 = pe3 && ke2 ? ue3.height / le3 * ke2 * Oa.scale[1] : 1, n2 = "point" === l.sample ? 0 : Math.max(0, Math.log2(Math.max(1, t2)) - 0.5);
      wa && pe3 && (n2 > 0 || l.backdrop > 0) && (D4.activeTexture(D4.TEXTURE0), D4.bindTexture(D4.TEXTURE_2D, H4), D4.generateMipmap(D4.TEXTURE_2D), wa = false);
      const a3 = (() => {
        const [e4, t3] = Xn(), n3 = Math.ceil(ie3 / e4 - 1e-4), a4 = Math.ceil(le3 / t3 - 1e-4), r3 = l.post.bloom > 0;
        if (Q3 && Q3.columns === n3 && Q3.rows === a4 && !!Q3.glow === r3) return Q3;
        Gn();
        const o3 = () => {
          const e5 = On(D4.NEAREST);
          return D4.texStorage2D(D4.TEXTURE_2D, 1, G3 ? D4.RGBA8 : D4.RGBA16F, n3, a4), e5;
        }, i4 = o3(), s4 = o3(), c5 = D4.createFramebuffer();
        D4.bindFramebuffer(D4.FRAMEBUFFER, c5), D4.framebufferTexture2D(D4.FRAMEBUFFER, D4.COLOR_ATTACHMENT0, D4.TEXTURE_2D, i4, 0), D4.framebufferTexture2D(D4.FRAMEBUFFER, D4.COLOR_ATTACHMENT1, D4.TEXTURE_2D, s4, 0);
        let u6 = null;
        return r3 && (u6 = On(D4.LINEAR_MIPMAP_LINEAR), D4.texStorage2D(D4.TEXTURE_2D, Math.floor(Math.log2(Math.max(n3, a4))) + 1, D4.RGBA8, n3, a4), D4.bindFramebuffer(D4.FRAMEBUFFER, c5), D4.framebufferTexture2D(D4.FRAMEBUFFER, D4.COLOR_ATTACHMENT2, D4.TEXTURE_2D, u6, 0)), D4.drawBuffers(u6 ? [D4.COLOR_ATTACHMENT0, D4.COLOR_ATTACHMENT1, D4.COLOR_ATTACHMENT2] : [D4.COLOR_ATTACHMENT0, D4.COLOR_ATTACHMENT1]), Q3 = { ink: i4, under: s4, glow: u6, buffer: c5, columns: n3, rows: a4 };
      })(), r2 = z5.locations, o2 = W3.locations, s3 = Ct(l), c4 = !_n();
      D4.bindFramebuffer(D4.FRAMEBUFFER, a3.buffer), D4.viewport(0, 0, a3.columns, a3.rows), D4.useProgram(z5.program), D4.activeTexture(D4.TEXTURE0), D4.bindTexture(D4.TEXTURE_2D, H4), zt(D4, r2.uSource, 0), D4.activeTexture(D4.TEXTURE2), D4.bindTexture(D4.TEXTURE_2D, (te3 ? ee3?.velocity : J3[me3]) ?? H4), zt(D4, r2.uFluid, 2), D4.activeTexture(D4.TEXTURE3), D4.bindTexture(D4.TEXTURE_2D, fn2 ?? H4), zt(D4, r2.uTrailMap, 3), D4.activeTexture(D4.TEXTURE6), D4.bindTexture(D4.TEXTURE_2D, (Aa ? da?.scope : oa) ?? H4), zt(D4, r2.uScope, 6);
      const u5 = ka && pe3 && "auto" === l.levels ? da?.levels ?? null : null;
      D4.activeTexture(D4.TEXTURE11), D4.bindTexture(D4.TEXTURE_2D, u5 ?? H4), zt(D4, r2.uLevelMap, 11), Ht(D4, r2.uLevelsFromMap, u5 ? 1 : 0), D4.activeTexture(D4.TEXTURE7), D4.bindTexture(D4.TEXTURE_2D, gn2 ?? H4), zt(D4, r2.uTapMap, 7), Ht(D4, r2.uTapOn, xn && pe3 && ge3 ? 1 : 0), Ht(D4, r2.uScopeMode, la && "all" !== l.scope ? "subject" === l.scope ? 1 : 2 : 0), Ht(D4, r2.uFluidMode, te3 ? 1 : 0), zt(D4, r2.uHoverMode, "fluid" === s3 ? 1 : "lantern" === s3 ? 2 : "trail" === s3 && dn2 ? 3 : "loupe" === s3 ? 4 : "reveal" === s3 ? 5 : 0), Ht(D4, r2.uTrailAmount, l.trail.strength), ((e4, t3, n3, a4, r3) => {
        t3 && Gt(t3, qt(n3, a4, r3)) && e4.uniform3f(t3, n3, a4, r3);
      })(D4, r2.uLight, cn2.at?.[0] ?? -1, cn2.at?.[1] ?? -1, sn2(s3) ? cn2.strength : 0), jt(D4, r2.uTrail, un2), Ht(D4, r2.uLightRadius, l.lantern.radius), Ht(D4, r2.uLightGain, l.lantern.strength), Ht(D4, r2.uClock, performance.now() / 1e3), Ht(D4, r2.uFlicker, c4 ? 1 : 0), Wt(D4, r2.uFluidTexel, 1 / Math.max(1, fe3), 1 / Math.max(1, de3)), Wt(D4, r2.uResolution, ie3, le3);
      const [f5, m4] = Xn();
      var p4;
      Wt(D4, r2.uCell, f5, m4), Ht(D4, r2.uCount, he3), Ht(D4, r2.uBlend, "on" === l.blend || he3 <= 9 && ("coarse" === l.blend || "auto" === l.blend && ge3) ? 1 : 0), Vt(D4, r2.uSourceMap, Oa.scale[0], Oa.scale[1], Oa.offset[0], Oa.offset[1]), zt(D4, r2.uScene, pe3 ? 0 : (p4 = l.scene, d[p4] ?? 3)), zt(D4, r2.uMark, ht.indexOf(l.mark)), Ht(D4, r2.uOrder, "text" === l.glyphOrder ? 1 : "scatter" === l.glyphOrder && "glyph" === l.mark ? 2 : 0);
      const g5 = "shape" === l.sample && !!pe3 && "glyph" === l.mark && "text" !== l.glyphOrder && "scatter" !== l.glyphOrder && ue3.height >= 8;
      if (g5) {
        xa === l && ya === ue3 && Ma === ga || (xa = l, ya = ue3, Ma = ga, va = `${Jn()}|${ga}`);
        if (pa !== va || !ma) {
          pa = va;
          const e4 = tn(l);
          D4.activeTexture(D4.TEXTURE9), ma ?? (ma = On(D4.NEAREST)), D4.bindTexture(D4.TEXTURE_2D, ma), D4.pixelStorei(D4.UNPACK_ALIGNMENT, 1), D4.texImage2D(D4.TEXTURE_2D, 0, D4.R8, 16, Math.max(1, e4.length / 16), 0, D4.RED, D4.UNSIGNED_BYTE, e4), D4.pixelStorei(D4.UNPACK_ALIGNMENT, 4);
        }
      }
      D4.activeTexture(D4.TEXTURE9), D4.bindTexture(D4.TEXTURE_2D, g5 && ma || H4), zt(D4, r2.uShapes, 9), Ht(D4, r2.uShapeOn, g5 ? 1 : 0), Ht(D4, r2.uShapeLod, Math.max(0, Math.log2(Math.max(1, t2 / 5)) - 0.5)), Ht(D4, r2.uShapeTone, 20), Ht(D4, r2.uShapeWindow, 3), Ht(D4, r2.uShapeGate, 0.15);
      const x5 = "text" === l.glyphOrder && "row" === l.textRepeat ? (function(e4) {
        const t3 = bt(e4), n3 = [];
        for (let e5 = 0; e5 < t3.length && n3.length < 16; ) {
          if (!t3[e5].trim()) {
            e5++;
            continue;
          }
          const a4 = e5;
          for (; e5 < t3.length && t3[e5].trim(); ) e5++;
          n3.push(a4, e5 - a4);
        }
        return n3;
      })(l.charset) : [];
      qe2.fill(0), qe2.set(x5), ((e4, t3, n3) => {
        t3 && Gt(t3, n3) && e4.uniform2fv(t3, n3);
      })(D4, r2.uWords, qe2), Ht(D4, r2.uWordCount, x5.length / 2), Ht(D4, r2.uScale, l.scale);
      const M4 = l.clear;
      Vt(D4, r2.uClear, M4 ? M4.x : 0, M4 ? M4.y : 0, M4 ? M4.width : 0, M4 ? M4.height : 0), Ht(D4, r2.uClearFeather, M4 ? M4.feather : 0.1), Ht(D4, r2.uClearShape, M4 && "rect" === M4.shape ? 1 : 0), Ht(D4, r2.uClearPointer, M4 ? M4.pointer ?? 0 : 0), D4.activeTexture(D4.TEXTURE8), D4.bindTexture(D4.TEXTURE_2D, kt2 ?? H4), zt(D4, r2.uClearMap, 8);
      const w4 = Nt2 && !!i3 && !!kt2;
      Ht(D4, r2.uClearMapOn, w4 ? Math.min(1, Math.max(0, i3.strength ?? 0.85)) : 0), Ht(D4, r2.uClearBend, w4 ? 0.035 * Math.min(1, Math.max(0, i3.bend ?? 0.5)) : 0), Wt(D4, r2.uClearTexel, 1 / Math.max(1, Ut2), 1 / Math.max(1, Bt2));
      const b5 = performance.now();
      Et2.fill(0);
      for (let e4 = 0; e4 < wt.length; e4++) {
        const t3 = wt[e4], n3 = 4 * e4;
        Et2[n3] = t3.x, Et2[n3 + 1] = t3.y, Et2[n3 + 2] = (b5 - t3.born) / 1e3, Et2[n3 + 3] = t3.strength;
      }
      var E3;
      $t(D4, r2.uPulse, Et2), jt(D4, r2.uInk, Ia), jt(D4, r2.uRamp, Ua), Ht(D4, r2.uRampCount, "source" === l.color ? 0 : l.ramp.length), jt(D4, r2.uHighlight, Ba), Ht(D4, r2.uHighlightAuto, "auto" === l.highlight ? 1 : 0), $t(D4, r2.uBackground, Na), Ht(D4, r2.uBrightness, l.brightness), Ht(D4, r2.uContrast, l.contrast), Ht(D4, r2.uGamma, l.gamma), Ht(D4, r2.uInvert, l.invert ? 1 : 0), Ht(D4, r2.uVignette, l.vignette), Ht(D4, r2.uSourceColor, "source" === l.color ? 1 : 0), Ht(D4, r2.uRefraction, e3 ? e3.refraction * (c4 ? 1 : 0.25) : 0), Ht(D4, r2.uGlow, e3 ? e3.glow : 0), Ht(D4, r2.uTime, Ke2), Ht(D4, r2.uDrift, c4 ? l.drift : 0), Ht(D4, r2.uFluidOn, e3 && "fluid" === s3 && (J3.length || te3) ? 1 : 0), Ht(D4, r2.uLod, n2), Ht(D4, r2.uSaturation, l.saturation), Ht(D4, r2.uShade, l.shade), Ht(D4, r2.uBackdrop, pe3 ? l.backdrop : 0), Wt(D4, r2.uLevels, pe3 && "auto" === l.levels ? Ue2[0] : 0, pe3 && "auto" === l.levels ? Ue2[1] : 1), ft2.length && (E3 = z5.locations, $t(D4, E3.uFx, (function(e4, t3 = new Float32Array(32)) {
        return t3.fill(0), e4.slice(0, 4).forEach((e5, n3) => {
          h(e5).forEach((a4, r3) => {
            t3[8 * n3 + r3] = e5.params[a4];
          });
        }), t3;
      })(ft2, pt2.data)), Vt(D4, E3.uFxPointer, pt2.at[0], pt2.at[1], pt2.presence, _n() ? 0 : 1), Ht(D4, E3.uFxTime, Ke2)), D4.bindVertexArray(ne3), D4.drawArrays(D4.TRIANGLES, 0, 3), a3.glow && (D4.activeTexture(D4.TEXTURE10), D4.bindTexture(D4.TEXTURE_2D, a3.glow), D4.generateMipmap(D4.TEXTURE_2D)), D4.bindFramebuffer(D4.FRAMEBUFFER, null), D4.viewport(0, 0, ie3, le3), D4.useProgram(W3.program), D4.activeTexture(D4.TEXTURE1), D4.bindTexture(D4.TEXTURE_2D, q5), zt(D4, o2.uAtlas, 1), D4.activeTexture(D4.TEXTURE4), D4.bindTexture(D4.TEXTURE_2D, a3.ink), zt(D4, o2.uCells, 4), D4.activeTexture(D4.TEXTURE5), D4.bindTexture(D4.TEXTURE_2D, a3.under), zt(D4, o2.uUnder, 5), Wt(D4, o2.uResolution, ie3, le3), Wt(D4, o2.uCell, ue3.width, ue3.height), Wt(D4, o2.uPitch, f5, m4), Ht(D4, o2.uColumns, ue3.columns), Ht(D4, o2.uDotScale, l.dotScale), Wt(D4, o2.uDir, Math.cos(l.markAngle * Math.PI / 180), Math.sin(l.markAngle * Math.PI / 180)), zt(D4, o2.uMark, ht.indexOf(l.mark)), Vt(D4, o2.uLine, l.linePitch, l.lineWeight, l.sparkle, 0), Vt(D4, o2.uInlay, l.accents, l.shuffle, Math.floor(7 * Ke2), Tt(l.charset).length), Ht(D4, o2.uSourceColor, "source" === l.color ? 1 : 0), jt(D4, o2.uRamp, Ua), Ht(D4, o2.uRampCount, "source" === l.color ? 0 : l.ramp.length), Vt(D4, o2.uFade, Ia[0], Ia[1], Ia[2], "inlay" === l.mark || "tone" !== l.glyphOrder && "glyph" === l.mark ? 1 : 0);
      const T5 = l.post;
      D4.activeTexture(D4.TEXTURE10), D4.bindTexture(D4.TEXTURE_2D, a3.glow ?? H4), zt(D4, o2.uGlow, 10), Vt(D4, o2.uPost, a3.glow ? T5.bloom : 0, T5.bloomRadius, T5.scanlines, T5.grain), Vt(D4, o2.uPost2, T5.chroma, T5.curvature, Ke2, 2), D4.drawArrays(D4.TRIANGLES, 0, 3), S5 && v5.present(y6, ie3, le3);
    };
    let Va = "undefined" != typeof document && document.hidden;
    const ja = () => !tt2 && !nt2 && !at2 && !Oe2 && (ut2 || Cn) && !Va;
    function $a(e3) {
      mt2.forEach((e4) => e4()), ft2 = e3.slice(0, 4);
      const t2 = () => {
        et2 = true, Ka();
      };
      mt2 = ft2.map((e4) => e4.subscribe(t2)), ft2.length || (pt2.target = null, pt2.presence = 0);
    }
    $a(ft2);
    const Ya = (e3) => {
      if (He2 = false, !ja()) return;
      const t2 = performance.now(), n2 = (e3 - Ve2) / 1e3, a3 = Math.min(1 / 30, Math.max(1 / 480, n2));
      Ve2 = e3, xt2 = 0.9 * xt2 + 0.1 * Math.min(n2, 0.25), yt2 = xt2 > 1 / 24 ? yt2 + 1 : 0;
      try {
        O3().overloaded && Mt2 < 2 && yt2 > 10 && (Mt2 = 2), yt2 > 45 && Mt2 < 2 && O3().atMinimum && (yt2 = 0, Mt2++, 1 === Mt2 && se3 > 1 ? (l = { ...l, maxPixelRatio: 1 }, Ca()) : Mt2 = 2);
        const n3 = Nn(), r2 = !ct2 && (!(Mt2 >= 2) || pe3 instanceof HTMLVideoElement) && (!(!(pe3 instanceof HTMLVideoElement) || pe3.paused || pe3.ended) || !_n() && (!pe3 && "none" !== l.scene || l.drift > 0 || l.post.grain > 0 || ft2.some((e4) => e4.animate)));
        r2 && (Ke2 += a3 * l.speed), !dt2 || !pe3 || pe3 instanceof HTMLVideoElement || ct2 || (La(), et2 = true), pe3 instanceof HTMLVideoElement && pe3.readyState >= 2 && Pe2 && (Pe2 = !("requestVideoFrameCallback" in pe3), La(), _e2++, et2 = true);
        const o2 = Ct(l);
        let s3 = "fluid" === o2 && (null !== vt2 || e3 < An2);
        if (s3 ? ((e4, t3) => {
          const n4 = l.fluid;
          if (!n4 || !Z3.length && !te3) return;
          if (te3 ? !ee3?.ready() : !V3 || !Bn(V3)) return;
          const a4 = ie3 / le3, r3 = vt2;
          if (vt2 = null, te3 && ee3) {
            const o4 = 5200 * n4.force * (_n() ? 0.35 : 1);
            return r3 && (An2 = t3 + 1e3 * Math.min(9, 6 / Math.max(0.3, n4.dissipation))), void ee3.step(r3 ? { from: r3.from, to: r3.to, force: [(r3.to[0] - r3.from[0]) * o4, (r3.to[1] - r3.from[1]) * o4] } : null, { dt: Math.min(e4, 1 / 60), radius: 1.1 * n4.radius, curl: n4.curl, dissipation: n4.dissipation, aspect: a4 });
          }
          let o3 = 0, i4 = 0;
          if (r3) {
            const e5 = (_n() ? 1 : 3) * n4.force;
            o3 = (r3.to[0] - r3.from[0]) * a4 * e5 * 4, i4 = (r3.to[1] - r3.from[1]) * e5 * 4, An2 = t3 + 7 / Math.min(n4.dissipation, 1.1 * n4.dissipation) * 1e3;
          }
          const s4 = V3.locations;
          D4.bindFramebuffer(D4.FRAMEBUFFER, Z3[1 - me3]), D4.viewport(0, 0, fe3, de3), D4.useProgram(V3.program), D4.activeTexture(D4.TEXTURE0), D4.bindTexture(D4.TEXTURE_2D, J3[me3]), zt(D4, s4.uPrevious, 0), Wt(D4, s4.uSize, fe3, de3), Ht(D4, s4.uAspect, a4), Ht(D4, s4.uDt, e4), Ht(D4, s4.uDecay, n4.dissipation), Ht(D4, s4.uEnergyDecay, 1.1 * n4.dissipation), Ht(D4, s4.uRadius, n4.radius), Ht(D4, s4.uSplat, r3 ? 1 : 0), Wt(D4, s4.uFrom, r3?.from[0] ?? 0, r3?.from[1] ?? 0), Wt(D4, s4.uTo, r3?.to[0] ?? 0, r3?.to[1] ?? 0), Wt(D4, s4.uForce, o3, i4), D4.drawArrays(D4.TRIANGLES, 0, 3), me3 = 1 - me3;
        })(a3, e3) : vt2 = null, sn2(o2) && (s3 = ((e4, t3) => {
          const n4 = l.lantern, a4 = cn2.target;
          if (a4) {
            const r4 = cn2.at;
            if (r4) if (_n()) r4[0] = a4[0], r4[1] = a4[1];
            else {
              const t4 = 1 - Math.exp(-n4.follow * e4);
              r4[0] += (a4[0] - r4[0]) * t4, r4[1] += (a4[1] - r4[1]) * t4;
            }
            else cn2.at = [a4[0], a4[1]];
            const o3 = cn2.at, i4 = cn2.trail[cn2.trail.length - 1];
            n4.trail > 0 && (!i4 || t3 - i4.born > 28 && Math.hypot(o3[0] - i4.x, o3[1] - i4.y) > 4e-3) && (cn2.trail.push({ x: o3[0], y: o3[1], born: t3 }), cn2.trail.length > 12 && cn2.trail.shift());
          }
          cn2.strength += ((a4 ? 1 : 0) - cn2.strength) * (1 - Math.exp(-e4 * (a4 ? 9 : 5)));
          const r3 = cn2.trail;
          for (let e5 = r3.length - 1; e5 >= 0; e5--) n4.trail > 0 && t3 - r3[e5].born < 4e3 * n4.trail || r3.splice(e5, 1);
          un2.fill(0);
          for (let e5 = 0; e5 < r3.length; e5++) {
            const a5 = r3[e5];
            un2[3 * e5] = a5.x, un2[3 * e5 + 1] = a5.y, un2[3 * e5 + 2] = 0.55 * Math.exp(-(t3 - a5.born) / 1e3 / Math.max(0.01, n4.trail));
          }
          return cn2.strength > 3e-3 || r3.length > 0;
        })(a3, e3) || s3), "trail" === o2) {
          const e4 = !!hn2?.active;
          s3 = ((e5) => {
            const t3 = mn2();
            return !(!t3 || !t3.active || (t3.step(e5), D4.bindTexture(D4.TEXTURE_2D, fn2), D4.texSubImage2D(D4.TEXTURE_2D, 0, 0, 0, t3.width, t3.height, D4.RGBA, D4.UNSIGNED_BYTE, t3.pixels), dn2 = true, 0));
          })(a3) || s3, e4 && !hn2?.active && (et2 = true);
        }
        if ((pn2?.live || xn) && (s3 = kn2(a3) || s3, xn || (et2 = true)), ft2.length && (function(e4) {
          const t3 = pt2.target && !ct2 ? 1 : 0;
          let n4 = false;
          if (pt2.target) {
            0 === pt2.presence && (pt2.at = [...pt2.target]);
            const t4 = 1 - Math.exp(-e4 / 0.035), a4 = pt2.target[0] - pt2.at[0], r3 = pt2.target[1] - pt2.at[1];
            Math.abs(a4) + Math.abs(r3) > 1e-4 && (pt2.at = [pt2.at[0] + a4 * t4, pt2.at[1] + r3 * t4], n4 = true);
          }
          if (pt2.presence !== t3) {
            const a4 = e4 / 0.15;
            pt2.presence = t3 > pt2.presence ? Math.min(t3, pt2.presence + a4) : Math.max(t3, pt2.presence - a4), n4 = true;
          }
          return n4;
        })(a3) && (s3 = true), wt.length) {
          for (let t3 = wt.length - 1; t3 >= 0; t3--) e3 - wt[t3].born >= 2400 && wt.splice(t3, 1);
          s3 = true, wt.length || (et2 = true);
        }
        i3 && an2(), n3 && (s3 || et2 || r2 && e3 - Be2 >= Xe2 * $()) && (Wa(), Be2 = e3, et2 = false, !Cn || Te2 && !pe3 || (Cn = false, Ln())), (r2 || s3 || vt2 || !n3 || dt2 && pe3 && !ct2) && (He2 = true, Y(Ya)), N4 && !nt2 && N4.end(e3, performance.now() - t2);
      } catch (e4) {
        at2 = true, Dn(e4);
      }
    };
    function Ka() {
      !He2 && ja() && (Ve2 = performance.now(), He2 = true, Y(Ya));
    }
    const Qa = (t2, n2) => {
      const a3 = e2.getBoundingClientRect();
      if (!a3.width || !a3.height) return null;
      const r2 = (t2 - a3.left) / a3.width, o2 = (n2 - a3.top) / a3.height;
      return r2 < -0.05 || r2 > 1.05 || o2 < -0.05 || o2 > 1.05 ? null : [r2, 1 - o2];
    }, Ja = (e3) => {
      ft2.length && !ct2 && (pt2.target = e3 ? [e3[0], 1 - e3[1]] : null, Ka());
      const t2 = Ct(l);
      if ("none" === t2 || ct2) return gt2 = null, void (cn2.target = null);
      if (sn2(t2)) return cn2.target = e3 ? [e3[0], 1 - e3[1]] : null, gt2 = null, void Ka();
      if ("trail" === t2) {
        const t3 = mn2();
        if (!t3) return;
        return e3 ? t3.move(e3[0], 1 - e3[1], l.trail.radius, performance.now()) : t3.leave(), gt2 = null, void Ka();
      }
      e3 ? (gt2 && (vt2 = vt2 ? { from: vt2.from, to: e3 } : { from: gt2, to: e3 }), gt2 = e3, Ka()) : gt2 = null;
    }, Za = t.interactionTarget ?? window, er = { target: Za, move: (e3) => {
      "pointerdown" === e3.type && (function(e4) {
        if ("none" === l.tap || !pe3 || !ge3 || ct2 || tt2 || _n() || 0 !== e4.button) return;
        if ("undefined" != typeof Element && e4.target instanceof Element && e4.target.closest("button, a, input, select, summary, textarea, label")) return;
        const t3 = Qa(e4.clientX, e4.clientY);
        if (!t3 || t3[0] < 0 || t3[0] > 1 || t3[1] < 0 || t3[1] > 1) return;
        "surface" === l.tap ? Rn2(t3[0], 1 - t3[1], 1) : (wt = [...wt, { x: t3[0], y: 1 - t3[1], born: performance.now(), strength: 1 }].slice(-4), Ka());
      })(e3);
      const t2 = Qa(e3.clientX, e3.clientY);
      Za === window && (er.inside = !!t2), Ja(t2);
    }, leave: () => {
      gt2 = null, hn2?.leave(), pt2.target && (pt2.target = null, Ka()), cn2.target && (cn2.target = null, Ka());
    }, near: () => ut2 }, tr = [xe(er)];
    const nr = () => {
      const e3 = Ca();
      Rt2(), i3 && (nn2 = true, et2 = true), (e3 || et2) && Ka();
    };
    let ar = o ? Fe(o.element, nr) : () => {
    };
    tr.push(Fe(e2, nr), () => ar()), tr.push(Se(e2, "25% 0px", (e3) => {
      ut2 = e3.isIntersecting, ut2 && (et2 = true, Ka());
    })), tr.push(ye(() => {
      Va = document.hidden, Va || (et2 = true, Ka());
    })), tr.push(Me(() => {
      Sn = !!Fn?.matches, et2 = true, Ka();
    })), tr.push(ve(re, (e3) => {
      const t2 = e3.fontfaces ?? [], n2 = l.font.split(",").map(aa);
      t2.some((e4) => n2.includes(aa(e4.family))) && na();
    })), ln2(), tr.push(() => {
      i3 = null, ln2();
    });
    const rr = (e3) => {
      e3?.preventDefault(), nt2 = true, S5 || U4(), He2 && K(Ya), He2 = false;
    }, or = () => {
      nt2 = false, S5 ? D4 = v5.gl : U4(), N4?.reset(), oe3.length = 0, ae3 = null, j4 = null, z5 = W3 = V3 = null, Q3 = null, J3 = [], Z3 = [], ee3 = null, te3 = false, fn2 = null, hn2 = null, dn2 = false, oa = null, la = false, gn2 = null, pn2 = null, xn = false, ((e3) => {
        P.delete(e3);
      })(D4), da = void 0, ka = Aa = false, kt2 = null, Nt2 = false, Ut2 = Bt2 = 0, nn2 = true;
      try {
        Pa(), et2 = true, Ka();
      } catch (e3) {
        Dn(e3);
      }
    }, ir = { lost: () => rr(), restored: or, rescale: () => {
      Ca() && Ka();
    }, size: () => [ie3, le3], bytes: () => {
      const e3 = G3 ? 4 : 8;
      return ie3 * le3 * 4 + Ae2 + (Q3 ? Q3.columns * Q3.rows * (2 * e3 + (Q3.glow ? 16 / 3 : 0)) : 0) + fe3 * de3 * e3 * (te3 ? 6 : J3.length) + (hn2 ? hn2.width * hn2.height * 4 : 0);
    } };
    S5 ? v5.join(ir) : (e2.addEventListener("webglcontextlost", rr), e2.addEventListener("webglcontextrestored", or));
    const lr = () => {
      we2 && (we2.pause(), we2.removeAttribute("src"), we2.load(), we2 = null), Ce2 && pe3 instanceof HTMLVideoElement && "cancelVideoFrameCallback" in pe3 && pe3.cancelVideoFrameCallback(Ce2), Ce2 = 0;
    }, sr = () => {
      Re2?.close(), Re2 = null;
    }, cr = async (e3) => {
      const t2 = await createImageBitmap(e3, { premultiplyAlpha: "none" }), n2 = [t2.width, t2.height], a3 = (function(e4, t3, n3, a4, r2, o2, i4 = 8) {
        if (!(n3 >= 16 && a4 >= 16 && e4 > 0 && t3 > 0 && r2 > 0)) return 1;
        const l2 = i4 / r2 / ("cover" === o2 ? Math.min(e4 / n3, t3 / a4) : Math.max(e4 / n3, t3 / a4));
        return l2 > 0.5 ? 1 : 2 ** -Math.floor(Math.log2(1 / l2));
      })(t2.width, t2.height, ie3, le3, ue3.height, l.fit);
      if (1 === a3) return { element: t2, owned: true, natural: n2 };
      try {
        return { element: await createImageBitmap(t2, { resizeWidth: Math.max(1, Math.round(t2.width * a3)), resizeHeight: Math.max(1, Math.round(t2.height * a3)), resizeQuality: "medium", premultiplyAlpha: "none" }), owned: true, natural: n2 };
      } finally {
        t2.close();
      }
    }, ur = (e3) => new Promise((t2, n2) => {
      const a3 = new Image();
      a3.crossOrigin = "anonymous", a3.decoding = "async", a3.onload = () => t2({ element: a3, owned: false }), a3.onerror = () => n2(new Error("The glyph field could not load this image.")), a3.src = e3;
    }), hr = (e3, t2, n2) => {
      const { element: a3, owned: r2 } = e3;
      if (tt2 || n2 !== Te2) return void (r2 && a3 instanceof HTMLVideoElement ? (a3.pause(), a3.removeAttribute("src"), a3.load()) : r2 && a3.close());
      a3 !== pe3 && (lr(), sr()), we2 = r2 && a3 instanceof HTMLVideoElement ? a3 : null, !r2 || a3 instanceof HTMLVideoElement || (Re2 = a3);
      const o2 = a3 !== pe3;
      pe3 = a3, ge3 = "string" == typeof t2 || t2 instanceof HTMLImageElement || t2 instanceof HTMLVideoElement, ke2 = a3 instanceof HTMLVideoElement ? a3.videoHeight : a3 instanceof HTMLImageElement ? a3.naturalHeight : a3.height, be3 = e3.natural?.[0] ?? (a3 instanceof HTMLVideoElement ? a3.videoWidth : a3 instanceof HTMLImageElement ? a3.naturalWidth : a3.width), Ee2 = e3.natural?.[1] ?? ke2, Pe2 = true, o2 && (Ie2 = sa = -1 / 0), a3 instanceof HTMLVideoElement && o2 && ((e4) => {
        const t3 = e4;
        if (!t3.requestVideoFrameCallback) return;
        const n3 = () => {
          tt2 || pe3 !== e4 || (Pe2 = true, Ka(), Ce2 = t3.requestVideoFrameCallback(n3));
        };
        Ce2 = t3.requestVideoFrameCallback(n3);
      })(a3), nt2 || La(), et2 = true, Ka();
    }, fr = (e3, t2) => {
      Cn && e3 === Te2 && (Cn = false, Ln()), Dn(t2);
    }, dr = (e3) => {
      const t2 = ++Te2;
      if (!e3) return lr(), sr(), pe3 = null, be3 = Ee2 = ke2 = Ae2 = 0, ge3 = false, et2 = true, Ka(), Promise.resolve();
      if (((e4) => !("string" == typeof e4 || e4 instanceof HTMLImageElement && !e4.complete || e4 instanceof HTMLVideoElement && e4.readyState < 2))(e3)) {
        try {
          hr({ element: e3, owned: false }, e3, t2);
        } catch (e4) {
          fr(t2, e4);
        }
        return Promise.resolve();
      }
      return (async (e4) => {
        if ("string" != typeof e4) return e4 instanceof HTMLImageElement && !e4.complete ? e4.decode().then(() => ({ element: e4, owned: false })) : e4 instanceof HTMLVideoElement && e4.readyState < 2 ? new Promise((t4, n3) => {
          e4.addEventListener("loadeddata", () => t4({ element: e4, owned: false }), { once: true }), e4.addEventListener("error", () => n3(new Error("The glyph field could not load this video.")), { once: true });
        }) : { element: e4, owned: false };
        if (It.test(e4)) return new Promise((t4, n3) => {
          const a3 = document.createElement("video");
          a3.crossOrigin = "anonymous", a3.muted = true, a3.loop = true, a3.playsInline = true, a3.preload = "auto", a3.addEventListener("loadeddata", () => {
            a3.play().catch(() => {
            }), t4({ element: a3, owned: true });
          }, { once: true }), a3.addEventListener("error", () => n3(new Error("The glyph field could not load this video.")), { once: true }), a3.src = e4;
        });
        if ("function" != typeof createImageBitmap || "function" != typeof fetch) return ur(e4);
        let t3;
        try {
          t3 = await (await fetch(e4).then((e5) => {
            if (!e5.ok) throw new Error("The glyph field could not load this image.");
            return e5;
          })).blob();
        } catch (t4) {
          if (t4 instanceof Error && t4.message.startsWith("The glyph field")) throw t4;
          return ur(e4);
        }
        if (!/svg/i.test(t3.type)) try {
          return await cr(t3);
        } catch {
        }
        const n2 = URL.createObjectURL(t3);
        try {
          return await ur(n2);
        } finally {
          URL.revokeObjectURL(n2);
        }
      })(e3).then((n2) => hr(n2, e3, t2), (e4) => fr(t2, e4));
    };
    Pa(), Rt2();
    const mr = t.source ?? null;
    return mr ? (Te2 = 1, dr(mr)) : Ka(), { canvas: e2, ready: Pn, get settings() {
      return l;
    }, update(t2) {
      const n2 = l, { element: s3, rest: c4 } = a2(t2);
      if ("clear" in t2 && o?.element !== s3?.element ? (ar(), o = s3, ar = s3 ? Fe(s3.element, nr) : () => {
      }) : "clear" in t2 && (o = s3), "clear" in t2) {
        const e3 = r(t2.clear) ? t2.clear : null;
        e3 !== i3 && (i3 = e3, nn2 = true, et2 = true, ln2(), Ka());
      }
      l = Ft(s3 ? { ...c4, clear: l.clear } : c4, l), Rt2(), t2.label && e2.setAttribute("aria-label", t2.label), l.maxPixelRatio !== n2.maxPixelRatio && Ca(), l.charset === n2.charset && l.cellSize === n2.cellSize && l.cellAspect === n2.cellAspect && l.font === n2.font && l.fontWeight === n2.fontWeight && l.glyphScale === n2.glyphScale || (Zn(), na()), l.levels !== n2.levels && ra(), l.scope === n2.scope || nt2 || (ha(), sa = performance.now());
      var u5, h3;
      ((!!n2.fluid && "fluid" === Ct(n2)) !== qn() || l.fluid && n2.fluid && l.fluid.resolution !== n2.fluid.resolution) && Wn(), "source" in t2 && dr(t2.source ?? null), "live" in t2 && (dt2 = !!t2.live), "effects" in t2 && (u5 = t2.effects ?? [], h3 = ft2, u5.length !== h3.length || !u5.every((e3, t3) => e3 === h3[t3])) ? ($a(t2.effects ?? []), nt2 || Yn()) : l.mark === n2.mark && $n(l) === jn || nt2 || (W3 && !S5 && D4.deleteProgram(W3.program), Vn = ht.indexOf(l.mark), jn = $n(l), W3 = In(x(Vn, jn))), et2 = true, Ka();
    }, setSource: dr, pointer(t2, n2 = 0) {
      if (null === t2) return void Ja(null);
      const a3 = e2.getBoundingClientRect();
      Ja(Qa(a3.left + t2, a3.top + n2));
    }, redraw() {
      if (!(tt2 || nt2 || at2) && ie3) try {
        Nn(!(Cn && (S5 ? v5.canCompileInParallel : X3))) && (!dt2 || !pe3 || pe3 instanceof HTMLVideoElement || La(), Wa(), Cn || (et2 = false));
      } catch (e3) {
        at2 = true, Dn(e3);
      }
    }, pulse(t2 = {}) {
      if (tt2 || _n()) return;
      const n2 = e2.getBoundingClientRect();
      if (!n2.width || !n2.height) return;
      let a3 = t2.x ?? n2.width / 2, r2 = t2.y ?? n2.height / 2;
      if (t2.element) {
        const e3 = t2.element.getBoundingClientRect();
        a3 = e3.left + e3.width / 2 - n2.left, r2 = e3.top + e3.height / 2 - n2.top;
      }
      const o2 = Math.max(0, Math.min(2, t2.strength ?? 1));
      "surface" === l.tap && pe3 && ge3 ? Rn2(a3 / n2.width, r2 / n2.height, o2) : (wt = [...wt, { x: a3 / n2.width, y: r2 / n2.height, born: performance.now(), strength: o2 }].slice(-4), Ka());
    }, play() {
      ct2 = false, pe3 instanceof HTMLVideoElement && pe3.play().catch(() => {
      }), et2 = true, Ka();
    }, pause() {
      ct2 = true, pe3 instanceof HTMLVideoElement && pe3.pause();
    }, resize() {
      Ca() && Ka();
    }, destroy() {
      if (!tt2) {
        if (tt2 = true, S5 || Yt--, He2 && K(Ya), He2 = false, tr.forEach((e3) => e3()), mt2.forEach((e3) => e3()), S5 ? v5.leave(ir) : (e2.removeEventListener("webglcontextlost", rr), e2.removeEventListener("webglcontextrestored", or)), lr(), sr(), pe3 = null, !nt2) if (Hn(), Gn(), D4.deleteTexture(H4), fn2 && D4.deleteTexture(fn2), oa && D4.deleteTexture(oa), ba?.dispose(), da?.dispose(), ma && D4.deleteTexture(ma), kt2 && D4.deleteTexture(kt2), S5) v5.releaseAtlas(j4, Qn), ee3?.release();
        else {
          D4.deleteTexture(q5);
          for (const e3 of [z5, W3, V3]) e3 && D4.deleteProgram(e3.program);
          ee3?.dispose(), oe3.forEach((e3) => D4.deleteShader(e3)), ne3 && D4.deleteVertexArray(ne3), B5 && D4.getExtension("WEBGL_lose_context")?.loseContext();
        }
        j4 = null;
      }
    } };
  }
  function fn() {
    if (void 0 !== cn) return cn;
    try {
      const e2 = "function" == typeof OffscreenCanvas ? new OffscreenCanvas(1, 1).getContext("webgl2") : null;
      cn = "function" == typeof Worker && "function" == typeof HTMLCanvasElement && "transferControlToOffscreen" in HTMLCanvasElement.prototype && "function" == typeof createImageBitmap && "function" == typeof URL.createObjectURL && !!e2, e2?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      cn = false;
    }
    return cn;
  }
  function dn(e2) {
    const t = e2.clear, n = "function" == typeof HTMLElement && (t instanceof HTMLElement || !!t && "object" == typeof t && t.element instanceof HTMLElement), a2 = !!t && "object" == typeof t && "function" == typeof t.rects, r = e2.interactionTarget;
    return !(e2.effects?.length || n || a2 || null != r && r !== window);
  }
  function pn(e2, t) {
    if (!fn() || !dn(t)) return null;
    let n = { ...t }, a2 = Ft(mn(n)), r = null, o = "", i3 = false, l = false, s2 = null;
    const c3 = [], u4 = (e3, t2 = []) => {
      if (s2 || i3) for (const e4 of t2) e4.close?.();
      else r && l ? r.postMessage(e3, t2) : c3.push({ message: e3, transfer: t2 });
    };
    let h3, f4;
    const d3 = new Promise((e3, t2) => {
      h3 = e3, f4 = t2;
    });
    d3.catch(() => {
    });
    const m4 = (e3) => {
      n.onError ? n.onError(e3) : "undefined" != typeof console && console.error(e3);
    };
    e2.setAttribute("role", "img"), e2.setAttribute("aria-label", n.label ?? "ASCII artwork"), e2.dataset.renderer = "glyph-field";
    const p4 = () => {
      const t2 = e2.getBoundingClientRect();
      return [e2.clientWidth || t2.width, e2.clientHeight || t2.height, t2.left, t2.top];
    };
    let g4 = true;
    const v5 = () => ({ reducedMotion: "function" == typeof matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches, darkScheme: "function" == typeof matchMedia && matchMedia("(prefers-color-scheme: dark)").matches });
    let x5 = false;
    const y6 = () => {
      x5 || (x5 = true, requestAnimationFrame(() => {
        x5 = false, u4({ type: "box", box: p4() });
      }));
    }, M4 = [Fe(e2, y6), Se(e2, "25% 0px", (e3) => {
      g4 = e3.isIntersecting, u4({ type: "visible", value: g4 });
    }), ye(() => u4({ type: "hidden", value: document.hidden })), Me(() => u4({ type: "media", ...v5() })), we(() => u4({ type: "media", ...v5() }))], w4 = () => y6(), b5 = (e3) => u4({ type: "pointer", event: e3.type, clientX: e3.clientX, clientY: e3.clientY, pointerType: e3.pointerType, buttons: e3.buttons }), E3 = () => u4({ type: "pointer", event: "pointerleave", clientX: 0, clientY: 0 });
    addEventListener("scroll", w4, { passive: true, capture: true }), addEventListener("resize", w4, { passive: true }), addEventListener("pointermove", b5, { passive: true, capture: true }), addEventListener("pointerdown", b5, { passive: true, capture: true }), document.addEventListener("pointerleave", E3), M4.push(() => {
      removeEventListener("scroll", w4, { capture: true }), removeEventListener("resize", w4), removeEventListener("pointermove", b5, { capture: true }), removeEventListener("pointerdown", b5, { capture: true }), document.removeEventListener("pointerleave", E3);
    });
    let T5, R5 = null, k4 = 0, A4 = false, F4 = false, S5 = 0;
    const _3 = async (e3, t2, n2) => {
      const a3 = await e3;
      n2 !== k4 || i3 ? a3.close() : (t2 && l && !s2 && (F4 = true, S5 = performance.now()), u4({ type: "frame", frame: a3, streaming: t2 }, [a3]));
    }, L5 = (e3, t2) => {
      if (A4 || t2 !== k4) return;
      if (F4 && performance.now() - S5 < 500) return;
      if (e3 instanceof HTMLVideoElement && e3.readyState < 2) return;
      let n2;
      A4 = true;
      try {
        n2 = e3 instanceof HTMLVideoElement && "function" == typeof VideoFrame ? new VideoFrame(e3) : createImageBitmap(e3);
      } catch {
        return void (A4 = false);
      }
      _3(n2, true, t2).finally(() => {
        A4 = false;
      });
    }, P3 = () => {
      R5?.(), R5 = null;
    }, C5 = (e3, t2) => {
      let n2 = 0, a3 = false;
      const r2 = () => {
        a3 || (L5(e3, t2), o2());
      }, o2 = () => {
        n2 = "requestVideoFrameCallback" in e3 ? e3.requestVideoFrameCallback(r2) : requestAnimationFrame(r2);
      };
      o2(), R5 = () => {
        a3 = true, "cancelVideoFrameCallback" in e3 ? e3.cancelVideoFrameCallback(n2) : cancelAnimationFrame(n2);
      };
    };
    let D4 = null;
    const U4 = () => {
      D4 && (D4.pause(), D4.removeAttribute("src"), D4.load(), D4 = null);
    };
    let I5 = null;
    const B5 = async (e3) => {
      if (s2) return s2.setSource(e3);
      const t2 = ++k4;
      if (P3(), U4(), I5 = null, !e3) return T5 = void 0, void u4({ type: "url", url: null });
      if ("string" == typeof e3 && !un.test(e3)) return T5 = new URL(e3, document.baseURI).href, void u4({ type: "url", url: T5 });
      if (T5 = void 0, "string" == typeof e3) {
        const n2 = document.createElement("video");
        return Object.assign(n2, { crossOrigin: "anonymous", muted: true, loop: true, playsInline: true, preload: "auto" }), await new Promise((t3, a3) => {
          n2.addEventListener("loadeddata", () => t3(), { once: true }), n2.addEventListener("error", () => a3(new Error("The glyph field could not load this video.")), { once: true }), n2.src = e3;
        }).catch((e4) => {
          m4(e4);
        }), t2 !== k4 ? (n2.removeAttribute("src"), void n2.load()) : (D4 = n2, n2.play().catch(() => {
        }), void C5(n2, t2));
      }
      if (e3 instanceof HTMLVideoElement) C5(e3, t2);
      else if (e3 instanceof HTMLCanvasElement) n.live ? (I5 = e3, ((e4, t3) => {
        let n2 = 0;
        const a3 = () => {
          n2 = requestAnimationFrame(a3), g4 && !document.hidden && L5(e4, t3);
        };
        n2 = requestAnimationFrame(a3), R5 = () => cancelAnimationFrame(n2);
      })(e3, t2)) : await _3(createImageBitmap(e3), false, t2);
      else if (e3 instanceof HTMLImageElement) {
        try {
          await e3.decode();
        } catch {
        }
        await _3(createImageBitmap(e3), false, t2);
      } else await _3(createImageBitmap(e3), false, t2);
    }, N4 = () => {
      if (!i3 && !s2) {
        for (const { transfer: e3 } of c3) for (const t2 of e3) t2.close?.();
        c3.length = 0;
        try {
          s2 = sn(e2, { ...n, worker: false }), s2.ready.then(h3, f4);
        } catch (e3) {
          f4(e3), m4(e3);
        }
      }
    };
    (hn ?? (hn = Promise.resolve().then(() => (init_field_worker(), field_worker_exports)).then(({ default: e3 }) => e3 || null, () => null))).then((t2) => {
      if (i3) return;
      if (!t2) return void N4();
      try {
        o = URL.createObjectURL(new Blob([t2], { type: "text/javascript" })), r = new Worker(o);
      } catch {
        return void N4();
      }
      const a3 = r, f5 = setTimeout(() => {
        l || (a3.terminate(), r = null, N4());
      }, 1e4);
      a3.onerror = (e3) => {
        e3.preventDefault(), l ? m4(new Error("The glyph field worker stopped.")) : (clearTimeout(f5), a3.terminate(), r = null, N4());
      }, a3.onmessage = ({ data: t3 }) => {
        if ("loaded" === t3.type) {
          if (clearTimeout(f5), i3) return;
          let t4;
          try {
            t4 = e2.transferControlToOffscreen();
          } catch {
            return a3.terminate(), r = null, void N4();
          }
          l = true, a3.postMessage({ type: "init", canvas: t4, options: mn(n), ratio: globalThis.devicePixelRatio || 1, box: p4(), hidden: document.hidden, visible: g4, ...v5(), streaming: !!I5 || !!R5, url: T5 }, [t4]);
          for (const { message: e3, transfer: t5 } of c3.splice(0)) a3.postMessage(e3, t5);
        } else "took" === t3.type ? F4 = false : "ready" === t3.type ? h3() : "error" === t3.type ? m4(new Error(String(t3.message))) : "atlas" !== t3.type && "shapes" !== t3.type || (async (e3) => {
          const t4 = document.fonts, n2 = e3.settings;
          try {
            await t4?.load(`${n2.fontWeight} 16px ${n2.font}`, n2.charset);
          } catch {
          }
          if (!i3 && !s2) if ("atlas" === e3.type && e3.layout) {
            const { image: t5 } = nn(n2, e3.layout, false), a4 = await createImageBitmap(t5);
            t5.width = t5.height = 1, u4({ type: "atlas", key: e3.key, image: a4 }, [a4]);
          } else {
            const t5 = an(n2);
            u4({ type: "shapes", key: e3.key, data: t5 }, [t5.buffer]);
          }
        })(t3);
      };
    }), null != n.source && B5(n.source);
    const O3 = (e3, ...t2) => {
      s2 ? s2[e3](...t2) : u4({ type: "call", method: e3, args: t2 });
    };
    return { canvas: e2, ready: d3, get settings() {
      return s2 ? s2.settings : a2;
    }, update(e3) {
      if (s2) return void s2.update(e3);
      dn({ ...n, ...e3 }) || m4(new Error("This change needs the page (effects, an element clear zone or another interaction target); the field in a worker leaves it out.")), n = { ...n, ...e3 }, a2 = Ft(mn(n));
      const t2 = mn(e3);
      u4({ type: "update", options: t2 }), "source" in e3 ? B5(e3.source ?? null) : "live" in e3 && null === I5 && n.live && B5(n.source ?? null);
    }, setSource: (e3) => (n = { ...n, source: e3 }, B5(e3)), pointer(e3, t2) {
      O3("pointer", e3, t2);
    }, redraw() {
      I5 && (A4 = false, F4 = false, L5(I5, k4)), O3("redraw");
    }, pulse(t2 = {}) {
      const { element: n2, ...a3 } = t2;
      if (n2) {
        const t3 = n2.getBoundingClientRect(), r2 = e2.getBoundingClientRect();
        O3("pulse", { ...a3, x: t3.left + t3.width / 2 - r2.left, y: t3.top + t3.height / 2 - r2.top });
      } else O3("pulse", a3);
    }, play() {
      O3("play");
    }, pause() {
      O3("pause");
    }, resize() {
      s2 ? s2.resize() : u4({ type: "box", box: p4() });
    }, destroy() {
      if (i3) return;
      s2 && s2.destroy(), u4({ type: "destroy" }), i3 = true, k4++, P3(), U4(), M4.forEach((e4) => e4());
      const e3 = r;
      e3 && setTimeout(() => e3.terminate(), 1e3), o && URL.revokeObjectURL(o);
    } };
  }
  function gn(e2, t = {}) {
    if (t.worker) {
      const n = pn(e2, t);
      if (n) return n;
    }
    return sn(e2, t);
  }
  function Tn(e2 = {}) {
    return u({ name: "hover-gravity", params: { radius: e2.radius ?? 0.16, strength: e2.strength ?? 1 }, displace: "\n      vec2 away = (uv - pointer) * vec2(aspect, 1.);\n      float r = length(away) + 1e-4, R = params.radius;\n      // Light passing the well is pulled in, so each cell shows what lies nearer the pointer.\n      at -= (away / r) / vec2(aspect, 1.) * R * .55 * params.strength * pointerOn * (R * R) / (r * r + R * R * .3);\n    ", shade: "\n      float r = length((uv - pointer) * vec2(aspect, 1.)), R = params.radius;\n      float core = (1. - smoothstep(R * .3, R * .42, r)) * pointerOn;\n      float rim = exp(-pow((r - R * .47) / (R * .085), 2.)) * pointerOn * params.strength;\n      tone = max(tone * (1. - core), rim * .9);\n    " });
  }
  function Rn(e2 = {}) {
    return u({ name: "hover-ripple", params: { radius: e2.radius ?? 0.28, strength: e2.strength ?? 0.7, speed: e2.speed ?? 5 }, animate: true, displace: "\n      vec2 away = (uv - pointer) * vec2(aspect, 1.);\n      float r = length(away) + 1e-4;\n      float wave = sin(r * 52. - time * params.speed) * exp(-r / params.radius * 2.2) * pointerOn * motion;\n      at += (away / r) / vec2(aspect, 1.) * wave * .012 * params.strength;\n    ", shade: "\n      float r = length((uv - pointer) * vec2(aspect, 1.));\n      float wave = sin(r * 52. - time * params.speed) * exp(-r / params.radius * 2.2) * pointerOn;\n      tone = clamp(tone + wave * .45 * params.strength, 0., 1.);\n    " });
  }
  function kn(e2 = {}) {
    return u({ name: "hover-scatter", params: { radius: e2.radius ?? 0.2, strength: e2.strength ?? 1, steps: e2.steps ?? 5 }, animate: true, shade: "\n      float r = length((uv - pointer) * vec2(aspect, 1.));\n      float k = smoothstep(params.radius, 0., r) * pointerOn * params.strength;\n      float roll = hash(cell + floor(time * 14.) * motion);\n      glyph += floor((roll - .5) * 2. * params.steps * k + .5);\n      tone = clamp(tone + k * (.18 + .3 * roll), 0., 1.);\n    " });
  }
  var s, c, h, d, m, p, g, v, y, M, w, b, E, T, R, k, A, S, _, L, P, C, D, U, I, B, N, O, G, X, q, H, z, W, V, $, Q, J, ee, te, ne, ae, re, oe, ie, le, se, ce, ue, he, fe, de, me, pe, ve, ye, Me, we, be, Ee, Te, Re, ke, Ae, _e, Pe, Ce, De, Ue, Ie, Be, Oe, Ge, Xe, qe, He, ze, Ve, $e, Ye, Ke, Je, Ze, it, lt, ct, ut, ht, ft, dt, mt, pt, gt, vt, xt, yt, Mt, Et, kt, At, Ct, Ut, It, Bt, Ot, Xt, qt, Ht, zt, Wt, Vt, jt, $t, Yt, Kt, Qt, Jt, en, tn, rn, cn, un, hn, mn, An;
  var init_field = __esm({
    "node_modules/asciify-engine/dist/field.js"() {
      s = /^[A-Za-z_][A-Za-z0-9_]*$/;
      c = /* @__PURE__ */ new Set(["in", "out", "inout", "uniform", "float", "int", "bool", "vec2", "vec3", "vec4", "if", "else", "for", "while", "return", "struct", "const", "discard", "break", "continue", "true", "false", "void", "main", "mat2", "mat3", "mat4", "highp", "mediump", "lowp", "precision", "sampler2D", "layout", "switch", "case", "default", "do"]);
      h = (e2) => Object.keys(e2.params);
      d = { none: 3, flow: 1, orb: 2, drift: 4, swell: 5, caustics: 6, contour: 7, aurora: 8, ripple: 9, halo: 10, interference: 11, mesh: 12, cascade: 13, constellation: 14 };
      m = (e2) => e2 ? "\nconst float VSCALE=6.;\nvec4 decodeFluid(vec4 t){return vec4((t.xy*2.-1.)*VSCALE,t.z,t.w);}\nvec4 encodeFluid(vec4 v){return vec4(clamp(v.xy/VSCALE*.5+.5,0.,1.),clamp(v.z,0.,1.),1.);}" : "\nvec4 decodeFluid(vec4 t){return t;}\nvec4 encodeFluid(vec4 v){return vec4(v.xyz,1.);}";
      p = (e2, t = []) => {
        const n = ((e3) => `#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uSource, uFluid;
uniform vec2 uResolution, uCell;
uniform float uCount, uBlend;
const float BAYER[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
uniform vec3 uRamp[6];
uniform float uRampCount;
// The gradient map: the tone run through the ramp's stops, evenly spaced, faintest first.
vec3 rampAt(float t){
  float x=clamp(t,0.,1.)*(uRampCount-1.);
  int i=int(min(floor(x),uRampCount-2.));
  vec3 a=uRamp[0],b=uRamp[1];
  for(int k=1;k<5;k++)if(k==i){a=uRamp[k];b=uRamp[k+1];}
  return mix(a,b,clamp(x-float(i),0.,1.));
}
uniform vec4 uSourceMap;
uniform int uScene;
uniform vec3 uInk, uHighlight;
uniform vec4 uBackground;
uniform float uBrightness, uContrast, uGamma, uInvert, uVignette, uSourceColor;
uniform float uRefraction, uGlow, uTime, uDrift, uFluidOn, uLod, uSaturation, uBackdrop, uShade, uHighlightAuto, uFluidMode;
uniform vec2 uFluidTexel;
uniform int uHoverMode;
uniform vec3 uLight;
uniform vec3 uTrail[12];
uniform float uLightRadius, uLightGain, uClock, uFlicker, uTrailAmount;
uniform sampler2D uTrailMap, uScope;
uniform float uScopeMode;
uniform vec2 uLevels;
// A moving source's levels, measured on the GPU (field-measure.ts), when uLevelsFromMap is set.
uniform sampler2D uLevelMap;
uniform float uLevelsFromMap;
// Shape sampling: each cell read in 3 by 5 parts and matched to the glyphs' own ink in those parts (see GlyphFieldOptions.sample).
uniform float uShapeOn, uShapeLod, uShapeTone, uShapeWindow, uShapeGate;
uniform sampler2D uShapes;
uniform int uMark;
uniform float uScale, uClearFeather, uClearShape, uOrder, uClearPointer;
// Text order by rows: each word's first glyph index and length, and how many words there are (0 reads the charset as one stream).
uniform vec2 uWords[8];
uniform float uWordCount;
uniform vec4 uClear;
uniform vec4 uPulse[4];
uniform sampler2D uTapMap;
uniform float uTapOn;
uniform sampler2D uClearMap;
uniform float uClearMapOn, uClearBend;
uniform vec2 uClearTexel;
layout(location=0) out vec4 outInk;
layout(location=1) out vec4 outUnder;
// The cell's light for bloom: its ink weighted by its tone, empty where the cell is blank. Only kept when bloom is on.
layout(location=2) out vec4 outGlow;
${m(e3)}
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
vec3 generated(vec2 uv,float aspect){
  vec2 p=(uv-.5)*vec2(aspect,1.)*uScale;
  if(uScene==1){
    float t=uTime*.08;
    vec2 q=vec2(fbm(p*1.6+t),fbm(p*1.6-t+3.1));
    return vec3(smoothstep(.28,.86,fbm(p*1.8+q*1.6+vec2(t*.6,-t*.4))));
  }
  if(uScene==2){
    float r=.36,d=length(p),a=uTime*.25;
    vec3 l=normalize(vec3(cos(a)*.8,.55,sin(a)*.6+.6));
    if(d<r){
      vec3 n=normalize(vec3(p.x,-p.y,sqrt(r*r-d*d)));
      float diffuse=max(dot(n,l),0.),rim=pow(1.-n.z,2.5);
      float lon=atan(n.x,n.z)+uTime*.35,lat=asin(clamp(n.y,-1.,1.));
      float bands=.5+.25*sin(lat*14.)+.25*sin(lon*6.);
      return vec3(clamp(diffuse*.85+rim*.5+bands*.12,0.,1.));
    }
    return vec3(exp(-pow((d-r)*9.,2.))*.35);
  }
  if(uScene==4){
    // Drift: a few broad lobes that wander slowly. Built for halftone, where large soft shapes read best.
    float t=uTime*.045;
    vec2 q=p*1.15;
    vec2 w=vec2(fbm(q*.7+vec2(t,-t*.7)),fbm(q*.7+vec2(4.3-t*.8,t+1.7)));
    float n=fbm(q+w*1.3+vec2(t*.4,t*.25));
    return vec3(smoothstep(.36,.74,n));
  }
  if(uScene==5){
    // Swell: three crossing swells, the second bent by the first, so crests roll diagonally instead of pooling.
    float t=uTime;
    float s=sin((dot(p,vec2(.94,.33))/.95-t/9.)*6.2831853);
    float c=sin((dot(p,vec2(.6,-.8))/.58-t/13.)*6.2831853+s*.9);
    float k=sin((dot(p,vec2(-.29,.96))/.36+t/17.)*6.2831853);
    return vec3(smoothstep(.3,.9,.5+.5*(s*.5+c*.35+k*.15)));
  }
  // The kit's background scenes. Each starts a little way in, so a reduced-motion still is already composed.
  float t=uTime+40.,px=uCell.y/uResolution.y*uScale;
  if(uScene==6){
    // Caustics: light focused by a moving water surface. Two layers of warped sine waves drift against each other; each draws
    // smooth filaments along its zero line, about a character wide. Where they cross the light lifts a little, never to a blot.
    float tt=t*.12,a=0.,b=0.;
    for(int l=0;l<2;l++){
      float f=float(l),sc=5.4+f*2.4;
      vec2 q=(l==0?p:mat2(.8,-.6,.6,.8)*p)*sc;
      q+=vec2(sin(q.y*.45+tt*(1.+f*.3)),cos(q.x*.4-tt*(.8+f*.4)))*1.3;
      float v=sin(q.x+1.4*sin(q.y*.7+tt))+sin(q.y*1.1+1.2*sin(q.x*.8-tt*1.3))*.9;
      float wv=max(fwidth(v),1e-4);
      float line=(1.-smoothstep(.2,1.5,abs(v)/wv))*(l==0?.78:.62)+exp(-abs(v)/(wv*5.))*.16;
      if(l==0)a=line;else b=line;
    }
    float pulse=.85+.15*sin(tt*3.+p.x*1.7-p.y*1.1);
    float light=max(a,b)+.3*min(a,b);
    return vec3(clamp(light*light*pulse,0.,.78));
  }
  if(uScene==7){
    // Contour: a slow terrain read as survey lines about a character wide at any size; every fifth is an index line.
    float tt=t*.02;
    vec2 q=p*1.15+vec2(tt,-tt*.6);
    float h=noise(q)*.62+noise(q*2.07+3.1)*.27+noise(q*4.3-tt+7.)*.11;
    h+=.08*sin(tt*2.+p.x*.8);
    float k=h*13.,w=max(fwidth(k),1e-4),d=abs(fract(k+.5)-.5)/w;
    float major=mod(floor(k+.5),5.)<.5?1.:0.;
    return vec3((1.-smoothstep(.35,1.25-major*.25,d))*mix(.55,1.,major));
  }
  if(uScene==8){
    // Aurora: three curtains at different distances hang from the top. Far ones sit higher and dimmer; the nearest is tallest
    // and brightest. Each folds slowly and is brightest along its lower hem, fading upward. The rays are set per character
    // column, so the curtains read as vertical strokes at any stage size, from a small card to a phone.
    float tt=t*.05,a=0.,cw=uCell.x/uResolution.x;
    float col=floor(uv.x/cw+.5);
    for(int n=0;n<3;n++){
      float f=float(n),near=f/2.;
      float x=p.x*(1.3-near*.4)+f*3.7;
      float hem=-.28+near*.3+.16*sin(x*1.3+tt*(.9+f*.25)+f*2.)+.045*sin(x*3.4-tt*1.5+f);
      float d=hem-p.y;
      float body=d>0.?exp(-d/(.14+near*.26))*(.45+.55*exp(-d/.03)):exp(-d*d/.0002);
      float fold=.5+.5*sin(x*2.1+tt*.9+f*1.7+.7*sin(x*.8-tt*.6));
      float ray=mix(hash(vec2(col,f*7.1)),noise(vec2(col*.18+f*9.,tt*.7+f)),.55);
      float layer=clamp(body*(.1+.9*fold*fold)*(.2+.8*ray)*(.4+near*.6)*4.2,0.,1.);
      a=1.-(1.-a)*(1.-layer);
    }
    return vec3(smoothstep(.12,.9,a));
  }
  if(uScene==9){
    // Ripple: still water. Drops land here and there, each a few rings that widen and fade; the pointer drops its own.
    float tone=0.,g=.72;
    vec2 q=p/g,id=floor(q);
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
      vec2 c=id+vec2(i,j),h=vec2(hash(c),hash(c+7.3));
      float period=5.+h.x*5.,age=fract(t*.3/period*4.+h.y);
      vec2 at=(c+.2+.6*h)*g;
      float d=length(p-at),r=age*.62;
      float rings=max(0.,cos((d-r)*34.))*exp(-pow((d-r)/.11,2.));
      tone+=rings*pow(1.-age,1.8)*smoothstep(0.,.06,age)*(.7+.3*h.x);
    }
    return vec3(clamp(tone*1.25,0.,1.));
  }
  if(uScene==10){
    // Halo: a slow breathing corona that frames the content, its rays turning. The ring fits the stage: wide on a desktop
    // hero, tall on a phone, so the whole halo stays on screen; the middle stays empty for a headline.
    vec2 r=vec2(min(.46,aspect*.4),min(.34,.36/max(aspect,.01)*.5+.2));
    vec2 e=p/r;
    float d=length(e),a=atan(e.y,e.x),tt=t*.07,k=min(r.x,r.y);
    float breathe=1.+.04*sin(tt*3.1);
    float rays=.5+.5*noise(vec2(a*3.2+tt,tt*.5))*(.6+.4*noise(vec2(a*7.-tt*1.2,3.+tt*.4)));
    float s=(d-breathe)*k;
    float rim=exp(-pow(s/.03,2.));
    float corona=exp(-max(0.,s)/(.1+.08*rays))*smoothstep(-.04,.015,s)*rays*smoothstep(.36,.12,s);
    return vec3(clamp(rim*(.55+.45*rays)+corona*.85,0.,1.));
  }
  if(uScene==11){
    // Interference: two ring grids from slowly orbiting centres. Where they cross, broad moire bands open and close.
    float tt=t*.05;
    vec2 a=vec2(-.3+.12*sin(tt),.07*cos(tt*1.3)),b=vec2(.3+.1*cos(tt*.8),-.06*sin(tt*1.1));
    float f=6.2831853/max(px*4.6,.004);
    float m=cos(length(p-a)*f)+cos(length(p-b)*f);
    return vec3(smoothstep(.7,2.,m));
  }
  if(uScene==12){
    // Mesh: four soft lights on slow Lissajous paths, a gradient mesh written in characters.
    float tt=t*.07,m=0.;
    for(int n=0;n<4;n++){
      float f=float(n)*1.7;
      vec2 c=vec2(.66*sin(tt*(.7+f*.13)+f),.34*cos(tt*(.9-f*.07)+f*1.3));
      float s=.3+.07*sin(tt+f);
      m+=exp(-dot(p-c,p-c)/(s*s))*(.8-float(n)*.1);
    }
    return vec3(smoothstep(.06,1.1,m));
  }
  if(uScene==13){
    // Cascade: streaks fall in three depths. Far ones are frequent, faint, short and slow; near ones rare, long, bright and
    // quick. Each has a bright head and a tail that fades behind it, and a column can carry two streaks at once.
    float tone=0.,cw=uCell.x/uResolution.x,ch=uCell.y/uResolution.y;
    float col=floor(uv.x/cw+.5);
    for(int n=0;n<3;n++){
      float f=float(n);
      for(int k=0;k<2;k++){
        float seed=f*13.1+float(k)*41.7,h=hash(vec2(col,seed));
        if(h<1.-(.5-f*.15))continue;
        float speed=(.045+f*.07)*(.75+.5*hash(vec2(col,seed+2.)));
        float tail=.12+f*.16,y=fract(t*speed+hash(vec2(col,seed+5.)))*(1.+tail*2.)-tail;
        float d=y-uv.y;
        if(d<0.||d>tail)continue;
        float head=d<ch*1.2?1.:0.;
        tone=max(tone,max(head*(.55+f*.22),pow(1.-d/tail,1.7)*(.28+f*.3)));
      }
    }
    return vec3(clamp(tone,0.,1.));
  }
  if(uScene==14){
    // Constellation: points wander in their own cells; neighbours close enough are linked by fine lines. Each point is a
    // bright core in a soft halo, so it reads at card size as well as full width.
    float g=.23,tt=t*.18;
    vec2 q=p/g,id=floor(q);
    vec2 pts[9];
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
      vec2 c=id+vec2(i,j);
      float h=hash(c),k=hash(c+3.7);
      pts[(j+1)*3+i+1]=c+.5+.36*vec2(sin(tt*(.6+h)+h*6.28),cos(tt*(.5+k)+k*6.28));
    }
    float line=0.,star=0.,lw=max(px/g,.02);
    for(int n=0;n<9;n++){
      vec2 e=q-pts[n];
      float d2=dot(e,e),tw=.8+.2*sin(tt*3.+float(n)*1.7);
      star=max(star,max(exp(-d2/(lw*lw*1.6)),.38*exp(-d2/(lw*lw*7.)))*tw);
      for(int m=n+1;m<9;m++){
        vec2 a=pts[n],ba=pts[m]-a;
        float len=length(ba);
        if(len>1.35)continue;
        float hh=clamp(dot(q-a,ba)/dot(ba,ba),0.,1.);
        float d=length(q-a-ba*hh);
        line=max(line,(1.-smoothstep(lw*.3,lw*.75,d))*smoothstep(1.35,.6,len)*.72);
      }
    }
    return vec3(clamp(max(line,star),0.,1.));
  }
  return vec3(0.);
}
// The source's brightness to the field's tone: levels, contrast and brightness, gamma, invert.
float transfer(float tone){
  vec2 levels=uLevelsFromMap>.5?texelFetch(uLevelMap,ivec2(0),0).rg:uLevels;
  tone=clamp((tone-levels.x)/max(levels.y-levels.x,.01),0.,1.);
  tone=clamp((tone-.5)*uContrast+.5+uBrightness,0.,1.);
  tone=pow(tone,1./uGamma);
  return uInvert>.5?1.-tone:tone;
}
// Hover scope: 1 where the pointer response may act. The map holds the source's soft subject coverage in alpha.
float hoverScope(vec2 uv){
  if(uScopeMode<.5||uScene!=0)return 1.;
  vec2 s=uv*uSourceMap.xy+uSourceMap.zw;
  vec4 scope=texture(uScope,clamp(s,0.,1.));
  // Red set: a source with no subject to key (measured on the GPU), where every scope acts everywhere.
  if(scope.r>.5)return 1.;
  float c=(s.x<0.||s.y<0.||s.x>1.||s.y>1.)?0.:scope.a;
  return uScopeMode<1.5?c:1.-c;
}
void main(){
  vec2 cell=floor(gl_FragCoord.xy);
  vec2 uv=(cell+.5)*uCell/uResolution;
  float aspect=uResolution.x/uResolution.y;
  float hs=hoverScope(uv);
  vec4 fluid=vec4(0.);
  // lift: signed tone change. The solver's flow brightens one side of each eddy and opens the other into gaps.
  float lift=0.,wake=0.,bend=1.,swirl=0.,speed=0.;
  if(uFluidOn>.5){
    vec4 raw=texture(uFluid,vec2(uv.x,1.-uv.y));
    if(uFluidMode>.5){
      vec2 v=raw.xy*uFluidTexel*vec2(aspect,1.)*hs;
      fluid=vec4(v,0.,1.);
      swirl=clamp(dot(v,vec2(.4,.65))*uGlow*.32,-.65,.65);
      speed=clamp(length(v)*uGlow*.055,0.,.38);
      bend=.4;
    } else {
      fluid=decodeFluid(raw);
      fluid.xyz*=hs;
      wake=clamp(fluid.z*uGlow,0.,1.);
      lift=wake*.55;
    }
  }
  vec2 drift=uDrift*.006*vec2(sin(uv.y*5.3+uTime*.6),cos(uv.x*4.1-uTime*.5));
  vec2 sampleAt=uv-vec2(fluid.x/aspect,-fluid.y)*uRefraction*bend+drift;
  float keep=0.;
  if(uClearMapOn>0.){
    // Text-shaped clear map: quiet right behind the content, and the field leans away from its edges so it flows round them.
    keep=texture(uClearMap,uv).r;
    vec2 t=uClearTexel*1.5;
    vec2 g=vec2(texture(uClearMap,uv+vec2(t.x,0.)).r-texture(uClearMap,uv-vec2(t.x,0.)).r,texture(uClearMap,uv+vec2(0.,t.y)).r-texture(uClearMap,uv-vec2(0.,t.y)).r);
    sampleAt+=g*vec2(1./aspect,1.)*uClearBend;
  }
  float spot=0.;
  if(uHoverMode==4||uHoverMode==5){
    vec2 d=(uv-uLight.xy)*vec2(aspect,1.);
    float q2=dot(d,d)/(uLightRadius*uLightRadius*2.2);
    // Loupe: flat-topped zoom with a soft rim. Reveal: a soft spot in the source's colours.
    if(uHoverMode==4) sampleAt-=(uv-uLight.xy)*exp(-q2*q2)*.45*uLight.z*min(1.,uLightGain*1.6)*hs;
    else spot=exp(-q2*1.6)*uLight.z*min(1.,uLightGain*1.6)*hs;
  }
  vec3 rgb,glow=vec3(0.);
  float sub[15];float subMean=-1.,subLo=0.,subHi=0.;
  if(uScene==0){
    vec2 s=sampleAt*uSourceMap.xy+uSourceMap.zw;
    bool inside=!(s.x<0.||s.y<0.||s.x>1.||s.y>1.);
    rgb=inside?textureLod(uSource,s,uLod).rgb:vec3(0.);
    if(uShapeOn>.5){
      vec2 cu=uCell/uResolution;
      subMean=0.;subLo=1.;subHi=0.;
      for(int j=0;j<5;j++)for(int i=0;i<3;i++){
        vec2 o=(vec2((float(i)+.5)/3.,(float(j)+.5)/5.)-.5)*cu,ss=(sampleAt+o)*uSourceMap.xy+uSourceMap.zw;
        float v=(ss.x<0.||ss.y<0.||ss.x>1.||ss.y>1.)?transfer(0.):transfer(dot(textureLod(uSource,ss,uShapeLod).rgb,vec3(.2126,.7152,.0722)));
        sub[j*3+i]=v;subMean+=v;subLo=min(subLo,v);subHi=max(subHi,v);
      }
      subMean/=15.;
    }
    if(uBackdrop>0.){
      vec2 b=(uv-vec2(fluid.x/aspect,-fluid.y)*uRefraction*bend*.5)*uSourceMap.xy+uSourceMap.zw;
      glow=(b.x<0.||b.y<0.||b.x>1.||b.y>1.)?vec3(0.):textureLod(uSource,b,uLod+3.).rgb*uBackdrop;
    }
  } else rgb=generated(sampleAt,aspect);
  float tone=transfer(dot(rgb,vec3(.2126,.7152,.0722)));
  // Shape sampling takes its tone from its parts, so the character's ink matches the cell's.
  if(subMean>=0.)tone=subMean;
  float flick=0.,trailFold=0.;
  // Reveal: under the spot the characters take the source's own colour and a little more ink.
  if(spot>0.)lift=spot*.22;
  if(uHoverMode==2){
    // Lantern: a soft light and its fading tail lift the characters they pass. Nothing moves the image.
    vec2 ap=vec2(aspect,1.),d=(uv-uLight.xy)*ap;
    float r2=uLightRadius*uLightRadius,glowL=uLight.z*exp(-dot(d,d)/r2);
    for(int i=0;i<12;i++){vec2 e=(uv-uTrail[i].xy)*ap;glowL+=uTrail[i].z*exp(-dot(e,e)/(r2*.55));}
    glowL=min(glowL,1.)*hs;
    float grain=fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.5453);
    lift=glowL*uLightGain*(.7+.6*grain);
    wake=glowL*.4;
    // A few letters at the light's rim step up the ramp and back, as if being retyped.
    flick=uFlicker*step(.9,fract(grain*13.7+floor(uClock*7.+grain*5.)*.37))*glowL*(1.-glowL)*4.;
  }
  if(uHoverMode==3){
    // Trail: the studio's ink field, as a 16-bit density. Sparse marks fill in, dense marks open up.
    vec4 ink=texture(uTrailMap,uv);
    float density=(ink.r*65280.+ink.g*255.)/65535.*uTrailAmount;
    float t=clamp(density/.38,0.,1.);
    trailFold=t*t*(3.-2.*t)*hs;
  }
  if(uFluidMode>.5&&uHoverMode==1){
    // Dark ground: any motion lights the characters. Lit ground: the flow lights one side of each eddy and opens the other.
    // A little cell-to-cell grain keeps the lit area a shimmer of letters rather than a solid block.
    float grain=fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.5453);
    lift=mix(abs(swirl)*.5+speed,swirl+speed*.35,smoothstep(.12,.55,tone))*(.65+.7*grain);
    wake=clamp(lift*1.6,0.,1.);
  }
  // The resting tone, before the pointer's response: a clear zone may quiet the one and keep part of the other.
  float calm=tone;
  tone=clamp(tone+lift,0.,1.);
  tone+=(1.-2.*tone)*trailFold;
  // Pulses: rings sent by the interface (field.pulse()), e.g. on a save or a notification.
  for(int i=0;i<4;i++){
    if(uPulse[i].w<=0.)continue;
    float dist=length((uv-uPulse[i].xy)*vec2(aspect,1.)),front=uPulse[i].z*.95;
    float ring=exp(-pow((dist-front)/.1,2.))*uPulse[i].w*exp(-uPulse[i].z*.85);
    tone=clamp(tone+ring*.85,0.,1.);
  }
  if(uTapOn>0.){
    // A surface tap: a signed lift (16 bits) and a glint, worked out on the CPU over the photo's own medium.
    vec4 tap=texture(uTapMap,uv);
    float lift=(tap.r*65280.+tap.g*255.)/65535.*2.-1.;
    tone=clamp(tone+(lift*1.25+tap.b)*uTapOn,0.,1.);
  }
  tone*=1.-uVignette*smoothstep(.35,1.05,length((uv-.5)*vec2(min(aspect,1.8),1.)*2.));
  if(uClearMapOn>0.)tone*=1.-uClearMapOn*smoothstep(0.,1.,keep);
  if(uClear.z>0.){
    // Clear zone: the field fades out around content so text above it stays readable.
    vec2 half_=uClear.zw*.5*vec2(aspect,1.),q=(uv-uClear.xy-uClear.zw*.5)*vec2(aspect,1.);
    float dz;
    if(uClearShape>.5){vec2 e=abs(q)-half_;dz=length(max(e,0.))+min(max(e.x,e.y),0.);}
    else dz=(length(q/max(half_,vec2(1e-4)))-1.)*min(half_.x,half_.y);
    float keepZone=smoothstep(0.,uClearFeather,dz);
    tone=calm*keepZone+(tone-calm)*mix(keepZone,1.,uClearPointer);
  }
  // Blend: a shade between two characters takes the upper one in the share of cells a 4x4 Bayer pattern gives it.
  float level=tone*(uCount-1.),upper=fract(level)>=.5?1.:0.;
  if(uBlend>.5&&tone>.02&&tone<.98){
    ivec2 q=ivec2(mod(gl_FragCoord.xy,4.));
    upper=fract(level)>(BAYER[q.y*4+q.x]+.5)/16.?1.:0.;
  }
  if(subMean>=0.&&uOrder<.5&&tone>.008){
    // Shape: among the characters near the cell's tone, the one whose ink in each part best matches the cell's parts after the
    // hovers' lift. Each glyph's ink is scaled to its place on the ramp, so shape decides among glyphs and the ramp keeps the tone.
    float n=uCount-1.,d=tone-subMean,best=1e9,c0=floor(tone*n+.5);
    upper=0.;
    level=c0;
    // A cell without an edge in it keeps the character its tone gives: shape only decides where there is shape to follow.
    if(subHi-subLo>=uShapeGate)for(int k=-6;k<=6;k++){
      float g=c0+float(k);
      if(abs(float(k))>uShapeWindow||g<1.||g>n)continue;
      float r=g/n,scale=r/max(texelFetch(uShapes,ivec2(15,int(g)),0).r,.004),e=0.;
      for(int i=0;i<15;i++){float q=clamp(sub[i]+d,0.,1.)-texelFetch(uShapes,ivec2(i,int(g)),0).r*scale;e+=q*q;}
      e=e/15.+uShapeTone*(tone-r)*(tone-r);
      if(e<best){best=e;level=g;}
    }
  }
  float index=min(uCount-1.,floor(level)+upper+(flick>.5&&tone>.02?1.:0.));
  if(uOrder>1.5){
    // Scatter order: each cell keeps one character picked from the charset by a hash of its place, and the tone sets how
    // strongly it shows rather than which character it is, so a field of letters brightens and fades like a lit screen.
    index=tone>.008?1.+min(uCount-2.,floor(hash(cell*.731+vec2(19.17,3.71))*(uCount-1.))):0.;
  } else if(uOrder>.5){
    // Text order: the charset after its blank is read in sequence along each row, each row a few letters on, so words stay
    // legible. Every letter is there; the tone sets how strongly it shows, so the words fade out toward the field's quiet edges.
    float n=max(1.,uCount-1.);
    index=tone>.015?1.+mod(cell.x+cell.y*(floor(n*.38)+1.),n):0.;
    if(uWordCount>.5&&tone>.015){
      // One word a row, repeated with a space between, rows taking the words in turn and each a few letters along.
      int k=int(mod(cell.y,uWordCount));
      vec2 word=uWords[0];
      for(int i=1;i<8;i++)if(i==k)word=uWords[i];
      float at=mod(cell.x+cell.y*3.,word.y+1.);
      index=at<word.y?word.x+at:0.;
    }
  }
  vec3 hue=rgb/max(max(rgb.r,rgb.g),max(rgb.b,.03));
  hue=mix(vec3(dot(hue,vec3(.2126,.7152,.0722))),hue,uSaturation);
  vec3 base=uRampCount>1.5?rampAt(tone):uInk;
  vec3 ink=mix(base*mix(1.,.3+.7*tone,uRampCount>1.5?0.:uShade),clamp(hue*(.38+.62*tone),0.,1.),uSourceColor);
  // Scatter, text and inlay carry the tone in the ink's strength, which the pixel pass reads back as opacity or tile shade.
  if(uOrder>1.5||(uOrder>.5&&uMark==0)||uMark==17)ink=mix(uInk,hue,uSourceColor)*tone;
  vec3 lifted=uHighlightAuto>.5?ink/max(max(ink.r,ink.g),max(ink.b,.06)):uHighlight;
  ink=mix(ink,lifted,wake*.7);
  if(spot>0.)ink=mix(ink,clamp(rgb/max(max(rgb.r,rgb.g),max(rgb.b,.08))*(.45+.55*tone),0.,1.),spot);
  float underAlpha=max(uBackground.a,min(1.,max(glow.r,max(glow.g,glow.b))));
  vec3 under=min(uBackground.rgb*uBackground.a+glow,vec3(underAlpha));
  // Glyphs keep their atlas index, exact in 8 bits; the other marks keep the tone, and empty where the charset is blank.
  outInk=vec4(ink,uMark==0||uMark==17?index/255.:uMark==1?(tone>.003?tone:0.):index>0.?max(tone,1./255.):0.);
  outUnder=vec4(under,underAlpha);
  // Highlights carry most of the light, as a lens blooms: the tone squared, so mid tones glow a little and shadows not at all.
  float lit=outInk.a>0.?tone*tone:0.;
  outGlow=vec4(ink*lit,lit);
}`)(e2), a2 = f(t);
        if (!a2) return n;
        const r = (e3, t2, n2, a3 = false) => {
          const r2 = e3.indexOf(t2);
          if (r2 < 0 || e3.indexOf(t2, r2 + 1) >= 0) throw new Error(`The cell pass lost its effect anchor: ${t2}`);
          return a3 ? e3.slice(0, r2) + n2 + e3.slice(r2) : e3.slice(0, r2 + t2.length) + n2 + e3.slice(r2 + t2.length);
        };
        let o = r(n, "void main(){", `${a2.declarations}
`, true);
        return o = r(o, "float aspect=uResolution.x/uResolution.y;", "\n  vec2 pointer=uFxPointer.xy;float pointerOn=uFxPointer.z,motion=uFxPointer.w,time=uFxTime;\n  vec3 fxInk=vec3(0.);float fxInkAmount=0.,fxGlyph=0.;"), o = r(o, "+drift;\n", `${a2.displace}
`), o = r(o, "  tone*=1.-uVignette*", `${a2.shade}
  tone=clamp(tone,0.,1.);
`, true), o = r(o, "+(flick>.5&&tone>.02?1.:0.));", "\n  if(tone>.008)index=clamp(index+floor(fxGlyph+.5),tone>.008?1.:0.,uCount-1.);"), o = r(o, "ink=mix(ink,lifted,wake*.7);", "\n  ink=mix(ink,clamp(fxInk,0.,1.),clamp(fxInkAmount,0.,1.));"), o;
      };
      g = "#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nuniform sampler2D uAtlas, uCells, uUnder;\nuniform vec2 uResolution, uCell, uPitch;\nuniform float uColumns, uDotScale, uSourceColor;\nuniform vec2 uDir;\nuniform int uMark;\n// Inlay accents: share of tiles, letter shuffle span, a seed that steps a few times a second, charset length.\nuniform vec4 uInlay;\n// Line marks: pitch in cell heights, weight, the share of cells that sparkle.\nuniform vec4 uLine;\nuniform vec4 uFade;\n// Finishing passes: bloom amount and radius in cells, scanlines, grain; chromatic split, curvature, time, rows per scanline pair.\nuniform vec4 uPost, uPost2;\nuniform sampler2D uGlow;\nout vec4 outColor;\nconst float BAYER[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);\nuniform vec3 uRamp[6];\nuniform float uRampCount;\n// The gradient map: the tone run through the ramp's stops, evenly spaced, faintest first.\nvec3 rampAt(float t){\n  float x=clamp(t,0.,1.)*(uRampCount-1.);\n  int i=int(min(floor(x),uRampCount-2.));\n  vec3 a=uRamp[0],b=uRamp[1];\n  for(int k=1;k<5;k++)if(k==i){a=uRamp[k];b=uRamp[k+1];}\n  return mix(a,b,clamp(x-float(i),0.,1.));\n}\n// The Studio's print defaults: roughness .35, seed 7, registration .2 and its coral second ink. The screen angle is uDir (-35deg).\nconst float ROUGH=.35,SEED=7.;\nconst vec3 SECOND=vec3(.925,.404,.322);\nfloat hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}\n// Coverage of a signed distance given in device pixels.\nfloat cover(float d){return clamp(.5-d,0.,1.);}\nfloat box(vec2 p,vec2 lo,vec2 hi){vec2 a=clamp(p-lo,0.,1.)*clamp(hi-p,0.,1.);return a.x*a.y;}\nfloat disc(vec2 p,vec2 c,float r){return r>.05?cover(length(p-c)-r):0.;}\nfloat ellipse(vec2 p,vec2 c,vec2 r,float a){vec2 d=p-c;d=vec2(cos(a)*d.x+sin(a)*d.y,-sin(a)*d.x+cos(a)*d.y);float k=length(d/r);return cover((k-1.)*min(r.x,r.y));}\n// World-anchored parallel cuts across direction d: period and width in cell heights, so lines run on from cell to cell.\nfloat cuts(vec2 w,vec2 d,float period,float width,float px){\n  if(width<=0.)return 0.;\n  float proj=dot(vec2(-d.y,d.x),w);\n  return cover((abs(fract(proj/period+.5)-.5)*period-width*.5)*px);\n}\n// Lays an ink over what is already down, multiplying where they overlap, as transparent inks do on paper.\nvoid lay(inout vec3 rgb,inout float a,vec3 c,float k){\n  float next=a+k*(1.-a);\n  rgb=next>0.?(rgb*a*(1.-k)+mix(c,rgb*c,a)*k)/next:c;\n  a=next;\n}\nvec4 drawAt(vec2 frag){\n  vec2 DIR=uDir;\n  // The pitch is the atlas cell, or a fractional one under cellFit 'fill', where each glyph sits centred in its stretched cell.\n  vec2 cell=floor(frag/uPitch);\n  vec4 ink=texelFetch(uCells,ivec2(cell),0),under=texelFetch(uUnder,ivec2(cell),0);\n  vec2 local=frag-cell*uPitch;\n  float coverage;\n  vec3 rgb=ink.rgb;\n  // Scatter and inlay: the cell's strength, read back from its ink, and the ink itself at full strength.\n  float strength=1.;\n  if(uFade.w>.5){\n    float top=max(rgb.r,max(rgb.g,rgb.b));\n    strength=uSourceColor>.5?top:clamp(top/max(max(uFade.r,max(uFade.g,uFade.b)),.004),0.,1.);\n    rgb=uSourceColor>.5?rgb/max(top,.004):uFade.rgb;\n  }\n  if(uMark==0||uMark==17){\n    float index=floor(ink.a*255.+.5);\n    // Inlay shuffle: every tiled cell takes a letter from the upper charset, traded for a neighbour a few times a second, so a\n    // tiled body flickers through its letters rather than banding by tone; the tile's shade still carries the tone.\n    float hs=hash(cell*.917+uInlay.z*1.37);\n    if(uMark==17&&uInlay.y>0.&&index>0.&&(index>=uInlay.w*.62||strength>=.2))index=clamp(max(index,ceil(uInlay.w*.62)+1.)+floor((hs-.5)*(2.*uInlay.y+1.)),ceil(uInlay.w*.62),uInlay.w-1.);\n    ivec2 tile=ivec2(int(mod(index,uColumns)),int(floor(index/uColumns)));\n    vec2 texel=floor(local-floor((uPitch-uCell)*.5));\n    coverage=all(greaterThanEqual(texel,vec2(0.)))&&all(lessThan(texel,uCell))?texelFetch(uAtlas,tile*ivec2(uCell)+ivec2(texel),0).a:0.;\n    if(uMark==17){\n      // Inlay: a gapped tile in the ink, lighter the denser the cell, with its character set into it in a darker shade. Faint\n      // cells keep only the character, so a shape's edge frays into specks; empty cells show a hairline grid.\n      vec2 p=local+.5;\n      float gap=max(1.,floor(min(uPitch.x,uPitch.y)*.08+.5));\n      float plate=index>0.?smoothstep(.2,.32,strength)*box(p,vec2(0.),uPitch-gap):0.;\n      // Tile and letter are the ink at two strengths over whatever ground lies below, so the inlay reads on light and dark pages:\n      // the tile strengthens with the tone and the letter is cut back toward the ground.\n      float face=(.18+.8*smoothstep(.05,.8,strength))*plate;\n      // With shuffle on, tiles also vary a little in shade, as worn inlay does.\n      if(uInlay.y>0.)face*=.8+.34*hs;\n      float speck=coverage*min(1.,strength*6.)*(1.-plate);\n      float grid=index>0.?0.:(1.-box(p,vec2(0.),uPitch-1.))*.035;\n      float a=mix(face,face*.22,coverage*plate)+speck;\n      // Accents: a few lit tiles carry a coloured letter, a tinted tile or a white glint, picked afresh with the seed.\n      float ha=hash(cell*1.31+uInlay.z*.71+vec2(7.3,1.9));\n      if(plate>0.&&ha<uInlay.x){\n        float pick=hash(cell+uInlay.z*2.11+vec2(3.1,8.7));\n        vec3 hue=pick<.16?vec3(.86,.27,.27):pick<.3?vec3(.92,.55,.2):pick<.42?vec3(.9,.78,.25):pick<.58?vec3(.35,.72,.38):pick<.72?vec3(.3,.72,.8):pick<.84?vec3(.32,.42,.92):vec3(.66,.42,.86);\n        float kind=ha/uInlay.x;\n        if(kind<.55){float k=coverage*plate;rgb=mix(rgb,hue,k);a=mix(a,1.,k);}\n        else if(kind<.88){rgb=mix(rgb,hue,.55);}\n        else{float k=coverage*plate;rgb=mix(rgb,vec3(1.),1.-k);a=mix(max(a,.96),face*.3,k);}\n      }\n      coverage=a>0.?a:grid;\n    } else coverage*=strength;\n  } else if(uMark==1){\n    // Halftone: dot area follows tone, so midtones read true; edges are antialiased to one device pixel.\n    float r=sqrt(ink.a)*min(uPitch.x,uPitch.y)*.5*uDotScale;\n    coverage=ink.a>.003?clamp(r-length(local-uPitch*.5)+.5,0.,1.):0.;\n  } else if(ink.a<=0.){\n    coverage=0.;\n  } else {\n    float tone=ink.a,side=min(uPitch.x,uPitch.y);\n    vec2 q=local/uPitch,c=uPitch*.5,p=local+.5;\n    // Tiles fade with the tone in one ink, as the Studio's do; in source colour the colour already carries it.\n    float fade=uSourceColor>.5?1.:tone,gap=max(.5,uPitch.x*.06),grain=hash(cell+SEED);\n    vec2 w=(cell+q)*uPitch/uPitch.y;\n    if(uMark==2)coverage=fade;\n    else if(uMark==3)coverage=box(p,vec2(0.),uPitch-gap)*fade;\n    else if(uMark==4){\n      // Lego: a gapped brick, lit from above, with a raised stud ringed by its shadow.\n      coverage=box(p,vec2(0.),uPitch-gap)*fade;\n      rgb*=1.06-.14*q.y;\n      float r=side*.28,d=length(local-c)-r,lit=clamp(dot(c-local,vec2(.6,.8))/r,-1.,1.);\n      rgb=mix(rgb,mix(rgb,vec3(1.),.2+.12*lit),cover(d));\n      rgb=mix(rgb,rgb*.72,cover(abs(d)-max(.5,side*.04)));\n    } else if(uMark==5){\n      // Voxel: an isometric cube; top, left and right faces at full, .72 and .42 strength.\n      float h=.5*abs(q.x-.5);\n      coverage=cover(-min(q.y-h,1.-h-q.y)*uPitch.y)*cover(-min(q.x,1.-q.x)*uPitch.x);\n      coverage*=mix(q.x<.5?.72:.42,1.,cover((q.y-(.5-h))*uPitch.y))*fade;\n    } else if(uMark==6){\n      // Disco: a gapped mirror tile, its upper facet catching light and its lower in shade.\n      coverage=box(p,vec2(0.),uPitch-gap)*fade;\n      rgb=q.y<.35?mix(rgb,vec3(1.),.1+grain*.25):q.y>.65?rgb*.75:rgb;\n    } else if(uMark==18){\n      // Tick: a printed glow. A smooth wash carries the light; over it every cell holds one short upright tick whose strength\n      // steps through four levels by a 4x4 ordered threshold, so the mid tones read as a crisp dither of ticks that brightens\n      // toward the light and melts into the wash at its core. With a ramp the wash runs through it and the ticks sit a step up.\n      ivec2 b=ivec2(mod(cell,4.));\n      float th=(BAYER[b.y*4+b.x]+.5)/16.;\n      float tw=max(1.,floor(uPitch.x*.28+.5)),tl=max(2.,floor(uPitch.y*.46+.5));\n      vec2 lo=floor(c-vec2(tw,tl)*.5);\n      float bar=box(p,lo,lo+vec2(tw,tl));\n      float lvl=clamp(floor(tone*4.+th)/4.,0.,1.);\n      float melt=1.-smoothstep(.7,.96,tone);\n      float at=bar*melt*(.42+.58*lvl);\n      bool ramped=uRampCount>1.5&&uSourceColor<.5;\n      float aw=ramped?pow(smoothstep(.08,.88,tone),1.4):tone*tone*.92;\n      vec3 W=ramped?rampAt(tone):rgb,T=ramped?rampAt(min(1.,lvl+.38)):rgb;\n      float a=at+aw*(1.-at);\n      rgb=a>0.?(T*at+W*aw*(1.-at))/a:W;\n      coverage=a;\n    } else if(uMark==19){\n      // Bayer: one gapped square a cell, on or off by a 4x4 ordered threshold at two strengths, so a picture steps through\n      // empty, half and full squares in the brand's tones, as pixel-dithered art does.\n      ivec2 b=ivec2(mod(cell,4.));\n      float th=(BAYER[b.y*4+b.x]+.5)/16.,g=max(1.,floor(min(uPitch.x,uPitch.y)*(1.-uDotScale)+.5));\n      float lvl=tone>.5+th*.5?1.:tone>th*.5?.5:0.;\n      // An empty cell keeps a small faint square, so the ground reads as a dot grid that the picture fills.\n      vec2 d=floor(c-max(1.,floor(min(uPitch.x,uPitch.y)*.3))*.5);\n      coverage=lvl>0.?box(p,vec2(0.),uPitch-g)*lvl:box(p,d,d+max(1.,floor(min(uPitch.x,uPitch.y)*.3)))*.35;\n    } else if(uMark==7){\n      // Dither: an ordered 4x4 Bayer screen at about five dots a cell, lit where the cell's tone passes the threshold.\n      ivec2 b=ivec2(mod(floor(frag/max(1.,floor(side/5.))),4.));\n      coverage=tone>(BAYER[b.y*4+b.x]+.5)/16.?1.:0.;\n    } else if(uMark==8){\n      // Hex: a flat-topped hexagon filling the cell.\n      vec2 h=abs((local-c)/(uPitch*.49));\n      coverage=cover(max(h.y-.866,h.x*.866+h.y*.5-.866)*side*.49)*fade;\n    } else if(uMark==9){\n      // LED: a round lamp with a soft halo and a specular glint, separated by an unlit matrix.\n      float r=side*.39,d=length(local-c);\n      coverage=max(cover(d-r),.3*exp(-pow(max(0.,d-r)/(side*.12),2.)))*fade;\n      rgb=mix(rgb,vec3(1.),.35*disc(local,uPitch*vec2(.43,.4),side*.11));\n    } else if(uMark==10){\n      // CMYK: the cell's hue separated into offset cyan, magenta and yellow dots, each sized by its share of the tone. The\n      // key screen carries the neutral share in the ink's own lightness, since a light ink on a dark page has no black.\n      float top=max(rgb.r,max(rgb.g,rgb.b)),low=min(rgb.r,min(rgb.g,rgb.b));\n      vec3 cmy=(top-rgb)/max(top,.001);\n      float a=0.;vec3 col=vec3(1.);\n      lay(col,a,vec3(top),disc(local,c,side*.48*sqrt(tone*low/max(top,.001))));\n      lay(col,a,vec3(0.,1.,1.),disc(local,uPitch*vec2(.36,.36),side*.48*sqrt(tone*cmy.x)));\n      lay(col,a,vec3(1.,0.,1.),disc(local,uPitch*vec2(.64,.36),side*.48*sqrt(tone*cmy.y)));\n      lay(col,a,vec3(1.,1.,0.),disc(local,uPitch*vec2(.5,.66),side*.48*sqrt(tone*cmy.z)));\n      rgb=col;coverage=a;\n    } else if(uMark==11||uMark==16){\n      // Stipple and pointillism: four jittered marks a cell, their size following the tone.\n      coverage=0.;vec3 col=rgb;\n      for(int m=0;m<4;m++){\n        vec2 o=vec2(float(m%2),float(m/2));\n        float j=hash(cell*2.+o+SEED),jy=hash(cell+o*11.+SEED+1.);\n        vec2 at=((o+.5)/2.+(vec2(j,jy)-.5)*ROUGH*.28)*uPitch;\n        float r=min(min(min(at.x,uPitch.x-at.x),min(at.y,uPitch.y-at.y)),side*min(.245,.21*sqrt(tone)*(1.-ROUGH*j*.35)));\n        float k=uMark==11?disc(local,at,r):ellipse(local,at,vec2(r,r*.64),j*3.14159);\n        if(uMark==16&&k>coverage)col=uSourceColor>.5?clamp(rgb+(j-.5)*ROUGH*.25*vec3(1.,-.4,-1.),0.,1.):rgb*(1.+(j-.5)*ROUGH*.5);\n        coverage=max(coverage,k);\n      }\n      rgb=col;\n    } else if(uMark==12||uMark==13){\n      // Engraving and crosshatch: parallel cuts whose weight follows the tone; crossings join only in the darker tones.\n      float cv=tone*(1.-ROUGH*grain*.3),px=uPitch.y,P=uLine.x,W=uLine.y*.72*P;\n      coverage=cuts(w,DIR,P,min(.94*P,W*cv),px);\n      if(uMark==13){\n        coverage=max(coverage,cuts(w,vec2(-DIR.y,DIR.x),P,min(.94*P,W*max(0.,cv*1.5-.3)),px)*step(.2,cv));\n        coverage=max(coverage,cuts(w,normalize(DIR+vec2(-DIR.y,DIR.x)),P,min(.94*P,W*max(0.,cv*2.-1.2)),px)*step(.6,cv));\n      }\n      // Sparkle: now and then a lit cell catches a small bright square, picked afresh a few times a second.\n      if(uLine.z>0.&&tone>.2&&hash(cell*1.7+uInlay.z*.53)<uLine.z){float sq=max(1.,floor(side*.3+.5));vec2 lo=floor(c-sq*.5);float k=box(p,lo,lo+sq);coverage=max(coverage,k);rgb=mix(rgb,vec3(1.),k*.6);}\n    } else if(uMark==14){\n      // Woodblock: broad carved bands in five stepped weights, their edges wavering along the grain.\n      float cv=ceil(tone*(1.-ROUGH*grain*.3)*5.)/5.,width=min(.94,.72*cv);\n      float proj=dot(vec2(-DIR.y,DIR.x),w),line=floor(proj+.5),along=dot(DIR,w);\n      float cut=sin(along*5.3+line*1.9+SEED)*.5+sin(along*13.1+line)*.25;\n      coverage=cover((abs(proj-line)-width*.5*(1.+ROUGH*cut*.5))*uPitch.y);\n    } else if(uMark==15){\n      // Risograph: two offset screens, the main ink and the coral second ink, misregistered along the screen angle.\n      float split=uSourceColor>.5?clamp(.5+(rgb.r-rgb.b)*.5,0.,1.):.5,r=side*min(.48,.44*sqrt(tone));\n      float a=0.;vec3 col=rgb;\n      lay(col,a,rgb,disc(local,c,r*sqrt(.35+(1.-split)*.65)));\n      lay(col,a,SECOND,disc(local,c+DIR*.2*.38*side,r*sqrt(.3+split*.7)*(1.-ROUGH*hash(cell+SEED+13.)*.3)));\n      rgb=col;coverage=a;\n    } else coverage=0.;\n  }\n  return vec4(rgb*coverage+under.rgb*(1.-coverage),coverage+under.a*(1.-coverage));\n}\nvoid main(){\n  vec2 frag=vec2(gl_FragCoord.x,uResolution.y-gl_FragCoord.y);\n  if(uPost2.y>0.){\n    // Curvature: the picture bows outward as on a tube, normalised so its corners stay near the frame; outside it is empty.\n    vec2 q=frag/uResolution-.5;\n    float k=uPost2.y*.5;\n    q=q*(1.+k*dot(q,q)*vec2(1.,1.))/(1.+k*.5);\n    frag=(q+.5)*uResolution;\n    if(frag.x<0.||frag.y<0.||frag.x>=uResolution.x||frag.y>=uResolution.y){outColor=vec4(0.);return;}\n  }\n  vec4 c=drawAt(frag);\n  if(uPost2.x>0.){\n    // Chromatic split: red and blue drawn a little apart, more toward the edges.\n    vec2 q=frag/uResolution-.5,d=q*dot(q,q)*uPost2.x*uResolution.y*.08+normalize(q+1e-5)*uPost2.x*1.5;\n    vec4 r=drawAt(clamp(frag+d,vec2(0.),uResolution-1.)),b=drawAt(clamp(frag-d,vec2(0.),uResolution-1.));\n    c=vec4(r.r,c.g,b.b,max(c.a,max(r.a,b.a)));\n  }\n  if(uPost.x>0.){\n    // Bloom: the cells' light, blurred through its mip chain at two radii, laid over in screen-like fashion.\n    vec2 uv=frag/uPitch/vec2(textureSize(uGlow,0));\n    float l=log2(max(uPost.y,.5));\n    vec3 g=textureLod(uGlow,uv,l).rgb*.55+textureLod(uGlow,uv,l+1.5).rgb*.45;\n    vec3 add=g*uPost.x;\n    c.rgb=c.rgb+add*(1.-c.rgb*.5);\n    c.a=max(c.a,min(1.,max(add.r,max(add.g,add.b))));\n  }\n  if(uPost.z>0.){\n    // Scanlines: two thin dark bands a text row, as on a tube.\n    float s=.5-.5*cos(frag.y*6.2831853*uPost2.w/uPitch.y);\n    c.rgb*=1.-uPost.z*.45*s;\n  }\n  if(uPost.w>0.){\n    // Film grain, new each frame, in the drawn light only so a transparent ground stays clear.\n    float n=hash(floor(frag)+fract(uPost2.z*7.13)*vec2(91.7,37.3))-.5;\n    c.rgb=clamp(c.rgb+n*uPost.w*.22*c.a,0.,1.);\n  }\n  outColor=c;\n}";
      v = /* @__PURE__ */ new Map();
      y = "#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nuniform vec2 uTexel;\nout vec4 outColor;\nvec2 here(){return gl_FragCoord.xy*uTexel;}\n";
      M = y + "\nuniform sampler2D uVelocity;\nuniform vec2 uFrom, uTo, uForce;\nuniform float uAspect, uRadius;\nfloat segment(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-8),0.,1.);return length(pa-ba*h);}\nvoid main(){\n  vec2 uv=here(),scale=vec2(uAspect,1.);\n  float d=segment(uv*scale,uFrom*scale,uTo*scale);\n  outColor=vec4(texture(uVelocity,uv).xy+uForce*exp(-d*d/(uRadius*uRadius)),0.,1.);\n}";
      w = y + "\nuniform sampler2D uVelocity;\nvoid main(){\n  vec2 uv=here();\n  float l=texture(uVelocity,uv-vec2(uTexel.x,0.)).y,r=texture(uVelocity,uv+vec2(uTexel.x,0.)).y;\n  float t=texture(uVelocity,uv+vec2(0.,uTexel.y)).x,b=texture(uVelocity,uv-vec2(0.,uTexel.y)).x;\n  outColor=vec4(.5*(r-l-t+b),0.,0.,1.);\n}";
      b = y + "\nuniform sampler2D uVelocity, uCurl;\nuniform float uStrength, uDt;\nvoid main(){\n  vec2 uv=here();\n  float l=texture(uCurl,uv-vec2(uTexel.x,0.)).x,r=texture(uCurl,uv+vec2(uTexel.x,0.)).x;\n  float t=texture(uCurl,uv+vec2(0.,uTexel.y)).x,b=texture(uCurl,uv-vec2(0.,uTexel.y)).x,c=texture(uCurl,uv).x;\n  vec2 force=.5*vec2(abs(t)-abs(b),abs(r)-abs(l));\n  force=force/(length(force)+1e-4)*uStrength*c;\n  force.y=-force.y;\n  outColor=vec4(clamp(texture(uVelocity,uv).xy+force*uDt,-1000.,1000.),0.,1.);\n}";
      E = y + "\nuniform sampler2D uVelocity;\nvoid main(){\n  vec2 uv=here(),c=texture(uVelocity,uv).xy;\n  float l=texture(uVelocity,uv-vec2(uTexel.x,0.)).x,r=texture(uVelocity,uv+vec2(uTexel.x,0.)).x;\n  float t=texture(uVelocity,uv+vec2(0.,uTexel.y)).y,b=texture(uVelocity,uv-vec2(0.,uTexel.y)).y;\n  if(uv.x-uTexel.x<0.)l=-c.x;\n  if(uv.x+uTexel.x>1.)r=-c.x;\n  if(uv.y+uTexel.y>1.)t=-c.y;\n  if(uv.y-uTexel.y<0.)b=-c.y;\n  outColor=vec4(.5*(r-l+t-b),0.,0.,1.);\n}";
      T = y + "\nuniform sampler2D uSource;\nuniform float uAmount;\nvoid main(){outColor=vec4(texture(uSource,here()).x*uAmount,0.,0.,1.);}";
      R = y + "\nuniform sampler2D uPressure, uDivergence;\nvoid main(){\n  vec2 uv=here();\n  float l=texture(uPressure,uv-vec2(uTexel.x,0.)).x,r=texture(uPressure,uv+vec2(uTexel.x,0.)).x;\n  float t=texture(uPressure,uv+vec2(0.,uTexel.y)).x,b=texture(uPressure,uv-vec2(0.,uTexel.y)).x;\n  outColor=vec4((l+r+b+t-texture(uDivergence,uv).x)*.25,0.,0.,1.);\n}";
      k = y + "\nuniform sampler2D uPressure, uVelocity;\nvoid main(){\n  vec2 uv=here();\n  float l=texture(uPressure,uv-vec2(uTexel.x,0.)).x,r=texture(uPressure,uv+vec2(uTexel.x,0.)).x;\n  float t=texture(uPressure,uv+vec2(0.,uTexel.y)).x,b=texture(uPressure,uv-vec2(0.,uTexel.y)).x;\n  outColor=vec4(texture(uVelocity,uv).xy-vec2(r-l,t-b),0.,1.);\n}";
      A = y + "\nuniform sampler2D uVelocity;\nuniform float uDt, uDissipation;\nvoid main(){\n  vec2 uv=here();\n  vec2 back=uv-uDt*texture(uVelocity,uv).xy*uTexel;\n  outColor=vec4(texture(uVelocity,back).xy/(1.+uDissipation*uDt),0.,1.);\n}";
      S = "#version 300 es\nprecision highp float;\nprecision highp int;\nuniform sampler2D uSource;\nuniform int uLevel;\nfloat lum(vec3 c){ return dot(c,vec3(.2126,.7152,.0722)); }\n";
      _ = `${S}
uniform ivec2 uSize;
out vec4 o;
void main(){
  int ring=max(1,int(floor(float(min(uSize.x,uSize.y))*.03+.5)));
  float clear=0.,sum=0.,square=0.,count=0.;
  for(int y=0;y<128;y++){
    if(y>=uSize.y)break;
    for(int x=0;x<128;x++){
      if(x>=uSize.x)break;
      vec4 c=texelFetch(uSource,ivec2(x,y),uLevel);
      if(c.a*255.<249.5)clear+=1.;
      if(x>=ring&&y>=ring&&x<uSize.x-ring&&y<uSize.y-ring)continue;
      float l=lum(c.rgb);sum+=l;square+=l*l;count+=1.;
    }
  }
  float ground=sum/max(1.,count);
  o=vec4(clear/float(uSize.x*uSize.y),ground,sqrt(max(0.,square/max(1.,count)-ground*ground)),1.);
}`;
      L = `${S}
uniform sampler2D uStats;
out vec4 o;
void main(){
  vec4 stats=texelFetch(uStats,ivec2(0),0);
  vec4 c=texelFetch(uSource,ivec2(gl_FragCoord.xy),uLevel);
  if(stats.x>.01){o=vec4(0.,0.,0.,c.a);return;}
  if(stats.z>=.07){o=vec4(1.,0.,0.,1.);return;}
  float t=clamp((abs(lum(c.rgb)-stats.y)-.035)/.12,0.,1.);
  o=vec4(0.,0.,0.,t*t*(3.-2.*t));
}`;
      P = /* @__PURE__ */ new WeakMap();
      C = /* @__PURE__ */ new Set();
      D = /* @__PURE__ */ new Set();
      U = 0;
      I = 0;
      B = null;
      N = 120;
      O = new Float64Array(N);
      G = 0;
      X = (e2 = G) => {
        const t = Math.min(e2, G), n = new Array(t);
        for (let e3 = 0; e3 < t; e3++) n[e3] = O[(H - t + e3) % N];
        return n;
      };
      q = 0;
      H = 0;
      z = 1;
      W = 0;
      V = 0;
      $ = () => z;
      Q = 1e3 / 60;
      J = -1 / 0;
      ee = /* @__PURE__ */ new Set();
      te = /* @__PURE__ */ new Set();
      ne = /* @__PURE__ */ new Set();
      ae = /* @__PURE__ */ new Set();
      re = /* @__PURE__ */ new Set();
      oe = false;
      ie = null;
      le = null;
      se = null;
      ce = null;
      ue = (e2) => {
        let t = null;
        for (const n of ee) {
          if (n.target === window) {
            (!n.near || n.near() || n.inside) && n.move(e2);
            continue;
          }
          t ?? (t = e2.composedPath());
          t.includes(n.target) ? (n.inside = true, n.move(e2)) : n.inside && (n.inside = false, n.leave());
        }
      };
      he = () => {
        for (const e2 of ee) e2.inside = false, e2.leave();
      };
      fe = () => {
        for (const e2 of [...te]) e2();
      };
      de = () => {
        for (const e2 of [...ne]) e2();
      };
      me = () => {
        for (const e2 of [...ae]) e2();
      };
      pe = (e2) => {
        for (const t of [...re]) t(e2);
      };
      ve = (e2, t) => (e2.add(t), ge(), () => {
        e2.delete(t) && ge();
      });
      ye = (e2) => ve(te, e2);
      Me = (e2) => ve(ne, e2);
      we = (e2) => ve(ae, e2);
      be = /* @__PURE__ */ new Map();
      Ee = null;
      Te = /* @__PURE__ */ new Map();
      Re = (e2) => (t) => {
        for (const n of t) for (const t2 of [...e2.get(n.target) ?? []]) t2(n);
      };
      ke = (e2, t, n) => {
        const a2 = e2.get(t);
        return a2 ? (a2.add(n), false) : (e2.set(t, /* @__PURE__ */ new Set([n])), true);
      };
      Ae = (e2, t, n) => {
        const a2 = e2.get(t);
        return !(!a2?.delete(n) || a2.size) && (e2.delete(t), true);
      };
      _e = /* @__PURE__ */ new WeakMap();
      Pe = 268435456;
      Ce = [1, 0.85, 0.7, 0.58, 0.5];
      De = class {
        constructor(e2, t) {
          this.gl = e2, this.onChange = t, this.level = 0, this.overloaded = false, this.queries = [], this.open = null, this.drew = false, this.gpuMs = [], this.cpuMs = [], this.changedAt = 0, this.checkedAt = -1 / 0, this.frameNo = 0, this.timer = e2.getExtension("EXT_disjoint_timer_query_webgl2");
        }
        begin() {
          if (!this.drew && (this.drew = true, this.timer && !this.open && this.queries.length < 4 && !(7 & this.frameNo++))) {
            const e2 = this.gl.createQuery();
            e2 && (this.gl.beginQuery(this.timer.TIME_ELAPSED_EXT, e2), this.open = e2);
          }
        }
        end(e2, t) {
          const n = this.gl, a2 = this.timer;
          if (this.drew && (this.cpuMs.push(t), this.cpuMs.length > 60 && this.cpuMs.shift(), a2 && this.open && (n.endQuery(a2.TIME_ELAPSED_EXT), this.queries.push({ query: this.open, frame: e2 }), this.open = null)), this.drew = false, a2 && this.queries.length && n.getQueryParameter(this.queries[0].query, n.QUERY_RESULT_AVAILABLE)) {
            const e3 = n.getParameter(a2.GPU_DISJOINT_EXT);
            for (; this.queries.length && n.getQueryParameter(this.queries[0].query, n.QUERY_RESULT_AVAILABLE); ) {
              const { query: t2 } = this.queries.shift();
              e3 || (this.gpuMs.push(n.getQueryParameter(t2, n.QUERY_RESULT) / 1e6), this.gpuMs.length > 60 && this.gpuMs.shift()), n.deleteQuery(t2);
            }
          }
          this.adapt(e2);
        }
        skip() {
          this.drew = false;
        }
        reset() {
          this.queries = [], this.open = null, this.gpuMs = [], this.cpuMs = [];
        }
        adapt(e2) {
          if (e2 - this.checkedAt < 250) return;
          this.checkedAt = e2;
          const t = Z(), n = this.gpuMs.length >= 5 && Math.min(...this.gpuMs.slice(-5)) > 1.5 * t, a2 = this.gpuMs.length >= 10 || n ? this.gpuMs : null;
          let r;
          if (a2) r = a2.slice().sort((e3, t2) => e3 - t2)[Math.floor(0.75 * a2.length)] / t;
          else {
            if (G < 30 || this.cpuMs.length < 10) return;
            const e3 = X(30).sort((e4, t2) => e4 - t2), n2 = this.cpuMs.slice().sort((e4, t2) => e4 - t2)[this.cpuMs.length >> 1];
            r = e3[Math.floor(0.75 * e3.length)] / t > 1.6 && n2 < 0.5 * t ? 1 : 0.5;
          }
          if (this.overloaded = r > 0.8 && this.atMinimum, e2 - this.changedAt < (r > 0.8 ? 800 : 4e3)) return;
          let o = this.level;
          r > 2 ? o = Ce.length - 1 : r > 0.8 && o < Ce.length - 1 ? o++ : r < 0.3 && o > 0 && o--, o !== this.level && (this.level = o, this.changedAt = e2, this.gpuMs = [], this.cpuMs = [], this.onChange());
        }
        get scale() {
          return Ce[this.level];
        }
        get atMinimum() {
          return this.level === Ce.length - 1;
        }
      };
      Ue = class {
        constructor() {
          this.lost = false, this.programs = /* @__PURE__ */ new Map(), this.atlases = /* @__PURE__ */ new Map(), this.vertex = null, this.vao = null, this.clients = /* @__PURE__ */ new Set(), this.parallel = null, this.lostTimer = 0, this.renderer = "", this.forgetState = () => {
          }, this.onLost = (e2) => {
            e2.preventDefault(), this.lost = true, this.forgetState(), this.reset();
            for (const e3 of [...this.clients]) e3.lost();
            clearTimeout(this.lostTimer), this.lostTimer = setTimeout(() => {
              if (this.lost) {
                this.canvas.removeEventListener?.("webglcontextlost", this.onLost), this.canvas.removeEventListener?.("webglcontextrestored", this.onRestored);
                try {
                  this.create();
                } catch {
                  return;
                }
                this.restored();
              }
            }, 1e3);
          }, this.onRestored = () => {
            clearTimeout(this.lostTimer), this.lost = false, this.forgetState(), this.restored();
          }, this.idleTimer = 0, this.create();
        }
        create() {
          let e2 = null, t = null;
          const n = { alpha: true, antialias: false, depth: false, stencil: false, premultipliedAlpha: true, preserveDrawingBuffer: true, powerPreference: "high-performance" };
          if ("undefined" != typeof document && (e2 = document.createElement("canvas"), t = e2.getContext("webgl2", n)), !t && "function" == typeof OffscreenCanvas) try {
            e2 = new OffscreenCanvas(1, 1), t = e2.getContext("webgl2", n);
          } catch {
            t = null;
          }
          if (!t || !e2) throw new Error("WebGL2 is not available for the glyph field.");
          this.canvas = e2, this.gl = t, this.forgetState = Le(t), this.lost = false, e2.width = e2.height = 1, this.parallel = t.getExtension("KHR_parallel_shader_compile");
          const a2 = this.frames?.level ?? 0;
          this.frames = new De(t, () => {
            for (const e3 of [...this.clients]) e3.rescale();
          }), this.frames.level = a2;
          const r = t.getExtension("WEBGL_debug_renderer_info");
          this.renderer = String(t.getParameter(r ? r.UNMASKED_RENDERER_WEBGL : t.RENDERER) ?? ""), e2.addEventListener?.("webglcontextlost", this.onLost), e2.addEventListener?.("webglcontextrestored", this.onRestored);
          const o = !t.getExtension("EXT_color_buffer_float") && !t.getExtension("EXT_color_buffer_half_float");
          this.program(p(o)), this.program(x(0));
        }
        restored() {
          for (const e2 of [...this.clients]) e2.restored();
        }
        reset() {
          this.programs.clear(), this.atlases.clear(), this.vertex = null, this.vao = null, this.frames.reset();
        }
        join(e2) {
          this.clients.add(e2), clearTimeout(this.idleTimer);
        }
        leave(e2) {
          this.clients.delete(e2), this.clients.size ? this.fit() : (this.lost || (this.canvas.width = this.canvas.height = 1, this.frames.level = 0), clearTimeout(this.idleTimer), this.idleTimer = setTimeout(() => {
            this.clients.size || this.dispose();
          }, 3e3));
        }
        dispose() {
          if (clearTimeout(this.lostTimer), this.canvas.removeEventListener?.("webglcontextlost", this.onLost), this.canvas.removeEventListener?.("webglcontextrestored", this.onRestored), !this.lost) try {
            this.gl.getExtension("WEBGL_lose_context")?.loseContext();
          } catch {
          }
          this.reset(), Ie === this && (Ie = null);
        }
        program(e2) {
          const t = this.programs.get(e2);
          if (t) return t;
          const n = this.gl, a2 = (e3, t2) => {
            const a3 = n.createShader(e3);
            return n.shaderSource(a3, t2), n.compileShader(a3), a3;
          };
          this.vertex ?? (this.vertex = a2(n.VERTEX_SHADER, "#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}"));
          const r = n.createProgram(), o = a2(n.FRAGMENT_SHADER, e2);
          n.attachShader(r, this.vertex), n.attachShader(r, o), n.linkProgram(r);
          const i3 = { program: r, locations: null, fragment: o };
          return this.programs.set(e2, i3), i3;
        }
        linked(e2, t = false) {
          if (e2.locations) return true;
          const n = this.gl;
          if (!t && this.parallel && !n.getProgramParameter(e2.program, this.parallel.COMPLETION_STATUS_KHR)) return false;
          if (!n.getProgramParameter(e2.program, n.LINK_STATUS)) {
            if (n.isContextLost()) return false;
            throw new Error(e2.fragment && n.getShaderInfoLog(e2.fragment) || n.getProgramInfoLog(e2.program) || "Glyph field program failed to link.");
          }
          const a2 = {};
          for (let t2 = n.getProgramParameter(e2.program, n.ACTIVE_UNIFORMS) - 1; t2 >= 0; t2--) {
            const r = n.getActiveUniform(e2.program, t2).name.replace(/\[0\]$/, "");
            a2[r] = n.getUniformLocation(e2.program, r);
          }
          return e2.locations = a2, true;
        }
        get canCompileInParallel() {
          return !!this.parallel;
        }
        vertexArray() {
          return this.vao ?? (this.vao = this.gl.createVertexArray());
        }
        atlas(e2, t, n) {
          let a2 = this.atlases.get(e2);
          if (a2) a2.refs || (this.atlases.delete(e2), this.atlases.set(e2, a2));
          else {
            const n2 = this.gl, r = n2.createTexture();
            n2.bindTexture(n2.TEXTURE_2D, r);
            for (const [e3, t2] of [[n2.TEXTURE_MIN_FILTER, n2.NEAREST], [n2.TEXTURE_MAG_FILTER, n2.NEAREST], [n2.TEXTURE_WRAP_S, n2.CLAMP_TO_EDGE], [n2.TEXTURE_WRAP_T, n2.CLAMP_TO_EDGE]]) n2.texParameteri(n2.TEXTURE_2D, e3, t2);
            a2 = { key: e2, texture: r, refs: 0, final: false, users: /* @__PURE__ */ new Set(), bytes: 0 }, this.atlases.set(e2, a2), this.paintAtlas(a2, t);
          }
          return a2.refs++, a2.users.add(n), a2;
        }
        hasAtlas(e2) {
          return this.atlases.has(e2);
        }
        paintAtlas(e2, t) {
          const n = this.gl, { image: a2, final: r } = t();
          n.bindTexture(n.TEXTURE_2D, e2.texture), n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false), n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, false), n.texImage2D(n.TEXTURE_2D, 0, n.RGBA8, n.RGBA, n.UNSIGNED_BYTE, a2), e2.bytes = a2.width * a2.height * 4, e2.final = r;
          for (const t2 of [...e2.users]) t2();
        }
        releaseAtlas(e2, t) {
          e2 && e2.users.delete(t) && (--e2.refs > 0 || this.evictAtlases());
        }
        evictAtlases() {
          const e2 = [...this.atlases.values()].filter((e3) => !e3.refs);
          let t = e2.length - 32;
          for (const n of e2) {
            if (t <= 0 && !this.overBudget) break;
            t--, this.atlases.delete(n.key), this.lost || this.gl.deleteTexture(n.texture);
          }
        }
        fit() {
          if (this.lost) return;
          let e2 = 1, t = 1;
          for (const n2 of this.clients) {
            const [a3, r] = n2.size();
            e2 = Math.max(e2, a3), t = Math.max(t, r);
          }
          const n = this.canvas, a2 = (e3) => 256 * Math.ceil(e3 / 256);
          n.width * n.height > a2(e2) * a2(t) * 2 && (n.width = a2(e2), n.height = a2(t));
        }
        get bytes() {
          let e2 = this.canvas.width * this.canvas.height * 4 * 2;
          for (const t of this.clients) e2 += t.bytes();
          for (const t of this.atlases.values()) e2 += t.bytes;
          return e2;
        }
        get overBudget() {
          return this.bytes > Pe;
        }
        get roomy() {
          return this.bytes < 2281701376e-1;
        }
        begin(e2, t) {
          const n = this.canvas;
          if (n.width < e2 || n.height < t) {
            const a2 = (e3) => 256 * Math.ceil(e3 / 256);
            n.width = Math.max(n.width, a2(e2)), n.height = Math.max(n.height, a2(t));
          }
          this.frames.begin();
        }
        present(e2, t, n) {
          e2.globalCompositeOperation = "copy", e2.imageSmoothingEnabled = false, e2.drawImage(this.canvas, 0, this.canvas.height - n, t, n, 0, 0, t, n);
        }
        endFrame(e2) {
          this.lost ? this.frames.skip() : this.frames.end(e2, performance.now() - I);
        }
        get level() {
          return this.frames.level;
        }
        get overloaded() {
          return this.frames.overloaded;
        }
        get scale() {
          return this.frames.scale;
        }
        get atMinimum() {
          return this.frames.atMinimum;
        }
      };
      Ie = null;
      Be = false;
      Oe = () => Ie;
      Ge = /* @__PURE__ */ new WeakSet();
      Xe = (e2) => Ge.has(e2);
      qe = /^[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe4f\uff00-\uff60\uffe0-\uffe6]|^[\u{20000}-\u{3fffd}]/u;
      He = (e2) => qe.test(e2);
      ze = class {
        constructor(e2, t, n) {
          this.previous = null, this.peak = 0, this.width = e2, this.height = t, this.span = n ?? Math.min(e2, t);
          const a2 = e2 * t;
          this.pixels = new Uint8Array(4 * a2), this.signal = new Float32Array(a2), this.offsetX = new Float32Array(a2), this.offsetY = new Float32Array(a2), this.driftX = new Float32Array(a2), this.driftY = new Float32Array(a2), this.u = new Float32Array(a2), this.v = new Float32Array(a2), this.ink = new Float32Array(a2), this.a = new Float32Array(a2), this.b = new Float32Array(a2), this.c = new Float32Array(a2), this.pressure = new Float32Array(a2), this.pressureNext = new Float32Array(a2), this.divergence = new Float32Array(a2), this.curl = new Float32Array(a2);
        }
        get active() {
          return this.peak > 2e-4;
        }
        clear() {
          for (const e2 of [this.u, this.v, this.ink, this.a, this.b, this.c, this.pressure, this.pressureNext, this.divergence, this.curl, this.signal, this.pixels, this.offsetX, this.offsetY, this.driftX, this.driftY]) e2.fill(0);
          this.previous = null, this.peak = 0;
        }
        leave() {
          this.previous = null;
        }
        move(e2, t, n, a2 = performance.now()) {
          if (!Number.isFinite(e2 + t + n + a2)) return;
          e2 = Math.max(0, Math.min(1, e2)), t = Math.max(0, Math.min(1, t)), n = Math.max(0.1, Math.min(1, n));
          const r = this.previous;
          if (this.previous = { x: e2, y: t, time: a2 }, !r) return;
          const o = (e2 - r.x) * (this.width - 1), i3 = (t - r.y) * (this.height - 1), l = Math.hypot(o, i3);
          if (l < 1e-3) return;
          const s2 = this.span, c3 = a2 > r.time ? Math.max(1 / 240, (a2 - r.time) / 1e3) : 1 / 60, u4 = Math.min(12, l / s2 / c3), h3 = 1 - Math.exp(-u4 / 2.2), f4 = s2 * (0.022 + 0.075 * n) * (0.65 + 0.95 * h3), d3 = Math.min(128, Math.max(1, Math.ceil(l / (0.4 * f4)))), m4 = l / f4 * (0.32 + 0.22 * h3) / d3, p4 = o / l, g4 = i3 / l, v5 = -g4, x5 = p4, y6 = l * (2 + 18 * h3) / d3;
          for (let n2 = 0; n2 < d3; n2++) {
            const a3 = (n2 + 0.5) / d3, o2 = (r.x + (e2 - r.x) * a3) * (this.width - 1), i4 = (r.y + (t - r.y) * a3) * (this.height - 1), l2 = Math.max(1, Math.floor(o2 - 3 * f4)), s3 = Math.min(this.width - 2, Math.ceil(o2 + 3 * f4)), c4 = Math.max(1, Math.floor(i4 - 3 * f4)), u5 = Math.min(this.height - 2, Math.ceil(i4 + 3 * f4));
            for (let e3 = c4; e3 <= u5; e3++) for (let t2 = l2; t2 <= s3; t2++) {
              const n3 = ((t2 - o2) * p4 + (e3 - i4) * g4) / f4, a4 = ((t2 - o2) * v5 + (e3 - i4) * x5) / f4, r2 = Math.exp(-n3 * n3 * 0.65 - a4 * a4 * 1.7), l3 = e3 * this.width + t2;
              this.ink[l3] = 1 - (1 - this.ink[l3]) * Math.exp(-r2 * m4);
              const s4 = 1 - a4 * a4 * 0.55, c5 = n3 * a4 * 0.7;
              this.u[l3] = Math.max(-80, Math.min(80, this.u[l3] + (p4 * s4 + v5 * c5) * r2 * y6)), this.v[l3] = Math.max(-80, Math.min(80, this.v[l3] + (g4 * s4 + x5 * c5) * r2 * y6));
            }
          }
          this.peak = 1;
        }
        read(e2, t, n) {
          const a2 = 0 | (t = Math.max(0.5, Math.min(this.width - 1.5, t))), r = 0 | (n = Math.max(0.5, Math.min(this.height - 1.5, n))), o = t - a2, i3 = n - r, l = r * this.width + a2;
          return (e2[l] * (1 - o) + e2[l + 1] * o) * (1 - i3) + (e2[l + this.width] * (1 - o) + e2[l + this.width + 1] * o) * i3;
        }
        sample(e2, t) {
          return this.read(this.signal, e2 * (this.width - 1), t * (this.height - 1));
        }
        displacement(e2, t, n) {
          n[0] = this.read(this.offsetX, e2 * (this.width - 1), t * (this.height - 1)), n[1] = this.read(this.offsetY, e2 * (this.width - 1), t * (this.height - 1));
        }
        step(e2) {
          if (!this.active || !Number.isFinite(e2)) return;
          let t = Math.max(0, Math.min(0.05, e2));
          const n = this.width, a2 = this.height;
          for (; t > 1e-7; ) {
            const e3 = Math.min(1 / 60, t);
            t -= e3;
            const r = Math.exp(-1.9 * e3), o = Math.exp(-3.2 * e3);
            for (let t2 = 1; t2 < a2 - 1; t2++) for (let i4 = 1; i4 < n - 1; i4++) {
              const l = t2 * n + i4, s2 = Math.max(0.5, Math.min(n - 1.5, i4 - this.u[l] * e3)), c3 = Math.max(0.5, Math.min(a2 - 1.5, t2 - this.v[l] * e3)), u4 = 0 | s2, h3 = 0 | c3, f4 = s2 - u4, d3 = c3 - h3, m4 = h3 * n + u4, p4 = (1 - f4) * (1 - d3), g4 = f4 * (1 - d3), v5 = (1 - f4) * d3, x5 = f4 * d3;
              this.a[l] = (this.u[m4] * p4 + this.u[m4 + 1] * g4 + this.u[m4 + n] * v5 + this.u[m4 + n + 1] * x5) * r, this.b[l] = (this.v[m4] * p4 + this.v[m4 + 1] * g4 + this.v[m4 + n] * v5 + this.v[m4 + n + 1] * x5) * r, this.c[l] = (this.ink[m4] * p4 + this.ink[m4 + 1] * g4 + this.ink[m4 + n] * v5 + this.ink[m4 + n + 1] * x5) * o;
            }
            [this.u, this.a] = [this.a, this.u], [this.v, this.b] = [this.b, this.v], [this.ink, this.c] = [this.c, this.ink];
            for (let e4 = 1; e4 < a2 - 1; e4++) for (let t2 = 1; t2 < n - 1; t2++) {
              const a3 = e4 * n + t2;
              this.curl[a3] = 0.5 * (this.v[a3 + 1] - this.v[a3 - 1] - this.u[a3 + n] + this.u[a3 - n]);
            }
            for (let t2 = 1; t2 < a2 - 1; t2++) for (let a3 = 1; a3 < n - 1; a3++) {
              const r2 = t2 * n + a3, o2 = Math.abs(this.curl[r2 + 1]) - Math.abs(this.curl[r2 - 1]), i4 = Math.abs(this.curl[r2 + n]) - Math.abs(this.curl[r2 - n]), l = Math.hypot(o2, i4) + 1e-4, s2 = this.curl[r2] * e3 * 10, c3 = Math.hypot(this.u[r2], this.v[r2]);
              this.u[r2] += i4 / l * s2, this.v[r2] -= o2 / l * s2;
              const u4 = Math.min(1, c3 / (Math.hypot(this.u[r2], this.v[r2]) + 1e-6));
              this.u[r2] *= u4, this.v[r2] *= u4, this.divergence[r2] = -0.5 * (this.u[r2 + 1] - this.u[r2 - 1] + this.v[r2 + n] - this.v[r2 - n]);
            }
            this.pressure.fill(0);
            for (let e4 = 0; e4 < 4; e4++) {
              for (let e5 = 1; e5 < a2 - 1; e5++) for (let t2 = 1; t2 < n - 1; t2++) {
                const a3 = e5 * n + t2;
                this.pressureNext[a3] = 0.25 * (this.divergence[a3] + this.pressure[a3 - 1] + this.pressure[a3 + 1] + this.pressure[a3 - n] + this.pressure[a3 + n]);
              }
              [this.pressure, this.pressureNext] = [this.pressureNext, this.pressure];
            }
            let i3 = 0;
            for (let t2 = 1; t2 < a2 - 1; t2++) for (let a3 = 1; a3 < n - 1; a3++) {
              const r2 = t2 * n + a3;
              this.u[r2] = Math.max(-80, Math.min(80, this.u[r2] - 0.5 * (this.pressure[r2 + 1] - this.pressure[r2 - 1]))), this.v[r2] = Math.max(-80, Math.min(80, this.v[r2] - 0.5 * (this.pressure[r2 + n] - this.pressure[r2 - n]))), this.driftX[r2] += (3.6 * this.u[r2] - 58 * this.offsetX[r2] - 12 * this.driftX[r2]) * e3, this.driftY[r2] += (3.6 * this.v[r2] - 58 * this.offsetY[r2] - 12 * this.driftY[r2]) * e3, this.offsetX[r2] = Math.max(-2, Math.min(2, this.offsetX[r2] + this.driftX[r2] * e3)), this.offsetY[r2] = Math.max(-2, Math.min(2, this.offsetY[r2] + this.driftY[r2] * e3)), this.signal[r2] = 1 - Math.exp(0.06 * -Math.hypot(this.u[r2], this.v[r2]) - 0.16 * this.ink[r2]), i3 = Math.max(i3, this.signal[r2]);
            }
            this.peak = i3;
          }
          if (this.active) for (let e3 = 0; e3 < this.ink.length; e3++) {
            const t2 = Math.round(65535 * Math.min(1, this.signal[e3]));
            this.pixels[4 * e3] = t2 >>> 8, this.pixels[4 * e3 + 1] = 255 & t2, this.pixels[4 * e3 + 2] = Math.round(128 + 63.5 * this.offsetX[e3]), this.pixels[4 * e3 + 3] = Math.round(128 + 63.5 * this.offsetY[e3]);
          }
          else this.clear();
        }
      };
      Ve = new Float32Array(0);
      $e = 11;
      Ye = (e2) => Math.max(0, Math.min(1, e2));
      Ke = (e2, t, n) => {
        const a2 = Ye((n - e2) / (t - e2));
        return a2 * a2 * (3 - 2 * a2);
      };
      Je = class {
        constructor(e2) {
          this.n = e2, this.arrays = [], this.next = 0;
        }
        take(e2) {
          this.next === this.arrays.length && this.arrays.push(new Float32Array(this.n));
          const t = this.arrays[this.next++];
          return e2 ? t.set(e2) : t.fill(0), t;
        }
        reset() {
          this.next = 0;
        }
      };
      Ze = null;
      it = (e2, t, n) => {
        const a2 = Math.max(0, Math.min(1, (n - e2) / (t - e2)));
        return a2 * a2 * (3 - 2 * a2);
      };
      lt = class {
        constructor(e2, t) {
          this.base = 40, this.mass = 0, this.calm = 0, this.drift = [0, 0], this.fade = 3, this.age = 0, this.peak = 0, this.front = 0, this.live = false, this.bins = new Uint32Array(64), this.spare = new Float32Array(0), this.cols = Math.max(3, 0 | e2), this.rows = Math.max(3, 0 | t);
          const n = this.cols * this.rows;
          this.h = new Float32Array(n), this.p = new Float32Array(n), this.speed = new Float32Array(n).fill(1), this.damp = new Float32Array(n).fill(1), this.wall = new Float32Array(n), this.trace = new Float32Array(n);
        }
        clear() {
          this.h.fill(0), this.p.fill(0), this.trace.fill(0), this.live = false, this.peak = 0;
        }
        drop(e2, t, n = 1, a2 = 3) {
          const { cols: r, rows: o, h: i3, p: l } = this, s2 = Math.max(1, a2), c3 = Math.ceil(3 * s2);
          for (let a3 = Math.max(1, Math.floor(t - c3)); a3 < Math.min(o - 1, Math.ceil(t + c3)); a3++) for (let o2 = Math.max(1, Math.floor(e2 - c3)); o2 < Math.min(r - 1, Math.ceil(e2 + c3)); o2++) {
            const c4 = o2 - e2, u4 = a3 - t, h3 = (c4 * c4 + u4 * u4) / (s2 * s2), f4 = n * (1 - h3) * Math.exp(-h3), d3 = a3 * r + o2;
            i3[d3] += f4, l[d3] += f4;
          }
          this.age = 0, this.live = true, this.peak = Math.max(this.peak, n), this.front = Math.max(this.front, n);
        }
        step(e2, t = 1) {
          if (!(this.live && e2 > 0)) return this.live;
          e2 = Math.min(0.05, e2), this.age += e2;
          const { cols: n, rows: a2, speed: r, damp: o, wall: i3, trace: l } = this, s2 = Math.max(0, this.base * t);
          let c3 = 0;
          for (let e3 = 0; e3 < r.length; e3++) r[e3] > c3 && (c3 = r[e3]);
          const u4 = Math.max(1, Math.min(8, Math.ceil(s2 * e2 * Math.sqrt(c3) / 0.6))), h3 = this.calm, f4 = e2 / u4, d3 = s2 * f4 * (s2 * f4), m4 = this.mass * f4 * f4;
          let p4 = this.h, g4 = this.p;
          for (let e3 = 0; e3 < u4; e3++) {
            for (let e5 = 1; e5 < a2 - 1; e5++) for (let t2 = 1, a3 = e5 * n + 1; t2 < n - 1; t2++, a3++) {
              const e6 = p4[a3], t3 = p4[a3 - 1] + p4[a3 + 1] + p4[a3 - n] + p4[a3 + n] - 4 * e6, s3 = l[a3], c4 = s3 > 0.02 ? Math.max(0, 1 - Math.abs(e6) / s3) : 0, u5 = h3 * c4 * c4 * f4, v6 = 1 - Math.min(0.5, o[a3] * f4 + u5);
              g4[a3] = (e6 + (e6 - g4[a3]) * v6 + d3 * r[a3] * t3 - m4 * e6) * (1 - i3[a3]) * (1 - Math.min(0.5, 0.5 * u5));
            }
            const e4 = p4;
            p4 = g4, g4 = e4;
          }
          this.h = p4, this.p = g4;
          const v5 = this.drift[0] * e2, x5 = this.drift[1] * e2;
          (v5 || x5) && (this.carry(p4, v5, x5), this.carry(g4, v5, x5));
          for (let e3 = 0; e3 < n; e3++) p4[e3] = 0.5 * p4[n + e3], p4[(a2 - 1) * n + e3] = 0.5 * p4[(a2 - 2) * n + e3];
          for (let e3 = 0; e3 < a2; e3++) p4[e3 * n] = 0.5 * p4[e3 * n + 1], p4[e3 * n + n - 1] = 0.5 * p4[e3 * n + n - 2];
          const y6 = Math.exp(-e2 * this.fade);
          let M4 = 0;
          for (let e3 = 0; e3 < p4.length; e3++) {
            const t2 = Math.abs(p4[e3]);
            t2 > M4 && (M4 = t2);
            const n2 = l[e3] * y6;
            l[e3] = t2 >= n2 ? t2 : n2 < 1e-4 ? 0 : n2;
          }
          this.peak = M4;
          const w4 = this.bins.fill(0), b5 = 0.05 * M4;
          let E3 = 0;
          for (let e3 = 0; e3 < p4.length; e3++) p4[e3] > b5 && (w4[Math.min(63, p4[e3] / M4 * 64 | 0)]++, E3++);
          let T5 = 0, R5 = 63;
          for (; R5 > 0 && (T5 += w4[R5], !(T5 >= 0.08 * E3)); R5--) ;
          return this.front = Math.max(0.15 * M4, (R5 + 1) / 64 * M4), !(M4 < 4e-3) || (this.clear(), false);
        }
        carry(e2, t, n) {
          const { cols: a2, rows: r } = this;
          this.spare.length !== e2.length && (this.spare = new Float32Array(e2.length));
          const o = this.spare;
          for (let i3 = 0, l = 0; i3 < r; i3++) {
            const s2 = Math.min(r - 1.001, Math.max(0, i3 - n)), c3 = 0 | s2, u4 = s2 - c3;
            for (let n2 = 0; n2 < a2; n2++, l++) {
              const r2 = Math.min(a2 - 1.001, Math.max(0, n2 - t)), i4 = 0 | r2, s3 = r2 - i4, h3 = c3 * a2 + i4;
              o[l] = (e2[h3] * (1 - s3) + e2[h3 + 1] * s3) * (1 - u4) + (e2[h3 + a2] * (1 - s3) + e2[h3 + a2 + 1] * s3) * u4;
            }
          }
          e2.set(o);
        }
        slope(e2, t) {
          const { h: n, cols: a2 } = this, r = n.length;
          return t[0] = 0.5 * (n[Math.min(r - 1, e2 + 1)] - n[Math.max(0, e2 - 1)]), t[1] = 0.5 * (n[Math.min(r - 1, e2 + a2)] - n[Math.max(0, e2 - a2)]), t;
        }
      };
      ut = ["none", "flow", "orb", "drift", "swell", "caustics", "contour", "aurora", "ripple", "halo", "interference", "mesh", "cascade", "constellation"];
      ht = ["glyph", "dot", "pixel", "mosaic", "lego", "voxel", "disco", "dither", "hex", "led", "cmyk", "stipple", "engraving", "crosshatch", "woodblock", "risograph", "pointillism", "inlay", "tick", "bayer"];
      ft = [{ value: "fluid", label: "Fluid", description: "An ink-in-water wake that bends the image and swirls the characters." }, { value: "lantern", label: "Lantern", description: "A soft light follows the pointer and lifts the characters it passes, without distortion." }, { value: "trail", label: "Trail", description: "The Asciify Trail: in the wake, sparse characters fill in and dense ones open up, then settle. No distortion." }, { value: "loupe", label: "Loupe", description: "A glass loupe glides after the pointer and magnifies the characters it covers." }, { value: "reveal", label: "Reveal", description: "Under a soft spotlight the characters take the source image's own colours. Best over a photo or video in one ink." }, { value: "none", label: "Off", description: "The field stays still under the pointer." }];
      dt = { radius: 0.13, strength: 0.5, trail: 0.45, follow: 12 };
      mt = { bloom: 0, bloomRadius: 2, scanlines: 0, grain: 0, chroma: 0, curvature: 0 };
      pt = { strength: 0.55, radius: 0.45 };
      gt = { radius: 0.075, force: 1, dissipation: 1.6, refraction: 0.03, glow: 0.55, resolution: 128, curl: 24 };
      vt = { charset: " .,:-=+*#%@", cellSize: 12, cellAspect: 1, cellFit: "pixel", font: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace', fontWeight: 500, glyphScale: 0.8, mark: "glyph", dotScale: 0.9, markAngle: -35, accents: 0, shuffle: 0, sample: "area", linePitch: 0.5, lineWeight: 1, sparkle: 0, textRepeat: "flow", glyphOrder: "tone", color: "ink", ink: "#f3ba32", highlight: "auto", background: "transparent", brightness: 0, contrast: 1, gamma: 1, invert: false, levels: "auto", blend: "auto", saturation: 1.1, ramp: [], shade: 0.5, backdrop: 0, fit: "cover", focus: { x: 0.5, y: 0.5 }, vignette: 0, drift: 0, scene: "flow", scale: 1, clear: false, speed: 1, hover: "fluid", fluid: gt, lantern: dt, trail: pt, post: mt, scope: "all", tap: "surface", maxPixelRatio: 2, respectReducedMotion: true };
      xt = (e2, t, n, a2) => "number" == typeof e2 && Number.isFinite(e2) ? Math.min(n, Math.max(t, e2)) : a2;
      yt = (e2, t) => "string" == typeof e2 && /^#([\da-f]{3}|[\da-f]{6})$/i.test(e2.trim()) ? e2.trim().toLowerCase() : t;
      Mt = /^[\u0020-\u007e\u00a0-\u02ff\u0370-\u0482\u048a-\u052f\u2010-\u20cf\u2100-\u2bff]*$/;
      Et = /* @__PURE__ */ new Map();
      kt = (e2, t, n) => {
        const a2 = ht.includes(e2) ? e2 : t;
        return ("glyph" === a2 || "inlay" === a2) && Rt(n);
      };
      At = (e2, t) => {
        if (!Array.isArray(e2)) return t;
        const n = e2.map((e3) => yt(e3, "")).filter(Boolean).slice(0, 6);
        return n.length >= 2 ? n : [];
      };
      Ct = (e2) => "fluid" !== e2.hover || e2.fluid ? e2.hover : "none";
      It = /\.(mp4|webm|mov|m4v|ogv)(\?|#|$)/i;
      Bt = /swiftshader|llvmpipe|softpipe|software|basic render/i;
      Ot = /* @__PURE__ */ new WeakMap();
      Xt = [new Float64Array(1), new Float64Array(2), new Float64Array(3), new Float64Array(4)];
      qt = (e2, t, n, a2) => {
        const r = void 0 !== a2 ? 4 : void 0 !== n ? 3 : void 0 !== t ? 2 : 1, o = Xt[r - 1];
        return o[0] = e2, r > 1 && (o[1] = t), r > 2 && (o[2] = n), r > 3 && (o[3] = a2), o;
      };
      Ht = (e2, t, n) => {
        t && Gt(t, qt(n)) && e2.uniform1f(t, n);
      };
      zt = (e2, t, n) => {
        t && Gt(t, qt(n)) && e2.uniform1i(t, n);
      };
      Wt = (e2, t, n, a2) => {
        t && Gt(t, qt(n, a2)) && e2.uniform2f(t, n, a2);
      };
      Vt = (e2, t, n, a2, r, o) => {
        t && Gt(t, qt(n, a2, r, o)) && e2.uniform4f(t, n, a2, r, o);
      };
      jt = (e2, t, n) => {
        t && Gt(t, n) && e2.uniform3fv(t, n);
      };
      $t = (e2, t, n) => {
        t && Gt(t, n) && e2.uniform4fv(t, n);
      };
      Yt = 0;
      Kt = { alpha: true, antialias: false, depth: false, stencil: false, premultipliedAlpha: true, powerPreference: "high-performance" };
      Qt = (e2, t) => `${e2.fontWeight} ${Math.max(1, t.height * e2.glyphScale)}px ${e2.font}`;
      Jt = (e2, t) => `${Tt(e2.charset).join("")}\0${Qt(e2, t)}\0${t.width}x${t.height}x${t.columns}`;
      en = (e2, t, n) => nn(e2, t, n);
      tn = (e2) => an(e2);
      rn = () => {
      };
      un = /\.(mp4|webm|mov|m4v|ogv)(\?|#|$)/i;
      hn = null;
      mn = (e2) => {
        const { source: t, onError: n, effects: a2, interactionTarget: r, worker: o, label: i3, ...l } = e2;
        return l;
      };
      An = { gravity: Tn, ripple: Rn, scatter: kn };
    }
  });

  // node_modules/asciify-engine/dist/kit/chunk-Q3YXON5L.js
  function u2(e2) {
    if (e2) return Object.prototype.hasOwnProperty.call(h2, e2) ? h2[e2].chars : e2.startsWith(" ") ? e2 : " " + e2;
  }
  function S2(e2, t) {
    const r = u2(t);
    if (!r) return e2;
    if (v2(e2.mark)) return { ...e2, charset: r, ...de2(r, e2) };
    const n = { ...e2, ...b2(e2) };
    return { ...n, mark: "glyph", charset: r, ...de2(r, n) };
  }
  function H2(e2, t = e2.getBoundingClientRect()) {
    if (false === e2.isConnected) return 1 / 0;
    if ("function" == typeof e2.getClientRects && 0 === e2.getClientRects().length) return 1 / 0;
    const r = t.bottom < 0 ? -t.bottom : t.top - _2();
    return r > 0 ? r : 0;
  }
  function N2() {
    try {
      const e2 = I2?.querySelectorAll?.("dialog:modal");
      return e2?.length ? e2[e2.length - 1] : null;
    } catch {
      return null;
    }
  }
  function G2(e2, t) {
    if (e2.eager) return void (e2.wanted = true);
    const r = _2(), n = H2(e2.host, t);
    !r || n <= 2 * r ? e2.wanted = true : n > 3 * r && (e2.wanted = false);
  }
  function J2(e2) {
    let t = false;
    for (const r of e2) if (r?.target) for (const e3 of L2) e3.host === r.target && (G2(e3, r.boundingClientRect ?? void 0), t = true);
    t && ie2();
  }
  function ee2(e2, t) {
    if (!t || !Q2) return t;
    return e2.getBoundingClientRect().top > 0 === Q2 > 0 ? t : 2 * t;
  }
  function oe2() {
    ae2 || "function" != typeof requestIdleCallback || (ae2 = requestIdleCallback(se2, { timeout: 2e3 }));
  }
  function se2(e2) {
    ae2 = 0;
    const t = [...L2].filter((e3) => !e3.live && e3.prewarm && !ne2.has(e3)).sort((e3, t2) => H2(e3.host) - H2(t2.host));
    for (const r of t) {
      if (e2.timeRemaining() < 2 && !e2.didTimeout) return void oe2();
      ne2.add(r);
      try {
        r.prewarm();
      } catch {
      }
    }
  }
  function le2(e2) {
    I2 !== e2.doc && (I2 = e2.doc, L2.clear(), O2 = B2 = R2 = Q2 = 0, j2 = -1e9, U2 = "number" == typeof scrollY ? scrollY : 0), re2(I2), L2.add(e2);
    const t = (function() {
      const e3 = "function" == typeof IntersectionObserver ? IntersectionObserver : null;
      if (!e3) return null;
      if (F2?.ctor !== e3) {
        F2?.list.forEach((e4) => e4.disconnect()), F2 = { ctor: e3, list: ["200% 0px", "300% 0px", "0px"].map((t2) => new e3(J2, { rootMargin: t2 })) };
        for (const e4 of L2) F2.list.forEach((t2) => t2.observe(e4.host));
      }
      return F2.list;
    })();
    t?.forEach((t2) => t2.observe(e2.host)), t ? G2(e2) : e2.wanted = true, ie2(), e2.live || oe2();
  }
  function ie2(t = false) {
    if (q2) z2 = true;
    else {
      q2 = true;
      try {
        do {
          z2 = false;
          const r = D2(), n = $2();
          (t || (null === n ? r - j2 > 16 || r < j2 : n !== j2)) && (j2 = n ?? r, B2 = R2 = 0);
          for (const e2 of L2) false === e2.host.isConnected && (e2.wanted = false);
          for (const e2 of L2) e2.live && !e2.wanted && e2.release();
          const a2 = [...L2].filter((e2) => e2.live && !e2.shared), o = N2(), s2 = (e2) => !!o && !o.contains(e2.host), l = (e2) => H2(e2.host) + (s2(e2) ? V2 : 0), i3 = (e2) => e2.eager && !s2(e2), c3 = () => a2.filter((e2) => e2.live && !e2.shared).map((e2) => [e2, l(e2) + (i3(e2) ? 0 : 1e9)]).sort((e2, t2) => t2[1] - e2[1]);
          for (let e2 = a2.length - T2, t2 = e2 > 0 ? c3() : []; e2 > 0; e2--) t2.shift()?.[0].release();
          const h3 = Oe(), u4 = 1 * _2(), m4 = () => [...L2].filter((e2) => e2.live && e2.shared && l(e2) > u4).sort((e2, t2) => l(t2) - l(e2));
          if (h3?.overBudget) for (const e2 of m4()) {
            if (!h3.overBudget) break;
            e2.release();
          }
          const d3 = [...L2].filter((e2) => e2.wanted && !e2.live).map((e2) => [e2, e2.eager ? -1 : l(e2)]).map(([e2, t2]) => [e2, t2, t2 > 0 ? ee2(e2.host, t2) : t2]).sort((e2, t2) => e2[2] - t2[2]);
          let f4 = 0;
          for (const [e2, r2] of d3) {
            if (!L2.has(e2) || e2.live) continue;
            if (h3 && !h3.roomy) {
              const t2 = m4()[0];
              if (!t2 || l(t2) <= l(e2)) break;
              if (t2.release(), !h3.roomy) break;
            }
            if (!e2.eager && (B2 >= 4 || R2 >= 2) && (!t || f4)) {
              O2 || (O2 = requestAnimationFrame(() => {
                O2 = 0, ie2(true);
              }));
              break;
            }
            if (a2.filter((e3) => e3.live && !e3.shared).length >= T2) {
              const t2 = c3()[0]?.[0];
              if (!t2 || (i3(t2) ? !e2.eager || l(t2) <= l(e2) : !e2.eager && l(t2) <= r2)) break;
              t2.release();
            }
            const n2 = D2();
            e2.mount(), B2 += D2() - n2, f4++, e2.eager || R2++, e2.live && !e2.shared && a2.push(e2);
          }
        } while (z2);
      } finally {
        q2 = false;
      }
    }
  }
  function me2(e2, t = ce2) {
    const r = `${t}\0${e2}`, n = he2.get(r);
    if (n) return n;
    let a2 = { max: 1, mean: 1 };
    try {
      const r2 = "undefined" == typeof document ? null : Object.assign(document.createElement("canvas"), { width: 48, height: 48 }).getContext("2d", { willReadFrequently: true });
      if (r2 && "function" == typeof r2.getImageData) {
        r2.font = `500 36px ${t}`, r2.textAlign = "center", r2.textBaseline = "middle";
        const n2 = (e3) => {
          r2.clearRect(0, 0, 48, 48), r2.fillStyle = "#000", r2.fillText(e3, 24, 25);
          const t2 = r2.getImageData(0, 0, 48, 48).data;
          let n3 = 0;
          for (let e4 = 3; e4 < t2.length; e4 += 4) n3 += t2[e4];
          return n3 / 255;
        }, o = (e3) => [...e3].filter((e4) => e4.trim()).map(n2), s2 = (e3) => e3.reduce((e4, t2) => e4 + t2, 0) / Math.max(1, e3.length), l = o(e2), i3 = o(ue2), c3 = n2("@");
        l.length && c3 > 0 && s2(i3) > 0 && (a2 = { max: Math.max(...l) / c3, mean: s2(l) / s2(i3) });
      }
    } catch {
    }
    return he2.set(r, a2), a2;
  }
  function de2(e2, t) {
    const { max: r, mean: n } = me2(e2, t.font ?? ce2), a2 = t.glyphScale ?? 0.8, o = t.gamma ?? 1, s2 = t.fontWeight ?? 500;
    return r > 1.15 ? { glyphScale: Math.max(0.3, a2 * Math.max(0.62, r ** -0.36)), gamma: o, fontWeight: s2 } : n > 1.5 ? { glyphScale: Math.max(0.3, a2 * n ** -0.25), gamma: o, fontWeight: s2 } : r < 0.85 ? { glyphScale: Math.min(1.6, a2 * Math.min(1.3, r ** -0.3)), gamma: o, fontWeight: r < 0.6 ? Math.max(s2, 700) : s2 } : { glyphScale: a2, gamma: o, fontWeight: s2 };
  }
  function pe2(e2, t) {
    for (const r of fe2.get(e2)?.keys() ?? []) r.getAttribute("src") !== t && (r.src = t);
  }
  function ge2(e2) {
    const t = fe2.get(e2);
    fe2.delete(e2), t?.forEach((e3) => e3());
  }
  function ye2(e2, t, r, n, a2) {
    const o = document.createElement("img");
    o.alt = "", o.decoding = "async", o.setAttribute("aria-hidden", "true"), o.style.cssText = `${r};object-fit:cover`, o.style.opacity = "1", o.dataset.asciiPoster = "", o.src = t;
    const s2 = e2.style.getPropertyValue("position"), l = "function" == typeof getComputedStyle && "static" === getComputedStyle(e2).position;
    l && e2.style.setProperty("position", "relative");
    const i3 = e2.style.getPropertyValue("isolation"), c3 = /z-index:\s*-1/.test(r) && "function" == typeof getComputedStyle && "auto" === getComputedStyle(e2).isolation;
    c3 && e2.style.setProperty("isolation", "isolate"), a2?.parentElement === e2 ? e2.insertBefore(o, a2) : e2.appendChild(o);
    let h3 = false;
    const u4 = () => {
      h3 || (h3 = true, o.remove(), fe2.get(n)?.delete(o), l && (s2 ? e2.style.setProperty("position", s2) : e2.style.removeProperty("position")), c3 && (i3 ? e2.style.setProperty("isolation", i3) : e2.style.removeProperty("isolation")));
    }, m4 = fe2.get(n) ?? /* @__PURE__ */ new Map();
    return m4.set(o, u4), fe2.set(n, m4), { show(e3) {
      o.style.opacity = e3 ? "1" : "0";
    }, remove: u4 };
  }
  function ve2(e2) {
    const t = document.createElement("canvas");
    for (const r of e2.getAttributeNames?.() ?? []) "width" !== r && "height" !== r && t.setAttribute(r, e2.getAttribute(r));
    return t.style.cssText = e2.style.cssText, Object.assign(t.dataset, e2.dataset), e2.replaceWith ? e2.replaceWith(t) : e2.parentElement && (e2.parentElement.insertBefore(t, e2), e2.remove()), t;
  }
  function be2(e2) {
    const { host: a2, kit: o } = e2;
    let s2, l = e2.canvas, i3 = null, c3 = false, h3 = false, u4 = false, d3 = false, g4 = {}, y6 = {}, b5 = e2.source, k4 = false, w4 = {}, x5 = null, S5 = null, E3 = false, A4 = null, P3 = () => {
    };
    const W3 = !e2.ownPoster && o?.current.poster ? ye2(a2, o.current.poster, e2.place, o, l) : null, T5 = () => {
      if (!C2 || false === o?.current.globalLook || o?.current.charset) return;
      if (!v2(y6.mark) && !e2.glyphs || "scatter" !== y6.glyphOrder && !p2.has(y6.charset ?? "") && f2.test(y6.charset ?? "")) return;
      const t = C2.style ? m2[C2.style] : void 0, r = t?.mark ?? (v2(y6.mark) ? y6.mark ?? "glyph" : "glyph"), n = v2(r) ? C2.charset || (t && "charset" in t ? t.charset : void 0) : void 0;
      return t || n ? { mark: r, charset: n } : void 0;
    }, I5 = () => ({ ...e2.glyphs ? Object.fromEntries(Object.keys(e2.glyphs()).map((e3) => [e3, y6[e3]]).filter(([, e3]) => void 0 !== e3)) : {}, mark: y6.mark ?? "glyph", charset: y6.charset ?? " .,:-=+*#%@", glyphScale: y6.glyphScale ?? 0.8, gamma: y6.gamma ?? 1, fontWeight: y6.fontWeight ?? 500 }), O3 = (t) => {
      if (!t.charset) return { ...I5(), mark: t.mark };
      const r = e2.glyphs && !v2(y6.mark) ? e2.glyphs() : {};
      return { ...r, mark: t.mark, charset: t.charset, ...de2(t.charset, { ...y6, ...r }) };
    }, j4 = () => {
      const e3 = T5(), t = e3 && `${e3.mark}\0${e3.charset ?? ""}`;
      return t === s2 ? null : (s2 = t, e3 ? O3(e3) : I5());
    }, B5 = { host: a2, doc: document, eager: false === o?.current.lazy, wanted: false, live: false, poster: !!W3 || !!e2.ownPoster, mount() {
      if (h3 || i3) return;
      c3 && (l = e2.canvas = ve2(l)), c3 = true, y6 = { ...e2.options(), ...g4 }, s2 = void 0;
      const t = j4();
      let a3;
      try {
        a3 = gn(l, { ...y6, ...t, ...void 0 === b5 ? {} : { source: b5 }, onError: () => {
          i3 === a3 && R5();
        } });
      } catch {
        return void R5();
      }
      i3 = a3, B5.live = true, B5.shared = Xe(l);
      const o2 = l;
      if (B5.shared) P3 = () => {
      };
      else {
        let e3 = 0;
        const t2 = () => {
          i3 === a3 && (W3?.show(true), clearTimeout(e3), e3 = setTimeout(() => {
            i3 === a3 && l === o2 && (B5.release(), ie2());
          }, 1e3));
        }, r = () => {
          clearTimeout(e3), requestAnimationFrame(() => requestAnimationFrame(() => {
            i3 === a3 && W3?.show(false);
          }));
        };
        o2.addEventListener?.("webglcontextlost", t2), o2.addEventListener?.("webglcontextrestored", r), P3 = () => {
          clearTimeout(e3), o2.removeEventListener?.("webglcontextlost", t2), o2.removeEventListener?.("webglcontextrestored", r);
        };
      }
      k4 && a3.pause(), a3.ready.then(() => {
        i3 === a3 && (E3 = true, W3?.show(false), x5?.(), x5 = S5 = null);
      }, () => {
      }), e2.onMount?.(a3, l);
    }, release() {
      if (!i3) return;
      const t = i3;
      i3 = null, B5.live = false, E3 = false, P3(), A4?.clear(), A4 = null, w4 = t.settings, t.destroy(), B5.shared ? h3 || (l.width = l.width, c3 = false) : (((e3) => {
        try {
          const t2 = e3.getContext("webgl2");
          t2 && !t2.isContextLost?.() && t2.getExtension("WEBGL_lose_context")?.loseContext();
        } catch {
        }
      })(l), h3 || (l = e2.canvas = ve2(l), c3 = false)), W3?.show(true), e2.onRelease?.();
    }, prewarm() {
      if (h3 || i3) return;
      y6 = { ...e2.options(), ...g4 };
      const r = T5();
      on(l, { ...y6, ...r ? O3(r) : {} });
    } };
    function R5() {
      u4 || (u4 = true, q5(), d3 || e2.onFail());
    }
    function q5() {
      h3 || (h3 = true, B5.release(), (function(e3) {
        L2.delete(e3) && ([...L2].some((t) => t.host === e3.host) || F2?.list.forEach((t) => t.unobserve(e3.host)), !L2.size && F2 && (F2.list.forEach((e4) => e4.disconnect()), F2 = null), L2.size || (re2(null), ae2 && "function" == typeof cancelIdleCallback && cancelIdleCallback(ae2), ae2 = 0), ie2());
      })(B5), M2.delete(z5), l.remove(), u4 ? W3?.show(true) : W3?.remove());
    }
    const z5 = { relook() {
      i3 || ((e3) => {
        ne2.delete(e3), L2.has(e3) && oe2();
      })(B5);
      const t = j4();
      if (!t || !i3) return;
      const r = i3, n = E3 && !(o?.current.reducedMotion ?? ("function" == typeof matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches));
      A4?.clear(), A4 = null, n && (r.redraw(), A4 = (function(e3, t2) {
        if (!e3.width || !e3.height || "undefined" == typeof document) return null;
        const r2 = document.createElement("canvas");
        r2.width = e3.width, r2.height = e3.height;
        const n2 = r2.getContext("2d");
        if (!n2 || "function" != typeof r2.animate) return null;
        try {
          n2.drawImage(e3, 0, 0);
        } catch {
          return null;
        }
        r2.setAttribute("aria-hidden", "true"), r2.dataset.asciiSweep = "", r2.style.cssText = t2;
        const a4 = document.createElement("span");
        let o2, s3;
        a4.setAttribute("aria-hidden", "true"), a4.dataset.asciiSweep = "", a4.style.cssText = `${t2};right:auto;width:2px;margin-left:-1px;opacity:0;background:var(--ascii-sweep, #f3ba32);box-shadow:0 0 10px 1px color-mix(in srgb, var(--ascii-sweep, #f3ba32) 40%, transparent)`, e3.after(r2, a4);
        const l2 = () => {
          o2?.cancel(), s3?.cancel(), r2.remove(), a4.remove();
        };
        return { clear: l2, reveal() {
          if (!r2.isConnected) return;
          const t3 = { duration: 200, delay: 40, easing: "cubic-bezier(.23,1,.32,1)", fill: "both" };
          o2 = r2.animate([{ clipPath: "inset(0% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 100%)" }], t3);
          const n3 = e3.clientWidth || e3.getBoundingClientRect().width;
          s3 = a4.animate([{ transform: "translateX(0px)", opacity: 0.35 }, { opacity: 0.35, offset: 0.7 }, { transform: `translateX(${n3}px)`, opacity: 0 }], t3), o2.onfinish = l2;
        } };
      })(l, e2.place)), r.update(t);
      const a3 = A4;
      a3 && requestAnimationFrame(() => requestAnimationFrame(() => {
        A4 === a3 && i3 === r ? a3.reveal() : a3.clear();
      }));
    } };
    return { field: { get canvas() {
      return l;
    }, get ready() {
      return i3 ? i3.ready : S5 ?? (S5 = new Promise((e3) => {
        x5 = e3;
      }));
    }, get settings() {
      return i3?.settings ?? w4;
    }, update(e3) {
      if (g4 = { ...g4, ...e3 }, y6 = { ...y6, ...e3 }, !i3) return;
      const t = j4(), r = T5();
      i3.update(r ? { ...e3, ...O3(r) } : t ? { ...e3, ...t } : e3);
    }, setSource: (e3) => (b5 = e3, i3 ? i3.setSource(e3) : Promise.resolve()), pointer(e3, t) {
      i3?.pointer(e3, t);
    }, redraw() {
      i3?.redraw();
    }, pulse(e3) {
      i3?.pulse(e3);
    }, play() {
      k4 = false, i3?.play();
    }, pause() {
      k4 = true, i3?.pause();
    }, resize() {
      i3?.resize();
    }, destroy() {
      q5();
    } }, get canvas() {
      return l;
    }, get live() {
      return !!i3;
    }, get failed() {
      return u4;
    }, start() {
      M2.add(z5), d3 = true;
      try {
        le2(B5);
      } finally {
        d3 = false;
      }
    }, destroy: q5 };
  }
  var h2, m2, f2, p2, y2, v2, b2, k2, w2, x2, C2, M2, T2, L2, F2, I2, O2, j2, B2, R2, q2, z2, $2, D2, _2, V2, K2, Q2, U2, Z2, te2, re2, ne2, ae2, ce2, he2, ue2, fe2;
  var init_chunk_Q3YXON5L = __esm({
    "node_modules/asciify-engine/dist/kit/chunk-Q3YXON5L.js"() {
      init_field();
      h2 = { standard: { label: "Classic ASCII", chars: " .:-=+*#%@" }, asciify: { label: "Asciify", chars: " .:-=+YCIFSA#@" }, minimal: { label: "Minimal", chars: " .:+" }, detailed: { label: "Detailed", chars: " .,:;-~=+*xX#%@" }, letters: { label: "Letters", chars: " .liLTYCFSAWM" }, technical: { label: "Technical", chars: " ._:;+/>=][{}*$#@" }, blocks: { label: "Tonal blocks", chars: " \u2591\u2592\u2593\u2588" }, braille: { label: "Braille", chars: " \u2801\u2803\u2807\u2847\u28C7\u28E7\u28F7\u28FF" }, fish: { label: "Fish", chars: " .'-,:;txoSX%#8@" }, kanji: { label: "Kanji (Japanese)", chars: " \u4E00\u4E8C\u4EBA\u5C0F\u5927\u4E2D\u65E5\u672C\u76EE\u7530\u9577\u9593\u8A9E\u66F8\u66DC\u9A5A\u9727" } };
      m2 = { ascii: { mark: "glyph", charset: " .:-=+*#%@" }, blocks: { mark: "glyph", charset: " \u2591\u2592\u2593\u2588" }, braille: { mark: "glyph", charset: " \u2801\u2803\u2807\u2847\u28C7\u28E7\u28F7\u28FF" }, dots: { mark: "dot" }, lines: { mark: "glyph", charset: " -\u2550\u256A\u256C" }, cross: { mark: "glyph", charset: " \xB7+xX#" }, diagonal: { mark: "glyph", charset: " /\u2571\u2573" }, diamond: { mark: "glyph", charset: " \xB7\u25C7\u25C8\u25C6" }, mixed: { mark: "glyph", charset: " .:+/\u25C7#@" }, pixel: { mark: "pixel" }, mosaic: { mark: "mosaic" }, lego: { mark: "lego" }, voxel: { mark: "voxel" }, disco: { mark: "disco" }, dither: { mark: "dither" }, hex: { mark: "hex" }, led: { mark: "led" }, cmyk: { mark: "cmyk" }, stipple: { mark: "stipple" }, engraving: { mark: "engraving" }, crosshatch: { mark: "crosshatch" }, woodblock: { mark: "woodblock" }, risograph: { mark: "risograph" }, pointillism: { mark: "pointillism" } };
      f2 = /\p{L}/u;
      p2 = new Set(Object.values(h2).map((e2) => e2.chars));
      y2 = /* @__PURE__ */ new Set(["glyph", "inlay"]);
      v2 = (e2) => y2.has(e2 ?? "glyph");
      b2 = (e2) => ({ cellSize: Math.max(7, e2.cellSize ?? 8), cellAspect: 0.62, glyphScale: 0.9 });
      k2 = /* @__PURE__ */ new WeakSet();
      w2 = (e2) => {
        k2.add(e2);
      };
      x2 = (e2) => e2 && !k2.has(e2) ? e2.current.charset : void 0;
      C2 = null;
      M2 = /* @__PURE__ */ new Set();
      T2 = 12;
      L2 = /* @__PURE__ */ new Set();
      F2 = null;
      I2 = null;
      O2 = 0;
      j2 = -1e9;
      B2 = 0;
      R2 = 0;
      q2 = false;
      z2 = false;
      $2 = () => {
        const e2 = I2?.timeline?.currentTime;
        return "number" == typeof e2 ? e2 : null;
      };
      D2 = () => "undefined" != typeof performance ? performance.now() : Date.now();
      _2 = () => "number" == typeof innerHeight ? innerHeight : 0;
      V2 = 1e8;
      K2 = () => ie2();
      Q2 = 0;
      U2 = 0;
      Z2 = () => {
        const e2 = "number" == typeof scrollY ? scrollY : 0;
        e2 !== U2 && (Q2 = e2 > U2 ? 1 : -1), U2 = e2;
      };
      te2 = null;
      re2 = (e2) => {
        te2 !== e2 && (te2?.removeEventListener?.("close", K2, true), te2?.removeEventListener?.("scroll", Z2, true), e2?.addEventListener?.("close", K2, true), e2?.addEventListener?.("scroll", Z2, { capture: true, passive: true }), te2 = e2);
      };
      ne2 = /* @__PURE__ */ new WeakSet();
      ae2 = 0;
      ce2 = 'ui-monospace, "SF Mono", Menlo, Consolas, monospace';
      he2 = /* @__PURE__ */ new Map();
      ue2 = ".:-=+*#%@";
      fe2 = /* @__PURE__ */ new WeakMap();
    }
  });

  // node_modules/asciify-engine/dist/kit/chunk-AF66E6Z5.js
  function b3(e2) {
    return u(e2);
  }
  function C3(e2, t, n, r) {
    const o = (e3, t2, n2) => 3 * t2 * e3 * (1 - e3) ** 2 + 3 * n2 * e3 * e3 * (1 - e3) + e3 ** 3;
    return (i3) => {
      if (i3 <= 0) return 0;
      if (i3 >= 1) return 1;
      let a2 = 0, s2 = 1, c3 = i3;
      for (let t2 = 0; t2 < 22; t2++) c3 = (a2 + s2) / 2, o(c3, e2, n) < i3 ? a2 = c3 : s2 = c3;
      return o(c3, t, r);
    };
  }
  function A2(e2, t, n) {
    let r = (e2 ?? "").trim();
    const o = /^var\(\s*(--[\w-]+)\s*(?:,\s*(.+))?\)$/.exec(r);
    if (o ? r = B3(t, o[1]) || (o[2] ?? "").trim() : r.startsWith("--") && (r = B3(t, r)), !r) return n ? A2(n, t) : null;
    if (/^#[\da-f]{6}$/i.test(r)) return r.toLowerCase();
    if (/^#[\da-f]{3}$/i.test(r)) return `#${[...r.slice(1)].map((e3) => e3 + e3).join("")}`.toLowerCase();
    const i3 = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(r);
    if (i3) return L3([+i3[1], +i3[2], +i3[3]]);
    if (void 0 === z3) try {
      z3 = "undefined" == typeof document ? null : Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true });
    } catch {
      z3 = null;
    }
    if (!z3) return n ? A2(n, t) : null;
    z3.clearRect(0, 0, 1, 1), z3.fillStyle = "#000", z3.fillStyle = r, z3.fillRect(0, 0, 1, 1);
    const [a2, s2, c3] = z3.getImageData(0, 0, 1, 1).data;
    return L3([a2, s2, c3]);
  }
  function q3(e2) {
    const t = "function" == typeof getComputedStyle ? getComputedStyle(e2) : null, n = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?/i.exec(t?.backgroundColor ?? "");
    if (n) {
      if ((void 0 === n[4] ? 1 : n[4].endsWith("%") ? parseFloat(n[4]) / 100 : parseFloat(n[4])) >= 0.5) return 0.2126 * +n[1] + 0.7152 * +n[2] + 0.0722 * +n[3] < 128;
    }
    const r = A2(t?.color ?? "", e2);
    if (!r) return "function" == typeof matchMedia && matchMedia("(prefers-color-scheme: dark)").matches;
    const [o, i3, a2] = D3(r);
    return 0.2126 * o + 0.7152 * i3 + 0.0722 * a2 > 140;
  }
  function K3() {
    const e2 = [];
    return { set(t, n, r) {
      e2.some(([e3, r2]) => e3 === t && r2 === n) || e2.push([t, n, t.style.getPropertyValue(n)]), t.style.setProperty(n, r);
    }, restore() {
      for (const [t, n, r] of e2.reverse()) r ? t.style.setProperty(n, r) : t.style.removeProperty(n);
      e2.length = 0;
    } };
  }
  function X2(e2, t) {
    const n = e2.getBoundingClientRect(), r = t.getBoundingClientRect(), o = n.width / (e2.offsetWidth || n.width || 1) || 1;
    return { x: (r.left - n.left) / o, y: (r.top - n.top) / o, w: r.width / o, h: r.height / o };
  }
  function Y2(e2, t) {
    const n = { ...e2, ...t }, r = e2.look, o = t.look;
    return o && (n.look = Object.fromEntries(Object.entries({ ...r, ...o }).filter(([, e3]) => void 0 !== e3))), n;
  }
  var g2, y3, v3, x3, R3, S3, z3, I3, T3, B3, L3, D3;
  var init_chunk_AF66E6Z5 = __esm({
    "node_modules/asciify-engine/dist/kit/chunk-AF66E6Z5.js"() {
      init_field();
      g2 = () => ln();
      y3 = (e2) => An[e2]();
      v3 = (e2) => "gravity" === e2 || "ripple" === e2 || "scatter" === e2;
      x3 = (e2, t = 0, n = 1) => Math.min(n, Math.max(t, e2));
      R3 = C3(0.16, 1, 0.3, 1);
      S3 = { linear: (e2) => e2, house: R3, ease: C3(0.25, 0.1, 0.25, 1), "ease-in": C3(0.42, 0, 1, 1), "ease-out": C3(0, 0, 0.58, 1), "ease-in-out": C3(0.42, 0, 0.58, 1) };
      I3 = () => "function" == typeof matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      T3 = { scene: "none", background: "transparent", color: "ink", levels: "none", fit: "cover", focus: { x: 0.5, y: 0.5 }, vignette: 0, drift: 0, hover: "none", shade: 0, contrast: 1, brightness: 0, gamma: 1, maxPixelRatio: 2, clear: false };
      B3 = (e2, t) => "function" == typeof getComputedStyle ? getComputedStyle(e2).getPropertyValue(t).trim() : "";
      L3 = (e2) => `#${e2.map((e3) => Math.round(x3(e3, 0, 255)).toString(16).padStart(2, "0")).join("")}`;
      D3 = (e2) => {
        const t = parseInt(e2.slice(1, 7), 16);
        return [t >> 16 & 255, t >> 8 & 255, 255 & t];
      };
    }
  });

  // node_modules/asciify-engine/dist/kit/chunk-UBV7JILQ.js
  function c2(e2) {
    return "dots" === e2 ? " \xB7\u2219\u2022\u25CF" : u2(e2);
  }
  function a(r, a2) {
    if (!a2 || !a2.preset || "function" != typeof a2.preset.mount) throw new TypeError("background() needs a preset, such as `aurora` imported from asciify-engine/kit.");
    const u4 = a2.preset;
    let p4 = a2.poster;
    const l = (e2) => ({ ...e2, poster: e2.preset === u4 ? p4 : void 0 }), y6 = { current: l({ ...a2 }) };
    w2(y6);
    let d3 = null, f4 = false, m4 = false;
    const g4 = /* @__PURE__ */ new Set(), h3 = () => {
      const e2 = y6.current, t = e2.preset;
      return { speed: i(e2.speed, t.speed, 0, 5), cellSize: i(e2.cellSize, t.cellSize, 3, 96), charset: c2(e2.charset), cursor: "none" !== e2.look?.hover && (e2.cursor ?? t.cursor), tap: false === e2.tap || "ring" === e2.tap || "surface" === e2.tap ? e2.tap : void 0, mark: "glyph" === e2.mark || "dot" === e2.mark ? e2.mark : void 0, texture: "ramp" === e2.texture || "letters" === e2.texture ? e2.texture : void 0, clear: e2.clear ?? false, clearMap: { padding: i(e2.clearPadding, 8, 0, 400), softness: i(e2.clearSoftness, 28, 0, 600), strength: i(e2.clearStrength, 0.85, 0, 1) }, dither: i(e2.dither, 0, 0, 1), accent: e2.accent, text: e2.text?.trim() || "ASCIIFY", look: e2.look, cpuFallback: false !== e2.cpuFallback };
    }, k4 = (e2) => {
      const t = y6.current, r2 = t.palette;
      return ("string" == typeof r2 ? r2 : r2?.[e2 ? "dark" : "light"]) ?? t.color ?? t.ink;
    }, v5 = () => String(i(y6.current.opacity, y6.current.preset.opacity ?? 1, 0, 1)), S5 = () => !!(y6.current.reducedMotion ?? I3()), b5 = (e2) => {
      let t = null;
      if (t = y6.current.preset.mount({ host: r, kit: y6, settings: h3, ink: k4, reducedMotion: () => y6.current.reducedMotion, onFail: () => {
        d3 === t && (d3 = null);
      } }), !t) return null;
      const o = t.canvas.style;
      return e2 && (o.opacity = "0", o.transition = "opacity 320ms cubic-bezier(.16, 1, .3, 1)", t.canvas.offsetWidth), o.opacity = v5(), f4 && t.pause(), t;
    }, x5 = { position: r.style.getPropertyValue("position"), isolation: r.style.getPropertyValue("isolation") }, P3 = (e2, t) => {
      t ? r.style.setProperty(e2, t) : r.style.removeProperty(e2);
    };
    let M4 = false;
    const F4 = (e2) => {
      M4 = true, e2.destroy(), d3 && !m4 && ("function" == typeof getComputedStyle && "static" === getComputedStyle(r).position && r.style.setProperty("position", "relative"), r.style.setProperty("isolation", "isolate"));
    }, z5 = (e2) => {
      if (m4 || !e2 || "function" != typeof e2.mount || e2 === y6.current.preset) return;
      y6.current = l({ ...y6.current, preset: e2 });
      const t = d3;
      d3 = b5(!!t && !S5()), t && ((e3) => {
        if (S5()) return void F4(e3);
        e3.canvas.style.transition = "opacity 320ms cubic-bezier(.16, 1, .3, 1)", e3.canvas.style.opacity = "0";
        const t2 = { run: e3, timer: setTimeout(() => {
          g4.delete(t2), F4(e3);
        }, 340) };
        g4.add(t2);
      })(t);
    };
    d3 = b5(false);
    return { get supported() {
      return !!d3 && !m4;
    }, get field() {
      return m4 ? null : d3?.field ?? null;
    }, get preset() {
      return y6.current.preset;
    }, update(t) {
      if (m4 || !t) return;
      const { preset: r2, ...o } = t;
      "poster" in o && (p4 = o.poster), y6.current = l(Y2(y6.current, o)), o.poster && y6.current.poster && pe2(y6, o.poster), r2 && r2 !== y6.current.preset ? z5(r2) : d3 && (d3.canvas.style.opacity = v5(), d3.refresh());
    }, play() {
      !m4 && f4 && (f4 = false, d3?.play());
    }, pause() {
      m4 || (f4 = true, d3?.pause());
    }, setPreset: z5, destroy() {
      if (!m4) {
        m4 = true;
        for (const e2 of g4) clearTimeout(e2.timer), e2.run.destroy(), M4 = true;
        g4.clear(), d3?.destroy(), d3 = null, M4 && (P3("position", x5.position), P3("isolation", x5.isolation)), ge2(y6);
      }
    } };
  }
  function u3(e2, t, r = false) {
    const o = e2.clear;
    return "function" == typeof o || Array.isArray(o) ? { rects: o, ...e2.clearMap } : o ? { element: o, ...t } : r;
  }
  var i;
  var init_chunk_UBV7JILQ = __esm({
    "node_modules/asciify-engine/dist/kit/chunk-UBV7JILQ.js"() {
      init_chunk_AF66E6Z5();
      init_chunk_Q3YXON5L();
      i = (e2, t, r, o) => "number" == typeof e2 && Number.isFinite(e2) ? Math.min(o, Math.max(r, e2)) : t;
    }
  });

  // node_modules/asciify-engine/dist/kit/chunk-ESFWKWGY.js
  function y4(i3) {
    const { host: a2, layer: c3 = "under", kit: g4 } = i3;
    if ("undefined" == typeof document) return null;
    const y6 = `position:absolute;inset:0;width:100%;height:100%;pointer-events:none;border-radius:inherit;z-index:${"under" === c3 ? -1 : "auto"}`;
    if (!ln()) return g4?.current.poster && !i3.ownPoster && ye2(a2, g4.current.poster, y6, g4), null;
    const v5 = K3(), b5 = document.createElement("canvas");
    "static" === getComputedStyle(a2).position && v5.set(a2, "position", "relative"), "under" === c3 && v5.set(a2, "isolation", "isolate"), b5.dataset.asciiKit = "", b5.style.cssText = y6, a2.appendChild(b5);
    let k4 = q3(a2), M4 = false;
    const w4 = () => {
      const e2 = i3.reducedMotion();
      return true === e2 ? { speed: 0, drift: 0, respectReducedMotion: true } : { respectReducedMotion: false !== e2 };
    }, x5 = () => A2(i3.ink(k4), a2, k4 ? "#d8d6cf" : "#1d1d1b") ?? "#888888", R5 = be2({ host: a2, canvas: b5, kit: g4, place: y6, ownPoster: i3.ownPoster, glyphs: i3.glyphs, source: i3.source ?? null, options: () => {
      return { ...(e2 = S2({ ...T3, ...i3.look(k4) }, x2(g4)), t = g4?.current.timing?.speed, "number" == typeof t && Number.isFinite(t) && 1 !== t ? { ...e2, speed: ("number" == typeof e2.speed ? e2.speed : 1) * Math.min(8, Math.max(0, t)) } : e2), ...w4(), ink: x5(), interactionTarget: a2, label: i3.label ?? "" };
      var e2, t;
    }, onMount: (e2, t) => {
      i3.label || (t.removeAttribute("role"), t.removeAttribute("aria-label"), t.setAttribute("aria-hidden", "true")), i3.onMount?.();
    }, onRelease: i3.onRelease, onFail: () => {
      F4(), i3.onFail?.();
    } }), j4 = R5.field;
    let P3 = false;
    const C5 = () => {
      M4 || (k4 = q3(a2), j4.update({ ...S2({ ...T3, ...i3.look(k4) }, x2(g4)), ...w4(), ink: x5() }));
    }, O3 = () => {
      P3 = false, C5();
    }, A4 = we(() => {
      P3 || M4 || (P3 = true, Y(O3));
    });
    function F4() {
      M4 || (M4 = true, P3 && K(O3), A4(), R5.destroy(), v5.restore());
    }
    return R5.start(), R5.failed ? (F4(), null) : { field: j4, get canvas() {
      return R5.canvas;
    }, get live() {
      return R5.live;
    }, dark: () => k4, still: () => !!(i3.reducedMotion() ?? I3()), refresh: C5, destroy: F4 };
  }
  var init_chunk_ESFWKWGY = __esm({
    "node_modules/asciify-engine/dist/kit/chunk-ESFWKWGY.js"() {
      init_chunk_AF66E6Z5();
      init_chunk_Q3YXON5L();
      init_field();
    }
  });

  // node_modules/asciify-engine/dist/kit/chunk-QMKXMEVD.js
  function g3(t, e2) {
    let n = d2(123.34 * t), o = d2(456.21 * e2);
    const a2 = n * (n + 45.32) + o * (o + 45.32);
    return n += a2, o += a2, d2(n * o);
  }
  function y5(t, e2) {
    const n = Math.floor(t), o = Math.floor(e2), a2 = t - n, r = e2 - o, s2 = a2 * a2 * (3 - 2 * a2), i3 = r * r * (3 - 2 * r);
    return p3(p3(g3(n, o), g3(n + 1, o), s2), p3(g3(n, o + 1), g3(n + 1, o + 1), s2), i3);
  }
  function x4(t, e2) {
    let n = 0, o = 0.5;
    for (let a2 = 0; a2 < 5; a2++) n += o * y5(t, e2), t = 2.03 * t + 1.7, e2 = 2.03 * e2 + 9.2, o *= 0.5;
    return n;
  }
  function w3(t, e2, n, o, a2, r) {
    const s2 = n + 1 < a2 ? t[e2 + 1] - t[e2] : t[e2] - t[e2 - 1], i3 = o + 1 < r ? t[e2 + a2] - t[e2] : t[e2] - t[e2 - a2];
    return Math.max(Math.abs(s2 || 0) + Math.abs(i3 || 0), 1e-4);
  }
  function k3(t) {
    return "undefined" != typeof document && !g2() && (t.settings().cpuFallback && !t.kit.current.poster);
  }
  function L4(t) {
    if ("undefined" == typeof document) return null;
    const { context: e2, source: n } = t, { host: r } = e2, s2 = document.createElement("canvas");
    let v5 = null;
    try {
      v5 = s2.getContext("2d");
    } catch {
      v5 = null;
    }
    if (!v5) return null;
    const k4 = v5, L5 = K3();
    "static" === getComputedStyle(r).position && L5.set(r, "position", "relative"), L5.set(r, "isolation", "isolate"), s2.dataset.asciiKit = "", s2.dataset.asciiCpu = "", s2.setAttribute("aria-hidden", "true"), s2.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;border-radius:inherit;z-index:-1", r.appendChild(s2);
    const S5 = n ? document.createElement("canvas") : null, j4 = S5?.getContext("2d", { willReadFrequently: true }) ?? null;
    if (n && !j4) return s2.remove(), L5.restore(), null;
    let z5 = q3(r), O3 = "#888888";
    const R5 = () => {
      const n2 = "function" == typeof t.graphite ? t.graphite() : t.graphite;
      O3 = A2(e2.ink(z5), r, z5 ? n2.dark : n2.light) ?? "#888888";
    };
    R5();
    let C5 = 1, T5 = 1, W3 = 1, q5 = 1, I5 = 1, H4 = 8, N4 = 12, B5 = new Float32Array(1), P3 = new Float32Array(1), Y4 = new Float32Array(1), X3 = null, G3 = 0, K4 = 0, Q3 = true, $3 = false, D4 = false, J3 = 0, U4 = 0, V3 = 0, Z3 = true;
    const _3 = () => !!(e2.reducedMotion() ?? I3()), tt2 = () => S2({ ...t.look(z5) }, x2(e2.kit)), et2 = (t2) => {
      const e3 = performance.now(), o = tt2(), a2 = _3();
      ((t3) => {
        N4 = E2("number" == typeof t3.cellSize && Number.isFinite(t3.cellSize) ? t3.cellSize : 11, 3, 96), H4 = N4 * E2("number" == typeof t3.cellAspect ? t3.cellAspect : 1, 0.3, 2);
        const e4 = Math.ceil(C5 / H4) * Math.ceil(T5 / N4);
        if (e4 > 9e3) {
          const t4 = Math.sqrt(e4 / 9e3);
          H4 *= t4, N4 *= t4;
        }
        q5 = Math.max(1, Math.ceil(C5 / H4)), I5 = Math.max(1, Math.ceil(T5 / N4)), B5.length !== q5 * I5 && (B5 = new Float32Array(q5 * I5), P3 = new Float32Array(q5 * I5), Y4 = new Float32Array(q5 * I5));
      })(o);
      const r2 = ((t3) => {
        const e4 = Array.from("string" == typeof t3.charset && t3.charset.length > 1 ? t3.charset : " .:-=+*#"), n2 = "dot" === t3.mark || void 0 !== t3.mark && "glyph" !== t3.mark && !("string" == typeof t3.charset), o2 = n2 ? "dot" : "scatter" === t3.glyphOrder ? "scatter" : "text" === t3.glyphOrder ? "text" : "tone", a3 = Math.max(1, Math.round(H4 * W3)), r3 = Math.max(1, Math.round(N4 * W3)), s3 = `${t3.fontWeight ?? 500} ${r3 * E2(t3.glyphScale ?? 0.8, 0.2, 1.4)}px ${t3.font ?? 'ui-monospace, "SF Mono", Menlo, Consolas, monospace'}`, i4 = [O3, s3, a3, r3, o2, n2 ? t3.dotScale ?? 0.68 : e4.join("")].join("|");
        if (X3?.key === i4) return X3;
        const c4 = n2 ? 9 : e4.length, l = "scatter" === o2 || "text" === o2 ? 12 : 1, h4 = X3?.canvas ?? document.createElement("canvas");
        h4.width = a3 * c4, h4.height = r3 * l;
        const u5 = h4.getContext("2d");
        u5.clearRect(0, 0, h4.width, h4.height), u5.fillStyle = O3, u5.font = s3, u5.textAlign = "center", u5.textBaseline = "middle";
        for (let o3 = 0; o3 < l; o3++) {
          u5.globalAlpha = 1 === l ? 1 : (o3 + 1) / l;
          for (let s4 = 1; s4 < c4; s4++) {
            const i5 = s4 * a3 + a3 / 2, c5 = o3 * r3 + r3 / 2;
            n2 ? (u5.beginPath(), u5.arc(i5, c5, Math.sqrt(s4 / 8) * Math.min(a3, r3) * 0.5 * (t3.dotScale ?? 0.68), 0, 2 * Math.PI), u5.fill()) : u5.fillText(e4[s4], i5, c5);
          }
        }
        return X3 = { key: i4, canvas: h4, order: o2, glyphs: c4, cw: a3, ch: r3 };
      })(o), i3 = "number" == typeof o.speed ? E2(o.speed, 0, 5) : 1, c3 = U4 ? Math.min(0.25, (t2 - U4) / 1e3) : 0;
      U4 = t2, a2 || (J3 += c3 * i3);
      let h3 = false;
      if (n && S5 && j4) {
        const [e4, o2] = n.resolution(C5, T5);
        S5.width === e4 && S5.height === o2 || (S5.width = e4, S5.height = o2), j4.setTransform(1, 0, 0, 1, 0, 0), j4.globalAlpha = 1, j4.fillStyle = "#000", j4.fillRect(0, 0, e4, o2), Z3 = n.paint({ pen: j4, width: e4, height: o2, w: C5, h: T5, scale: e4 / C5, now: t2, still: a2, dark: z5, box: (t3) => X2(s2, t3) });
        const r3 = j4.getImageData(0, 0, e4, o2).data;
        for (let t3 = 0, n2 = 0; t3 < I5; t3++) {
          const a3 = Math.min(o2 - 1, Math.floor((t3 + 0.5) / I5 * o2)) * e4;
          for (let t4 = 0; t4 < q5; t4++, n2++) B5[n2] = r3[4 * (a3 + Math.min(e4 - 1, Math.floor((t4 + 0.5) / q5 * e4)))] / 255;
        }
      } else !(function(t3, e4, n2, o2) {
        const { cols: a3, rows: r3, scale: s3 } = n2, i4 = n2.width / Math.max(1, n2.height), c4 = n2.cellHeight / Math.max(1, n2.height) * s3, l = o2 + 40, h4 = (t4) => {
          for (let n3 = 0, o3 = 0; n3 < r3; n3++) {
            const c5 = (n3 + 0.5) / r3, l2 = (c5 - 0.5) * s3;
            for (let r4 = 0; r4 < a3; r4++, o3++) {
              const h5 = (r4 + 0.5) / a3;
              e4[o3] = t4((h5 - 0.5) * i4 * s3, l2, h5, c5, r4, n3);
            }
          }
        };
        switch (t3) {
          case "flow": {
            const t4 = 0.08 * o2;
            return void h4((e5, n3) => {
              const o3 = x4(1.6 * e5 + t4, 1.6 * n3 + t4), a4 = x4(1.6 * e5 - t4 + 3.1, 1.6 * n3 - t4 + 3.1);
              return M3(0.28, 0.86, x4(1.8 * e5 + 1.6 * o3 + 0.6 * t4, 1.8 * n3 + 1.6 * a4 - 0.4 * t4));
            });
          }
          case "orb": {
            const t4 = 0.36, e5 = 0.25 * o2;
            let n3 = 0.8 * Math.cos(e5), a4 = 0.55, r4 = 0.6 * Math.sin(e5) + 0.6;
            const s4 = Math.hypot(n3, a4, r4);
            return n3 /= s4, a4 /= s4, r4 /= s4, void h4((e6, s5) => {
              const i5 = Math.hypot(e6, s5);
              if (i5 >= t4) return 0.35 * Math.exp(-((9 * (i5 - t4)) ** 2));
              const c5 = Math.sqrt(t4 * t4 - i5 * i5), l2 = Math.hypot(e6, s5, c5), h5 = e6 / l2, u5 = -s5 / l2, d3 = c5 / l2, M4 = Math.max(h5 * n3 + u5 * a4 + d3 * r4, 0), p4 = (1 - d3) ** 2.5, m4 = Math.atan2(h5, d3) + 0.35 * o2, g4 = Math.asin(f3(u5, -1, 1));
              return f3(0.85 * M4 + 0.5 * p4 + 0.12 * (0.5 + 0.25 * Math.sin(14 * g4) + 0.25 * Math.sin(6 * m4)), 0, 1);
            });
          }
          case "drift": {
            const t4 = 0.045 * o2;
            return void h4((e5, n3) => {
              const o3 = 1.15 * e5, a4 = 1.15 * n3, r4 = x4(0.7 * o3 + t4, 0.7 * a4 - 0.7 * t4), s4 = x4(0.7 * o3 + 4.3 - 0.8 * t4, 0.7 * a4 + t4 + 1.7);
              return M3(0.36, 0.74, x4(o3 + 1.3 * r4 + 0.4 * t4, a4 + 1.3 * s4 + 0.25 * t4));
            });
          }
          case "swell":
            return void h4((t4, e5) => {
              const n3 = Math.sin(((0.94 * t4 + 0.33 * e5) / 0.95 - o2 / 9) * m3), a4 = Math.sin(((0.6 * t4 - 0.8 * e5) / 0.58 - o2 / 13) * m3 + 0.9 * n3), r4 = Math.sin(((-0.29 * t4 + 0.96 * e5) / 0.36 + o2 / 17) * m3);
              return M3(0.3, 0.9, 0.5 + 0.5 * (0.5 * n3 + 0.35 * a4 + 0.15 * r4));
            });
          case "caustics": {
            const t4 = 0.12 * l, e5 = a3 * r3, n3 = b4(2 * e5);
            for (let o4 = 0; o4 < 2; o4++) {
              const c6 = 5.4 + 2.4 * o4, l2 = o4 * e5;
              for (let e6 = 0, h5 = 0; e6 < r3; e6++) {
                const u5 = ((e6 + 0.5) / r3 - 0.5) * s3;
                for (let e7 = 0; e7 < a3; e7++, h5++) {
                  const r4 = ((e7 + 0.5) / a3 - 0.5) * i4 * s3;
                  let d3 = (0 === o4 ? r4 : 0.8 * r4 + 0.6 * u5) * c6, f4 = (0 === o4 ? u5 : -0.6 * r4 + 0.8 * u5) * c6;
                  const M4 = 1.3 * Math.sin(0.45 * f4 + t4 * (1 + 0.3 * o4)), p4 = 1.3 * Math.cos(0.4 * d3 - t4 * (0.8 + 0.4 * o4));
                  d3 += M4, f4 += p4, n3[l2 + h5] = Math.sin(d3 + 1.4 * Math.sin(0.7 * f4 + t4)) + 0.9 * Math.sin(1.1 * f4 + 1.2 * Math.sin(0.8 * d3 - 1.3 * t4));
                }
              }
            }
            const o3 = n3.subarray(0, e5), c5 = n3.subarray(e5, 2 * e5);
            return void h4((e6, n4, s4, i5, l2, h5) => {
              const u5 = h5 * a3 + l2, d3 = w3(o3, u5, l2, h5, a3, r3), p4 = w3(c5, u5, l2, h5, a3, r3), m4 = 0.78 * (1 - M3(0.2, 1.5, Math.abs(o3[u5]) / d3)) + 0.16 * Math.exp(-Math.abs(o3[u5]) / (5 * d3)), g4 = 0.62 * (1 - M3(0.2, 1.5, Math.abs(c5[u5]) / p4)) + 0.16 * Math.exp(-Math.abs(c5[u5]) / (5 * p4)), y6 = Math.max(m4, g4) + 0.3 * Math.min(m4, g4);
              return f3(y6 * y6 * (0.85 + 0.15 * Math.sin(3 * t4 + 1.7 * e6 - 1.1 * n4)), 0, 0.78);
            });
          }
          case "contour": {
            const t4 = 0.02 * l, e5 = b4(a3 * r3);
            return h4((n3, o3, r4, s4, i5, c5) => {
              const l2 = 1.15 * n3 + t4, h5 = 1.15 * o3 - 0.6 * t4, u5 = 0.62 * y5(l2, h5) + 0.27 * y5(2.07 * l2 + 3.1, 2.07 * h5 + 3.1) + 0.11 * y5(4.3 * l2 - t4 + 7, 4.3 * h5 - t4 + 7) + 0.08 * Math.sin(2 * t4 + 0.8 * n3);
              return e5[c5 * a3 + i5] = 13 * u5, 0;
            }), void h4((t5, n3, o3, s4, i5, c5) => {
              const l2 = c5 * a3 + i5, h5 = e5[l2], u5 = Math.abs(d2(h5 + 0.5) - 0.5) / w3(e5, l2, i5, c5, a3, r3), f4 = (Math.floor(h5 + 0.5) % 5 + 5) % 5 < 0.5 ? 1 : 0;
              return (1 - M3(0.35, 1.25 - 0.25 * f4, u5)) * p3(0.55, 1, f4);
            });
          }
          case "aurora": {
            const t4 = 0.05 * l;
            return void h4((e5, n3, o3, a4, r4) => {
              let s4 = 0;
              for (let o4 = 0; o4 < 3; o4++) {
                const a5 = o4 / 2, i5 = e5 * (1.3 - 0.4 * a5) + 3.7 * o4, c5 = 0.3 * a5 - 0.28 + 0.16 * Math.sin(1.3 * i5 + t4 * (0.9 + 0.25 * o4) + 2 * o4) + 0.045 * Math.sin(3.4 * i5 - 1.5 * t4 + o4) - n3, l2 = c5 > 0 ? Math.exp(-c5 / (0.14 + 0.26 * a5)) * (0.45 + 0.55 * Math.exp(-c5 / 0.03)) : Math.exp(-c5 * c5 / 2e-4), h5 = 0.5 + 0.5 * Math.sin(2.1 * i5 + 0.9 * t4 + 1.7 * o4 + 0.7 * Math.sin(0.8 * i5 - 0.6 * t4)), u5 = p3(g3(r4, 7.1 * o4), y5(0.18 * r4 + 9 * o4, 0.7 * t4 + o4), 0.55);
                s4 = 1 - (1 - s4) * (1 - f3(l2 * (0.1 + 0.9 * h5 * h5) * (0.2 + 0.8 * u5) * (0.4 + 0.6 * a5) * 4.2, 0, 1));
              }
              return M3(0.12, 0.9, s4);
            });
          }
          case "ripple": {
            const t4 = 0.72;
            return void h4((e5, n3) => {
              const o3 = Math.floor(e5 / t4), a4 = Math.floor(n3 / t4);
              let r4 = 0;
              for (let s4 = -1; s4 <= 1; s4++) for (let i5 = -1; i5 <= 1; i5++) {
                const c5 = o3 + i5, h5 = a4 + s4, u5 = g3(c5, h5), f4 = g3(c5 + 7.3, h5 + 7.3), p4 = d2(0.3 * l / (5 + 5 * u5) * 4 + f4), m4 = Math.hypot(e5 - (c5 + 0.2 + 0.6 * u5) * t4, n3 - (h5 + 0.2 + 0.6 * f4) * t4), y6 = 0.62 * p4;
                r4 += Math.max(0, Math.cos(34 * (m4 - y6))) * Math.exp(-(((m4 - y6) / 0.11) ** 2)) * (1 - p4) ** 1.8 * M3(0, 0.06, p4) * (0.7 + 0.3 * u5);
              }
              return f3(1.25 * r4, 0, 1);
            });
          }
          case "halo": {
            const t4 = Math.min(0.46, 0.4 * i4), e5 = Math.min(0.34, 0.36 / Math.max(i4, 0.01) * 0.5 + 0.2), n3 = Math.min(t4, e5), o3 = 0.07 * l, a4 = 1 + 0.04 * Math.sin(3.1 * o3);
            return void h4((r4, s4) => {
              const i5 = r4 / t4, c5 = s4 / e5, l2 = Math.hypot(i5, c5), h5 = Math.atan2(c5, i5), u5 = 0.5 + 0.5 * y5(3.2 * h5 + o3, 0.5 * o3) * (0.6 + 0.4 * y5(7 * h5 - 1.2 * o3, 3 + 0.4 * o3)), d3 = (l2 - a4) * n3, p4 = Math.exp(-((d3 / 0.03) ** 2)), m4 = Math.exp(-Math.max(0, d3) / (0.1 + 0.08 * u5)) * M3(-0.04, 0.015, d3) * u5 * M3(0.36, 0.12, d3);
              return f3(p4 * (0.55 + 0.45 * u5) + 0.85 * m4, 0, 1);
            });
          }
          case "interference": {
            const t4 = 0.05 * l, e5 = 0.12 * Math.sin(t4) - 0.3, n3 = 0.07 * Math.cos(1.3 * t4), o3 = 0.3 + 0.1 * Math.cos(0.8 * t4), a4 = -0.06 * Math.sin(1.1 * t4), r4 = m3 / Math.max(4.6 * c4, 4e-3);
            return void h4((t5, s4) => M3(0.7, 2, Math.cos(Math.hypot(t5 - e5, s4 - n3) * r4) + Math.cos(Math.hypot(t5 - o3, s4 - a4) * r4)));
          }
          case "mesh": {
            const t4 = 0.07 * l, e5 = [];
            for (let n3 = 0; n3 < 4; n3++) {
              const o3 = 1.7 * n3, a4 = 0.3 + 0.07 * Math.sin(t4 + o3);
              e5.push([0.66 * Math.sin(t4 * (0.7 + 0.13 * o3) + o3), 0.34 * Math.cos(t4 * (0.9 - 0.07 * o3) + 1.3 * o3), a4 * a4, 0.8 - 0.1 * n3]);
            }
            return void h4((t5, n3) => {
              let o3 = 0;
              for (const [a4, r4, s4, i5] of e5) o3 += Math.exp(-((t5 - a4) ** 2 + (n3 - r4) ** 2) / s4) * i5;
              return M3(0.06, 1.1, o3);
            });
          }
          case "cascade": {
            const t4 = 1 / r3;
            return void h4((e5, n3, o3, a4, r4) => {
              let s4 = 0;
              for (let e6 = 0; e6 < 3; e6++) for (let n4 = 0; n4 < 2; n4++) {
                const o4 = 13.1 * e6 + 41.7 * n4;
                if (g3(r4, o4) < 1 - (0.5 - 0.15 * e6)) continue;
                const i5 = (0.045 + 0.07 * e6) * (0.75 + 0.5 * g3(r4, o4 + 2)), c5 = 0.12 + 0.16 * e6, h5 = d2(l * i5 + g3(r4, o4 + 5)) * (1 + 2 * c5) - c5 - a4;
                h5 < 0 || h5 > c5 || (s4 = Math.max(s4, h5 < 1.2 * t4 ? 0.55 + 0.22 * e6 : 0, (1 - h5 / c5) ** 1.7 * (0.28 + 0.3 * e6)));
              }
              return f3(s4, 0, 1);
            });
          }
          case "constellation": {
            const t4 = 0.23, e5 = 0.18 * l, n3 = Math.max(c4 / t4, 0.02), o3 = new Float64Array(18);
            let a4 = NaN, r4 = NaN;
            return void h4((s4, i5) => {
              const c5 = s4 / t4, l2 = i5 / t4, h5 = Math.floor(c5), u5 = Math.floor(l2);
              if (h5 !== a4 || u5 !== r4) {
                a4 = h5, r4 = u5;
                for (let t5 = -1; t5 <= 1; t5++) for (let n4 = -1; n4 <= 1; n4++) {
                  const a5 = h5 + n4, r5 = u5 + t5, s5 = g3(a5, r5), i6 = g3(a5 + 3.7, r5 + 3.7), c6 = 2 * (3 * (t5 + 1) + n4 + 1);
                  o3[c6] = a5 + 0.5 + 0.36 * Math.sin(e5 * (0.6 + s5) + 6.28 * s5), o3[c6 + 1] = r5 + 0.5 + 0.36 * Math.cos(e5 * (0.5 + i6) + 6.28 * i6);
                }
              }
              let d3 = 0, p4 = 0;
              for (let t5 = 0; t5 < 9; t5++) {
                const a5 = c5 - o3[2 * t5], r5 = l2 - o3[2 * t5 + 1], s5 = a5 * a5 + r5 * r5, i6 = 0.8 + 0.2 * Math.sin(3 * e5 + 1.7 * t5);
                p4 = Math.max(p4, Math.max(Math.exp(-s5 / (n3 * n3 * 1.6)), 0.38 * Math.exp(-s5 / (n3 * n3 * 7))) * i6);
                for (let e6 = t5 + 1; e6 < 9; e6++) {
                  const s6 = o3[2 * e6] - o3[2 * t5], i7 = o3[2 * e6 + 1] - o3[2 * t5 + 1], c6 = Math.hypot(s6, i7);
                  if (c6 > 1.35) continue;
                  const l3 = f3((a5 * s6 + r5 * i7) / (s6 * s6 + i7 * i7), 0, 1), h6 = Math.hypot(a5 - s6 * l3, r5 - i7 * l3);
                  d3 = Math.max(d3, (1 - M3(0.3 * n3, 0.75 * n3, h6)) * M3(1.35, 0.6, c6) * 0.72);
                }
              }
              return f3(Math.max(d3, p4), 0, 1);
            });
          }
          default:
            e4.fill(0, 0, a3 * r3);
        }
      })(o.scene ?? "none", B5, { cols: q5, rows: I5, width: C5, height: T5, cellHeight: N4, scale: "number" == typeof o.scale ? E2(o.scale, 0.2, 6) : 1 }, J3), h3 = true, Z3 = at2(o, t2, a2) || i3 > 0;
      ((t3) => {
        if (P3.fill(1), !t3) return;
        const e4 = (t4, e5, n3, o2, a3, r3) => {
          if (!(n3 > 0 && o2 > 0)) return;
          const s3 = t4 + n3 / 2, i4 = e5 + o2 / 2, c4 = Math.max(1, a3 * Math.min(C5, T5)), l = "ellipse" === r3 ? 0.71 * n3 : n3 / 2, h4 = "ellipse" === r3 ? 0.71 * o2 : o2 / 2;
          for (let t5 = 0, e6 = 0; t5 < I5; t5++) for (let n4 = 0; n4 < q5; n4++, e6++) {
            const o3 = Math.abs((n4 + 0.5) * H4 - s3), a4 = Math.abs((t5 + 0.5) * N4 - i4), u5 = "ellipse" === r3 ? (Math.hypot(o3 / l, a4 / h4) - 1) * Math.min(l, h4) : Math.max(o3 - l, a4 - h4);
            P3[e6] *= A3(0, c4, u5);
          }
        };
        if ("undefined" != typeof HTMLElement && t3 instanceof HTMLElement) {
          const n3 = X2(s2, t3);
          return void e4(n3.x, n3.y, n3.w, n3.h, 0.3, "ellipse");
        }
        if ("object" != typeof t3) return;
        if ("element" in t3) {
          const n3 = t3;
          if (!n3.element?.isConnected) return;
          const o2 = X2(s2, n3.element), a3 = n3.padding ?? 0;
          return void e4(o2.x - a3, o2.y - a3, o2.w + 2 * a3, o2.h + 2 * a3, n3.feather ?? 0.3, n3.shape ?? "ellipse");
        }
        if ("rects" in t3) {
          const e5 = t3, n3 = "function" == typeof e5.rects ? e5.rects() : e5.rects, o2 = e5.padding ?? 8, a3 = Math.max(1, e5.softness ?? 28), r3 = E2(e5.strength ?? 0.85, 0, 1), i4 = o2 + a3, c4 = s2.getBoundingClientRect();
          for (const t4 of n3) {
            const e6 = t4.left - c4.left, n4 = t4.top - c4.top, a4 = e6 + t4.width, s3 = n4 + t4.height;
            if (a4 < -i4 || s3 < -i4 || e6 > C5 + i4 || n4 > T5 + i4) continue;
            const l = Math.max(0, Math.floor((e6 - i4) / H4)), h4 = Math.min(q5 - 1, Math.floor((a4 + i4) / H4)), u5 = Math.max(0, Math.floor((n4 - i4) / N4)), d3 = Math.min(I5 - 1, Math.floor((s3 + i4) / N4));
            for (let t5 = u5; t5 <= d3; t5++) for (let c5 = l; c5 <= h4; c5++) {
              const l2 = (c5 + 0.5) * H4, h5 = (t5 + 0.5) * N4, u6 = Math.hypot(Math.max(e6 - l2, 0, l2 - a4), Math.max(n4 - h5, 0, h5 - s3)), d4 = t5 * q5 + c5;
              P3[d4] = Math.min(P3[d4], 1 - r3 * (1 - A3(o2, i4, u6)));
            }
          }
          return;
        }
        const n2 = t3;
        e4(n2.x * C5, n2.y * T5, n2.width * C5, n2.height * T5, n2.feather ?? 0.3, n2.shape ?? "ellipse");
      })(o.clear);
      const u4 = o.clear && "object" == typeof o.clear && "pointer" in o.clear ? o.clear.pointer : void 0, v6 = E2("number" == typeof u4 ? u4 : 0, 0, 1), L6 = o.contrast ?? 1, R6 = o.brightness ?? 0, G4 = 1 / Math.max(0.05, o.gamma ?? 1), K5 = !!o.invert, Q4 = 1 === L6 && 0 === R6 && 1 === G4 && !K5, { order: $4, glyphs: D5, cw: et3, ch: nt3 } = r2, ot3 = D5 - 1;
      k4.setTransform(1, 0, 0, 1, 0, 0), k4.clearRect(0, 0, s2.width, s2.height);
      for (let t3 = 0, e4 = 0; t3 < I5; t3++) {
        const n2 = Math.round(t3 * N4 * W3);
        for (let o2 = 0; o2 < q5; o2++, e4++) {
          let a3 = B5[e4];
          if (Q4 || (a3 = E2((a3 - 0.5) * L6 + 0.5 + R6, 0, 1), 1 !== G4 && (a3 = a3 ** G4), K5 && (a3 = 1 - a3)), a3 *= P3[e4], h3 && (a3 = Math.min(1, a3 + Y4[e4] * (P3[e4] + (1 - P3[e4]) * v6))), a3 <= 8e-3) continue;
          let s3 = 0, i4 = 0;
          if ("tone" === $4 || "dot" === $4) s3 = Math.round(Math.min(1, a3) * ot3);
          else {
            const e5 = F3(o2, t3);
            if ("text" === $4) {
              if (a3 < 0.6 * e5) continue;
              s3 = 1 + (o2 + 7 * t3) % ot3, i4 = Math.min(12, Math.ceil(12 * a3 * 1.4)) - 1;
            } else s3 = 1 + Math.min(ot3 - 1, Math.floor(e5 * ot3)), i4 = Math.min(12, Math.ceil(12 * a3)) - 1;
            if (i4 < 0) continue;
          }
          s3 <= 0 || k4.drawImage(r2.canvas, s3 * et3, i4 * nt3, et3, nt3, Math.round(o2 * H4 * W3), n2, et3, nt3);
        }
      }
      V3 = 0.8 * V3 + 0.2 * (performance.now() - e3), s2.dataset.painted = "";
    }, nt2 = { x: 0, y: 0, tx: 0, ty: 0, on: false, glow: 0 }, ot2 = [], at2 = (t2, n2, o) => {
      if (Y4.fill(0), o) return ot2.length = 0, false;
      const a2 = false !== e2.settings().cursor && ("none" !== t2.hover || !!t2.effects?.length);
      if (nt2.glow += 0.3 * ((nt2.on && a2 ? 1 : 0) - nt2.glow), nt2.x += 0.45 * (nt2.tx - nt2.x), nt2.y += 0.45 * (nt2.ty - nt2.y), nt2.glow > 0.02) {
        const t3 = Math.max(40, 0.16 * T5), e3 = Math.max(0, Math.floor((nt2.x - 2 * t3) / H4)), n3 = Math.min(q5 - 1, Math.ceil((nt2.x + 2 * t3) / H4)), o2 = Math.max(0, Math.floor((nt2.y - 2 * t3) / N4)), a3 = Math.min(I5 - 1, Math.ceil((nt2.y + 2 * t3) / N4));
        for (let r2 = o2; r2 <= a3; r2++) for (let o3 = e3; o3 <= n3; o3++) {
          const e4 = ((o3 + 0.5) * H4 - nt2.x) ** 2 + ((r2 + 0.5) * N4 - nt2.y) ** 2, n4 = Math.exp(-e4 / (t3 * t3)) * nt2.glow, a4 = r2 * q5 + o3;
          Y4[a4] += n4 * (0.14 + 0.7 * B5[a4]);
        }
      }
      for (let t3 = ot2.length - 1; t3 >= 0; t3--) {
        const e3 = ot2[t3], o2 = (n2 - e3.at) / 1600;
        if (o2 >= 1) {
          ot2.splice(t3, 1);
          continue;
        }
        const a3 = (1 - (1 - o2) ** 3) * T5 * 0.44, r2 = Math.max(1.2 * N4, 14), s3 = (1 - o2) ** 1.5, i3 = Math.max(0, Math.floor((e3.x - a3 - 2 * r2) / H4)), c3 = Math.min(q5 - 1, Math.ceil((e3.x + a3 + 2 * r2) / H4)), l = Math.max(0, Math.floor((e3.y - a3 - 2 * r2) / N4)), h3 = Math.min(I5 - 1, Math.ceil((e3.y + a3 + 2 * r2) / N4));
        for (let t4 = l; t4 <= h3; t4++) for (let n3 = i3; n3 <= c3; n3++) {
          const o3 = Math.hypot((n3 + 0.5) * H4 - e3.x, (t4 + 0.5) * N4 - e3.y) - a3, i4 = Math.exp(-((o3 / r2) ** 2)) * s3, c4 = t4 * q5 + n3;
          Y4[c4] += i4 * (0.3 + 0.6 * B5[c4]);
        }
      }
      return ot2.length > 0 || Math.abs((nt2.on && a2 ? 1 : 0) - nt2.glow) > 0.02;
    }, rt2 = (t2) => {
      const e3 = s2.getBoundingClientRect();
      return { x: t2.clientX - e3.left, y: t2.clientY - e3.top };
    }, st2 = (t2) => {
      const e3 = rt2(t2);
      nt2.tx = e3.x, nt2.ty = e3.y, nt2.on || (nt2.on = true, nt2.x = e3.x, nt2.y = e3.y), ut2();
    }, it2 = () => {
      nt2.on = false, ut2();
    }, ct2 = (t2) => {
      const n2 = e2.settings();
      if (0 !== t2.button || false === n2.tap || false === n2.cursor || _3() || "undefined" != typeof Element && t2.target instanceof Element && t2.target.closest("button, a, input, select, summary, textarea, label")) return;
      const o = rt2(t2);
      ot2.push({ x: o.x, y: o.y, at: performance.now() }), ot2.length > 4 && ot2.shift(), ut2();
    };
    n || (r.addEventListener("pointermove", st2, { passive: true }), r.addEventListener("pointerleave", it2), r.addEventListener("pointercancel", it2), r.addEventListener("pointerdown", ct2));
    const lt2 = () => D4 || $3 || !Q3 || document.hidden, ht2 = (t2) => {
      K4 = 0, lt2() ? U4 = 0 : (et2(t2), !_3() && Z3 && (G3 = setTimeout(() => {
        G3 = 0, lt2() || (K4 = requestAnimationFrame(ht2));
      }, Math.max(1e3 / (n ? 20 : 12), 5 * V3))));
    }, ut2 = () => {
      K4 || G3 || lt2() || (K4 = requestAnimationFrame(ht2));
    }, dt2 = () => {
      lt2() || (G3 && (clearTimeout(G3), G3 = 0), K4 || (K4 = requestAnimationFrame(ht2)));
    }, ft2 = () => {
      D4 || (W3 = Math.min(2, "number" == typeof devicePixelRatio && devicePixelRatio || 1), C5 = Math.max(1, s2.clientWidth || r.clientWidth || 1), T5 = Math.max(1, s2.clientHeight || r.clientHeight || 1), s2.width = Math.round(C5 * W3), s2.height = Math.round(T5 * W3), dt2());
    };
    ft2();
    const Mt2 = "function" == typeof ResizeObserver ? new ResizeObserver(ft2) : null;
    Mt2?.observe(r);
    const pt2 = "function" == typeof IntersectionObserver ? new IntersectionObserver(([t2]) => {
      Q3 = t2.isIntersecting, U4 = 0, Q3 && ut2();
    }, { rootMargin: "64px" }) : null;
    pt2?.observe(r);
    const mt2 = () => {
      U4 = 0, dt2();
    };
    document.addEventListener("visibilitychange", mt2);
    const gt2 = "function" == typeof matchMedia ? matchMedia("(prefers-reduced-motion: reduce)") : null;
    gt2?.addEventListener?.("change", mt2);
    const yt2 = () => {
      D4 || (z5 = q3(r), R5(), dt2());
    }, xt2 = "function" == typeof matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
    xt2?.addEventListener?.("change", yt2);
    const vt2 = "function" == typeof MutationObserver ? new MutationObserver(yt2) : null;
    for (const t2 of [document.documentElement, document.body]) t2 && vt2?.observe(t2, { attributes: true, attributeFilter: ["class", "data-theme", "data-mode", "style"] });
    const bt2 = () => {
      "object" == typeof tt2().clear && tt2().clear && "rects" in tt2().clear && dt2();
    };
    addEventListener("scroll", bt2, { passive: true, capture: true });
    const wt = "object" == typeof document.fonts ? document.fonts : null, kt2 = () => {
      X3 = X3 && { ...X3, key: "" }, dt2();
    };
    return wt?.addEventListener?.("loadingdone", kt2), { field: null, canvas: s2, kick: ut2, still: _3, refresh() {
      D4 || (z5 = q3(r), R5(), dt2());
    }, play() {
      $3 && ($3 = false, U4 = 0, dt2());
    }, pause() {
      $3 = true, G3 && (clearTimeout(G3), G3 = 0), K4 && (cancelAnimationFrame(K4), K4 = 0);
    }, destroy() {
      D4 || (D4 = true, G3 && clearTimeout(G3), K4 && cancelAnimationFrame(K4), Mt2?.disconnect(), pt2?.disconnect(), vt2?.disconnect(), document.removeEventListener("visibilitychange", mt2), gt2?.removeEventListener?.("change", mt2), xt2?.removeEventListener?.("change", yt2), removeEventListener("scroll", bt2, { capture: true }), wt?.removeEventListener?.("loadingdone", kt2), r.removeEventListener("pointermove", st2), r.removeEventListener("pointerleave", it2), r.removeEventListener("pointercancel", it2), r.removeEventListener("pointerdown", ct2), s2.remove(), L5.restore());
    } };
  }
  function j3(t, n, o, a2, r = z4, s2 = true) {
    const i3 = (t2, e2) => "letters" === t2.texture && "dot" !== e2.mark && "scatter" !== e2.glyphOrder, c3 = T4(s2), l = (t2, e2) => {
      const o2 = n(t2, e2), a3 = c3(t2);
      return { ...o2, ...i3(t2, o2) ? R4(t2, r) : {}, ...a3 ? { hover: "none", effects: [...o2.effects ?? [], a3] } : {}, ...t2.look };
    }, h3 = (e2) => {
      const a3 = t.settings(), r2 = i3(a3, n(a3, e2)) ? C4 : o;
      return e2 ? r2.dark : r2.light;
    };
    if (k3(t)) return L4({ context: t, look: (e2) => l(t.settings(), e2), graphite: () => ({ light: h3(false), dark: h3(true) }) });
    let u4 = null;
    if (u4 = y4({ host: t.host, kit: t.kit, layer: "under", glyphs: a2 && (() => a2(t.settings())), look: (e2) => l(t.settings(), e2), ink: (e2) => t.ink(e2) ?? h3(e2), reducedMotion: t.reducedMotion, onFail: () => {
      u4 = null, t.onFail();
    } }), !u4) return null;
    const d3 = u4.canvas;
    return { get field() {
      return u4?.field ?? null;
    }, get canvas() {
      return u4?.canvas ?? d3;
    }, refresh() {
      u4?.refresh();
    }, play() {
      u4?.field.play();
    }, pause() {
      u4?.field.pause();
    }, destroy() {
      u4?.destroy(), u4 = null;
    } };
  }
  function T4(t = true) {
    const e2 = /* @__PURE__ */ new Map();
    return (n) => {
      const o = true === n.cursor || void 0 === n.cursor ? t : n.cursor;
      return o && "object" == typeof o ? o : v3(o) ? (e2.has(o) || e2.set(o, y3(o)), e2.get(o)) : null;
    };
  }
  function Y3(e2) {
    const { scene: n, charset: o, hover: a2, middle: s2 = P2, feather: i3 = 0.3, graphite: c3 = q4 } = e2, l = e2.mark ?? "glyph", h3 = "string" == typeof a2 && !v3(a2);
    return { id: e2.id, name: e2.name, description: e2.description, cellSize: e2.cellSize, speed: e2.speed ?? 1, cursor: e2.cursor ?? true, opacity: e2.opacity, mount(r) {
      const u4 = j3(r, (r2, c4) => {
        const u5 = H3(r2, l);
        return { scene: n, color: "ink", shade: 0, background: "transparent", vignette: 0, speed: r2.speed, maxPixelRatio: 2, levels: "none", blend: "on", ..."dot" === u5 ? { mark: "dot", ...B4(r2) } : { mark: "glyph", charset: r2.charset ?? o, ...N3(r2) }, hover: S4(r2, h3 ? a2 : "lantern"), lantern: { radius: 0.16, strength: 0.75, trail: 0.9, follow: 9 }, trail: { strength: 1, radius: 0.42 }, fluid: { radius: 0.09, refraction: 0.03, glow: 0.6 }, clear: u3(r2, { padding: 0, feather: i3, shape: "ellipse", pointer: 0.8 }, s2), ...e2.tune?.(r2, c4) };
      }, c3, "dot" === l ? (t) => ({ ...N3(t), charset: o }) : void 0, z4, !!h3 || a2);
      if (!u4) return u4;
      const { host: d3 } = r, f4 = (t) => {
        const e3 = r.settings();
        if (0 !== t.button || false === e3.tap || false === e3.cursor || "undefined" != typeof Element && t.target instanceof Element && t.target.closest("button, a, input, select, summary, textarea, label")) return;
        const n2 = u4.canvas.getBoundingClientRect();
        u4.field?.pulse({ x: t.clientX - n2.left, y: t.clientY - n2.top, strength: 1 });
      };
      d3.addEventListener("pointerdown", f4);
      const M4 = e2.extra?.(r, u4), p4 = u4.destroy.bind(u4);
      return Object.assign(u4, { destroy() {
        d3.removeEventListener("pointerdown", f4), M4?.(), p4();
      } });
    } };
  }
  var d2, f3, M3, p3, m3, v4, b4, E2, A3, F3, S4, z4, R4, C4, W2, q4, I4, H3, N3, B4, P2;
  var init_chunk_QMKXMEVD = __esm({
    "node_modules/asciify-engine/dist/kit/chunk-QMKXMEVD.js"() {
      init_chunk_UBV7JILQ();
      init_chunk_ESFWKWGY();
      init_chunk_AF66E6Z5();
      init_chunk_Q3YXON5L();
      d2 = (t) => t - Math.floor(t);
      f3 = (t, e2, n) => t < e2 ? e2 : t > n ? n : t;
      M3 = (t, e2, n) => {
        const o = f3((n - t) / (e2 - t), 0, 1);
        return o * o * (3 - 2 * o);
      };
      p3 = (t, e2, n) => t + (e2 - t) * n;
      m3 = 6.2831853;
      v4 = new Float32Array(0);
      b4 = (t) => v4.length >= t ? v4 : v4 = new Float32Array(t);
      E2 = (t, e2, n) => t < e2 ? e2 : t > n ? n : t;
      A3 = (t, e2, n) => {
        const o = E2((n - t) / Math.max(e2 - t, 1e-6), 0, 1);
        return o * o * (3 - 2 * o);
      };
      F3 = (t, e2) => {
        const n = 43758.5453 * Math.sin(127.1 * t + 311.7 * e2);
        return n - Math.floor(n);
      };
      S4 = (t, e2) => false === t.cursor ? "none" : "trail" === t.cursor || "fluid" === t.cursor || "lantern" === t.cursor ? t.cursor : e2;
      z4 = " abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
      R4 = (t, e2 = z4) => ({ glyphOrder: "scatter", cellAspect: 0.5, glyphScale: 0.78, blend: "off", ...t.charset ?? e2 ? { charset: t.charset ?? e2 } : {} });
      C4 = { light: "#3f3d39", dark: "#d2cfc8" };
      W2 = () => "number" == typeof innerWidth && innerWidth < 760;
      q4 = { light: "#86847e", dark: "#7c7a74" };
      I4 = { light: "#8f8d86", dark: "#64625d" };
      H3 = (t, e2) => t.mark ?? (t.charset || t.look?.charset ? "glyph" : e2);
      N3 = (t) => ({ font: '"Geist Mono", ui-monospace, "SF Mono", Menlo, monospace', fontWeight: 400, cellSize: t.cellSize, cellAspect: 0.62, glyphScale: 0.86 });
      B4 = (t) => ({ cellSize: t.cellSize, cellAspect: 1, dotScale: 0.68 });
      P2 = { x: 0.18, y: 0.2, width: 0.64, height: 0.6, feather: 0.3, shape: "ellipse", pointer: 0.8 };
    }
  });

  // node_modules/asciify-engine/dist/kit/chunk-V5VP7FIE.js
  var i2;
  var init_chunk_V5VP7FIE = __esm({
    "node_modules/asciify-engine/dist/kit/chunk-V5VP7FIE.js"() {
      init_chunk_QMKXMEVD();
      init_chunk_UBV7JILQ();
      i2 = Y3({ id: "drift", name: "Drift", description: "Characters that drift slowly in broad lobes and stay clear around your content.", cellSize: 11, scene: "drift", charset: " .:-=+*#", hover: "trail", graphite: I4, middle: false, feather: 0.2, tune: (r) => ({ scale: W2() ? "dot" === r.mark ? 1.8 : 1.6 : 1, brightness: "dot" === r.mark ? 0 : 0.05, blend: "auto", lantern: { radius: 0.16, strength: 0.35, trail: 0.6, follow: 9 }, trail: { strength: 0.9, radius: "dot" === r.mark ? 0.4 : 0.32 }, ...r.clear ? { clear: u3(r, { padding: 32, feather: 0.2, shape: "rect" }) } : {} }) });
    }
  });

  // node_modules/asciify-engine/dist/kit.js
  init_chunk_V5VP7FIE();
  init_chunk_UBV7JILQ();
  init_chunk_AF66E6Z5();

  // drift-background.src.js
  var DRIFT_SETTINGS = Object.freeze({
    palette: "#717171",
    cellSize: 9,
    speed: 1,
    opacity: 1,
    cursor: "lantern",
    mark: "glyph",
    dither: 0
  });
  var SPECK_RATIO = 0.0114;
  var FIRST_GLYPH_TONE = 1 / 7;
  var brandSpecks = b3({
    name: "brand-specks",
    // r/g/b 由主题 Token 写入，ratio 是命中率，first 是第一个可见字形的色调档位
    params: { r: 0.08, g: 0.33, b: 0.66, ratio: SPECK_RATIO, first: FIRST_GLYPH_TONE },
    animate: true,
    shade: `
    // \u5F15\u64CE\u6302\u4E0A\u4EFB\u4F55 effect \u4E4B\u540E\uFF0C\u7740\u8272\u5668\u4F1A\u628A\u300C\u6709\u8272\u8C03\u7684\u683C\u5B50\u300D\u7684\u5B57\u5F62\u7D22\u5F15\u4E0B\u9650\u62AC\u5230 1\uFF1A
    //   if (tone > .008) index = clamp(index + floor(fxGlyph + .5), 1., uCount - 1.);
    // \u539F\u751F\u4F1A\u7559\u767D\uFF08index 0 = \u7A7A\u683C\uFF09\u7684\u6697\u683C\u4E8E\u662F\u5168\u88AB\u753B\u6210 '.'\uFF0C\u5B9E\u6D4B\u8986\u76D6\u7387\u4ECE 28% \u7FFB\u5230 57%\uFF0C
    // \u770B\u8D77\u6765\u5C31\u662F\u300C\u6574\u5C4F\u94FA\u6EE1\u70B9\u300D\u3002
    //
    // \u539F\u751F\u7D22\u5F15\u662F index = floor(tone * (uCount - 1))\uFF0C\u6240\u4EE5 tone < 1/(uCount-1) \u7684\u683C\u5B50
    // \u672C\u6765\u5C31\u8BE5\u662F\u7A7A\u683C\u3002\u8FD9\u91CC\u6309\u540C\u4E00\u4E2A\u6863\u4F4D\u5207\u4E00\u5200\uFF1A\u4E0D\u591F\u4E00\u4E2A\u5B57\u5F62\u6863\u7684\u8272\u8C03\u5F52\u96F6\uFF08\u7559\u767D\uFF09\uFF0C
    // \u591F\u7684\u539F\u6837\u900F\u8FC7\u3002\u5BC6\u5EA6\u3001\u5B57\u5F62\u9009\u62E9\u3001\u4EE5\u53CA\u6307\u9488\u5149\u6591\u90A3\u5708\u6E10\u9690\u5168\u90E8\u56DE\u5230\u4E0D\u6302 effect \u65F6\u7684\u6837\u5B50\uFF0C
    // \u4E0D\u9700\u8981\u518D\u5BF9\u5149\u6591\u505A\u4EFB\u4F55\u7279\u6B8A\u5904\u7406 \u2014\u2014 \u62AC\u5347\u662F\u5F15\u64CE\u81EA\u5DF1\u53E0\u5728 tone \u4E0A\u7684\uFF0C\u5207\u5206\u70B9\u4E00\u81F4\u6027\u5DF2\u7ECF\u4FDD\u4F4F\u4E86\u5B83\u3002
    tone *= step(params.first, tone);

    // \u6BCF\u683C\u4E00\u6B21\u7A33\u5B9A\u62BD\u7B7E\uFF1A\u547D\u4E2D\u7684\u683C\u5B50\u4E00\u76F4\u662F\u84DD\u7684\uFF0C\u5B57\u7B26\u6D41\u8FC7\u6765\u5C31\u67D3\u84DD
    // \uFF08\u4E0D\u505A\u6309\u65F6\u95F4\u7684\u91CD\u65B0\u62BD\u7B7E\uFF1A\u4E24\u8F6E\u968F\u673A\u6570\u505A\u63D2\u503C\u4F1A\u8BA9\u547D\u4E2D\u7387\u5728 0 \u5230 2\xD7\u76EE\u6807\u4E4B\u95F4\u6446\u52A8\uFF09
    float roll = hash(cell + vec2(11.3, 4.7));
    float picked = step(roll, params.ratio);
    // \u547D\u4E2D\u683C\u518D\u6309\u5404\u81EA\u7684\u76F8\u4F4D\u7F13\u6162\u547C\u5438\uFF0C\u6D53\u6DE1\u5728 0.86\u20131 \u4E4B\u95F4\uFF0C\u907F\u514D\u4E00\u7247\u6B7B\u84DD
    float phase = hash(cell + vec2(29.1, 71.3));
    float shimmer = mix(0.86, 1.0, 0.5 + 0.5 * sin(time * 0.35 + phase * 6.28318));
    ink = vec3(params.r, params.g, params.b);
    inkAmount = picked * shimmer;
  `
  });
  function toUnitRgb(css) {
    const text = String(css || "").trim();
    const hex = text.match(/^#([\da-f]{3}|[\da-f]{6})$/i);
    if (hex) {
      const value = hex[1].length === 3 ? hex[1].split("").map((c3) => c3 + c3).join("") : hex[1];
      return [0, 2, 4].map((i3) => parseInt(value.slice(i3, i3 + 2), 16) / 255);
    }
    const rgb = text.match(/^rgba?\(([^)]+)\)$/i);
    if (rgb) {
      const parts = rgb[1].split(/[\s,/]+/).filter(Boolean).map(Number);
      if (parts.length >= 3 && parts.slice(0, 3).every(Number.isFinite)) {
        return parts.slice(0, 3).map((n) => Math.min(1, Math.max(0, n / 255)));
      }
    }
    return null;
  }
  function readToken(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }
  function speckRatio() {
    const value = parseFloat(readToken("--drift-accent-ratio"));
    return Number.isFinite(value) && value > 0 && value < 1 ? value : SPECK_RATIO;
  }
  function applySpeckInk() {
    const rgb = toUnitRgb(readToken("--drift-accent"));
    if (!rgb) return false;
    const { r, g: g4, b: b5, ratio } = brandSpecks.params;
    const next = { ratio: speckRatio() };
    [next.r, next.g, next.b] = rgb;
    if (r === next.r && g4 === next.g && b5 === next.b && ratio === next.ratio) return false;
    Object.assign(brandSpecks.params, next);
    return true;
  }
  function driftPalette() {
    return getComputedStyle(document.documentElement).getPropertyValue("--drift-ink").trim() || DRIFT_SETTINGS.palette;
  }
  var handle = null;
  var clearObserver = null;
  var themeObserver = null;
  var sizeObserver = null;
  var clearFrame = 0;
  var readyTimer = null;
  var cpuReadyTimer = null;
  var destroyed = false;
  var host = null;
  var layer = null;
  var narrowBound = false;
  var clearRect = null;
  var clearRects = [];
  var CLEAR_VERTICAL_INSET = 96;
  var narrowQuery = window.matchMedia("(max-width: 639px)");
  function activeCopy() {
    return document.querySelector(".main .pane:not([hidden])") || document.querySelector(".main");
  }
  function isNarrow() {
    return document.documentElement.clientWidth <= 639;
  }
  function narrowOpacity() {
    const raw = getComputedStyle(document.documentElement).getPropertyValue("--drift-narrow-opacity").trim();
    const value = parseFloat(raw);
    return Number.isFinite(value) && value > 0 ? value : 0.4;
  }
  function readClearRects() {
    const bounds = activeCopy().getBoundingClientRect();
    const height = Math.max(1, bounds.height - CLEAR_VERTICAL_INSET * 2);
    const next = {
      left: bounds.left,
      top: bounds.top + (bounds.height - height) / 2,
      width: bounds.width,
      height
    };
    if (!clearRect || clearRect.left !== next.left || clearRect.top !== next.top || clearRect.width !== next.width || clearRect.height !== next.height) {
      clearRect = next;
      clearRects = [next];
    }
    return clearRects;
  }
  function ink() {
    return isNarrow() ? { clear: false, opacity: narrowOpacity() } : { clear: readClearRects, opacity: 1 };
  }
  function syncClear() {
    clearFrame = 0;
    if (handle && !destroyed) handle.update(ink());
  }
  function scheduleClear() {
    if (clearFrame || !handle || destroyed) return;
    clearFrame = requestAnimationFrame(syncClear);
  }
  var resizeTimer = 0;
  function onNarrowChange() {
    if (handle && !destroyed) handle.update(ink());
  }
  function onWindowResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(onNarrowChange, 120);
  }
  function canvasOffset(event) {
    const canvas = handle?.field?.canvas;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }
  var pointerCount = 0;
  function onPointerMove(event) {
    if (!handle?.field) return;
    const at2 = canvasOffset(event);
    if (at2) {
      handle.field.pointer(at2.x, at2.y);
      pointerCount += 1;
    }
  }
  function onPointerLeave() {
    if (handle?.field) handle.field.pointer(null);
  }
  function onPointerDown(event) {
    if (!handle?.field || event.button > 0) return;
    const at2 = canvasOffset(event);
    if (at2) {
      handle.field.pulse({ x: at2.x, y: at2.y, strength: 0.6 });
      pointerCount += 1;
    }
  }
  var pointerBound = false;
  function bindPointer() {
    if (pointerBound) return;
    window.addEventListener("pointermove", onPointerMove, { passive: true, capture: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true, capture: true });
    document.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("pointercancel", onPointerLeave);
    pointerBound = true;
  }
  function unbindPointer() {
    if (!pointerBound) return;
    window.removeEventListener("pointermove", onPointerMove, { capture: true });
    window.removeEventListener("pointerdown", onPointerDown, { capture: true });
    document.removeEventListener("pointerleave", onPointerLeave);
    document.removeEventListener("pointercancel", onPointerLeave);
    pointerBound = false;
  }
  function clearPending() {
    clearTimeout(readyTimer);
    clearTimeout(cpuReadyTimer);
    readyTimer = null;
    cpuReadyTimer = null;
  }
  function cleanupRenderer() {
    clearPending();
    if (clearFrame) cancelAnimationFrame(clearFrame);
    clearFrame = 0;
    clearTimeout(resizeTimer);
    window.removeEventListener("resize", onWindowResize);
    if (narrowBound) {
      if (narrowQuery.removeEventListener) narrowQuery.removeEventListener("change", onNarrowChange);
      else if (narrowQuery.removeListener) narrowQuery.removeListener(onNarrowChange);
      narrowBound = false;
    }
    if (clearObserver) clearObserver.disconnect();
    clearObserver = null;
    if (themeObserver) themeObserver.disconnect();
    themeObserver = null;
    if (sizeObserver) sizeObserver.disconnect();
    sizeObserver = null;
    unbindPointer();
    if (handle) handle.destroy();
    handle = null;
    clearRect = null;
    clearRects = [];
    if (host) delete host.dataset.backgroundReady;
  }
  function fail(error) {
    if (destroyed) return;
    console.warn("Drift background unavailable; keeping the dotted fallback.", error);
    cleanupRenderer();
    window.InkstoneDottedGlow?.resume();
  }
  function ready() {
    if (!handle || destroyed) return;
    clearPending();
    host.dataset.backgroundReady = "drift";
    window.InkstoneDottedGlow?.pause();
  }
  function mount() {
    if (handle || destroyed) return;
    host = document.querySelector(".stage");
    layer = document.querySelector("#driftField");
    const main = document.querySelector(".main");
    if (!host || !main) return;
    try {
      applySpeckInk();
      handle = a(layer || host, {
        preset: i2,
        ...DRIFT_SETTINGS,
        ...ink(),
        palette: driftPalette(),
        // look 会叠在预设自己的 tune 之上：只带 effects，不覆盖 drift 的
        // scale / brightness / blend / lantern 调校
        look: { effects: [brandSpecks] },
        globalLook: false,
        cpuFallback: true
      });
      if (!handle.supported) {
        cleanupRenderer();
        return;
      }
      bindPointer();
      clearObserver = new MutationObserver(() => {
        if (handle) handle.update(ink());
      });
      clearObserver.observe(main, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["hidden"]
      });
      if (window.ResizeObserver) {
        sizeObserver = new ResizeObserver(scheduleClear);
        document.querySelectorAll(".main .pane").forEach((pane) => sizeObserver.observe(pane));
      }
      document.fonts?.ready.then(scheduleClear).catch(() => {
      });
      document.fonts?.addEventListener?.("loadingdone", scheduleClear);
      themeObserver = new MutationObserver(() => {
        if (!handle) return;
        handle.update({ palette: driftPalette(), opacity: isNarrow() ? narrowOpacity() : 1 });
        applySpeckInk();
      });
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"]
      });
      window.addEventListener("resize", onWindowResize);
      if (narrowQuery.addEventListener) {
        narrowQuery.addEventListener("change", onNarrowChange);
        narrowBound = true;
      } else if (narrowQuery.addListener) {
        narrowQuery.addListener(onNarrowChange);
        narrowBound = true;
      }
      readyTimer = setTimeout(() => fail(new Error("Drift first frame timed out.")), 8e3);
      if (handle.field) {
        handle.field.ready.then(ready).catch(fail);
      } else {
        cpuReadyTimer = setTimeout(ready, 180);
      }
    } catch (error) {
      fail(error);
    }
  }
  function destroy() {
    if (destroyed) return;
    destroyed = true;
    cleanupRenderer();
    window.InkstoneDottedGlow?.resume();
  }
  window.InkstoneDrift = {
    settings: DRIFT_SETTINGS,
    getPalette: driftPalette,
    // 散点着色参数（品牌蓝 + 命中率），供验收断言与调试
    getSpecks: () => ({ ...brandSpecks.params }),
    specks: brandSpecks,
    getClearRect: () => {
      readClearRects();
      return clearRect ? { ...clearRect } : null;
    },
    getHandle: () => handle,
    // 已转发的指针事件数：验收断言用它确认光斑链路是通的（0 就是又断了）
    getPointerEvents: () => pointerCount,
    destroy
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  } else {
    mount();
  }
  window.addEventListener("pagehide", (event) => {
    if (!event.persisted) destroy();
  });
})();
