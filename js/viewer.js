// Visite 360° : glisser pour regarder autour, molette pour zoomer
(()=>{const d=document.getElementById('v3'),c=d.querySelector('canvas'),g=c.getContext('webgl');
const pr=g.createProgram();
[[g.VERTEX_SHADER,'attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0,1);}'],
[g.FRAGMENT_SHADER,'precision highp float;varying vec2 v;uniform sampler2D t;uniform float y,x,f,a;void main(){float k=tan(f/2.);vec3 r=normalize(vec3(v.x*k*a,v.y*k,-1.));r=vec3(r.x,r.y*cos(x)-r.z*sin(x),r.y*sin(x)+r.z*cos(x));gl_FragColor=texture2D(t,vec2(fract((atan(r.x,-r.z)+y)/6.2831853+.5),.5-asin(r.y)/3.14159265));}']
].forEach(([type,src])=>{const s=g.createShader(type);g.shaderSource(s,src);g.compileShader(s);g.attachShader(pr,s)});
g.linkProgram(pr);g.useProgram(pr);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);
g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
g.bindTexture(g.TEXTURE_2D,g.createTexture());
[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T].forEach(k=>g.texParameteri(g.TEXTURE_2D,k,g.CLAMP_TO_EDGE));
g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);
const u=n=>g.getUniformLocation(pr,n);
let yaw=0,pitch=0,fov=1.35,last,auto=true,raf;
const load=i=>{if(!window.PANO){const s=document.createElement('script');s.src='js/pano-data.js';s.onload=()=>load(i);document.body.appendChild(s);return}
const im=new Image();im.onload=()=>{g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);yaw=pitch=0;auto=true};im.src=PANO[i]};
const frame=()=>{if(!d.open)return;c.width=c.clientWidth;c.height=c.clientHeight;g.viewport(0,0,c.width,c.height);
if(auto&&!calm)yaw+=.0015;g.uniform1f(u('y'),yaw);g.uniform1f(u('x'),pitch);g.uniform1f(u('f'),fov);g.uniform1f(u('a'),c.width/c.height);
g.drawArrays(g.TRIANGLES,0,3);raf=requestAnimationFrame(frame)};
c.onpointerdown=e=>{last=[e.clientX,e.clientY];auto=false;c.setPointerCapture(e.pointerId)};
c.onpointermove=e=>{if(!last)return;yaw-=(e.clientX-last[0])*.004;pitch=Math.max(-1.2,Math.min(1.2,pitch+(e.clientY-last[1])*.004));last=[e.clientX,e.clientY]};
c.onpointerup=c.onpointercancel=()=>last=null;
c.onwheel=e=>{e.preventDefault();fov=Math.max(.6,Math.min(1.7,fov+e.deltaY*.001))};
document.addEventListener('click',e=>{const t=s=>e.target.closest(s);
if(t('[data-3d]')){d.showModal();load(0);cancelAnimationFrame(raf);raf=requestAnimationFrame(frame)}
if(t('[data-p]'))load(+t('[data-p]').dataset.p);if(t('[data-vx]'))d.close()});
})();
