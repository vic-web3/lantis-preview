let environment=0,coreMode=0,sceneTime=0,tick=0;const waterCanvas=document.getElementById("currents"),gl=waterCanvas.getContext("webgl",{alpha:!1});let renderOcean;if(gl){let s=function(a,o){const r=gl.createShader(a);if(gl.shaderSource(r,o),gl.compileShader(r),!gl.getShaderParameter(r,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(r));gl.attachShader(t,r)};var add=s;const t=gl.createProgram();s(gl.VERTEX_SHADER,"attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"),s(gl.FRAGMENT_SHADER,`precision highp float;
 uniform float t,mode;uniform vec2 res;
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 float waves(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*noise(p+vec2(t*.24,t*.51));p=mat2(1.91,.58,-.58,1.91)*p+12.;a*=.53;}return s;}
 void main(){
 vec2 uv=gl_FragCoord.xy/res;float x=(uv.x-.5)*res.x/res.y,y=uv.y;
 vec3 col;
 if(mode<1.5){
 float u=x/(.6+y)+.04*sin(t*.32);float rays=pow(noise(vec2(u*22.,t*.2)),3.)+.45*noise(vec2(u*75.,t*.13));
 col=mix(vec3(.004,.022,.063),vec3(.015,.35,.45),pow(y,2.2)*(.32+.68*exp(-abs(x+.25))));
 col+=vec3(.15,.52,.58)*rays*pow(y,1.6)*.55;
 col+=vec3(.25,.64,.66)*pow(y,18.)*waves(vec2(x*6.,y*32.));
 for(int i=1;i<4;i++){float z=float(i);vec2 p=vec2(x+.02*sin(y*9.+t*.3+z),y-t*.012*z)*z*12.;col+=vec3(.5,.85,1.)*step(.935,hash(floor(p)))*(1.-smoothstep(.0,.04,length(fract(p)-.5)))*(.23+.2*sin(t+floor(p.x)));}
 }else{
 bool dawn=mode>2.5&&mode<3.5;bool glint=mode>3.5;
 float h=glint?1.15:.41;float d=h-y;float sx=dawn?.23:-.2;
 vec3 horizon=dawn?vec3(1.,.56,.3):vec3(.48,.68,.78);
 vec3 light=dawn||glint?vec3(1.,.72,.4):vec3(.55,.84,1.);
 if(d<0.){
 float a=-d;col=mix(horizon,vec3(.014,.06,.15),1.-exp(-a*5.));
 float clouds=waves(vec2(x*2.+t*.012,a*15.));col*=.68+.43*clouds;
 float dist=length(vec2(x-sx,a-.057));col+=light*(.52*exp(-dist*6.)+1.-smoothstep(.026,.028,dist));
 }else{
 float z=1./(.058+d);vec2 p=vec2(x*z*2.,z*6.);float n=waves(p);float slope=(waves(p+vec2(.0,.053))-n)*15.;
 float refl=pow(max(.0,.5+slope*.42),3.);float shine=exp(-abs(x-sx+.16*(n-.5))/(.036+d*.24));
 col=mix(vec3(.012,.055,.105),horizon*.57,exp(-d*8.))*(.48+n);
 col+=vec3(.075,.19,.25)*refl+light*shine*(.17+refl*1.55);
 if(glint)col+=light*pow(max(0.,slope),5.)*.39;
 }}
 gl_FragColor=vec4(col,1.);}`),gl.linkProgram(t),gl.useProgram(t),gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer()),gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(t,"p");gl.enableVertexAttribArray(l),gl.vertexAttribPointer(l,2,gl.FLOAT,!1,0,0);const e=["t","mode","res"].map(a=>gl.getUniformLocation(t,a));renderOcean=()=>{let a=waterCanvas.clientWidth,o=waterCanvas.clientHeight,r=Math.min(1,1440/a);a=Math.round(a*r),o=Math.round(o*r),(waterCanvas.width!==a||waterCanvas.height!==o)&&(waterCanvas.width=a,waterCanvas.height=o,gl.viewport(0,0,a,o)),gl.uniform1f(e[0],sceneTime),gl.uniform1f(e[1],environment),gl.uniform2f(e[2],a,o),gl.drawArrays(gl.TRIANGLES,0,3)}}function setOcean(t){environment=t,document.body.dataset.ocean=t,t&&gl?renderOcean():t&&(waterCanvas.style.background="url(sea"+t+".jpg) center/cover"),sea.style.opacity=t?"0":"1",waterCanvas.style.opacity=t?"1":"0",syncSea(),sceneControls()}function orbHTML(t=0){return'<div class="intelligence" data-state="'+t+'"><canvas width="220" height="220"></canvas><i></i><i></i><i></i></div>'}function drawCore(t,s){const l=+t.parentNode.dataset.state,e=t.getContext("2d"),a=s*[.75,2,1.5,4,2.5][l];e.clearRect(0,0,220,220),e.save(),e.translate(110,110);let o=96+Math.sin(a)*(l===3?8:2);e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.clip();let r=e.createRadialGradient(0,-14,6,0,0,o);for(let[i,f]of[[0,"#123277"],[.72,"#061332"],[.91,"#092550"],[.98,"#458ad4"],[1,"#adeaff"]])r.addColorStop(i,f);e.fillStyle=r,e.fillRect(-110,-110,220,220),e.rotate(.26*Math.sin(a)+(l===1?a*.68:0)),e.globalCompositeOperation="screen";for(let i=0;i<2;i++){e.beginPath();for(let n=-110;n<=110;n+=2){let d=35*Math.sin(.024*n+a+i*.62)+10*Math.sin(.032*n-a)+i*3;l===3&&(d+=13*Math.sin(n*.21+a*2)*Math.exp(-n*n/3200)),e.lineTo(n,d)}e.lineTo(110,i?108:-108),e.lineTo(-110,i?108:-108),e.closePath();let f=e.createRadialGradient(i?6:-34,i?18:-10,3,0,0,100);f.addColorStop(0,i?"#71faff":"#71bcff"),f.addColorStop(.5,i?"#0ea6ce":"#245ff4"),f.addColorStop(1,"#00001c"),e.fillStyle=f,e.shadowColor=i?"#22edff":"#514dff",e.shadowBlur=18,e.fill(),e.lineWidth=1.6,e.strokeStyle="#a2e6ff75",e.stroke()}l===2&&(e.fillStyle="#73ffe3a0",e.fillRect(-110,Math.sin(a*2)*80,220,5)),e.restore(),e.save(),e.translate(110,110);let c=e.createRadialGradient(0,0,0,0,0,o);c.addColorStop(0,"#00123800"),c.addColorStop(.49,"#01123612"),c.addColorStop(.88,"#000b2bbf"),c.addColorStop(.98,"#0c295957"),c.addColorStop(1,"#a6eaff75"),e.fillStyle=c,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill(),e.restore()}function animate(t){if(requestAnimationFrame(animate),t-tick<40||document.hidden)return;let s=Math.min(t-tick,70)*.001;tick=t,paused||(sceneTime+=s);let l=sea.getBoundingClientRect().bottom>0&&!document.querySelector("dialog.wide[open]");l&&environment&&gl&&!paused&&renderOcean(),document.querySelectorAll(".intelligence canvas").forEach(e=>{if(!l&&e.closest("#hero")||e.getBoundingClientRect().bottom<0)return;let a=e.parentNode.dataset.state;(!paused||e.dataset.frame!==a)&&drawCore(e,sceneTime),e.dataset.frame=a})}requestAnimationFrame(animate);
