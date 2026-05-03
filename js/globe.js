/* ================================================================
   UTAS Academic Hub — 3D Knowledge Globe
   File: js/globe.js
   Library: Three.js r128 (loaded from CDN in index.html)
   Description:
   - Stars canvas: procedural starfield background
   - 3D Sphere: wireframe globe with glow shaders
   - Network nodes: one node per UTAS document (from db.js)
   - Network links: edges between related documents
   - Animation loop: auto-rotate + mouse drag + zoom
   - Tooltips: hover over a node to see document info
================================================================ */

/* ═══════════════════════════════════════════════════════════
   STARFIELD
   ═══════════════════════════════════════════════════════════ */
const stars=document.getElementById('stars'),sctx=stars.getContext('2d');
let SW,SH,stArr=[];
function starsResize(){SW=stars.width=innerWidth*devicePixelRatio;SH=stars.height=innerHeight*devicePixelRatio;stars.style.width=innerWidth+'px';stars.style.height=innerHeight+'px';sctx.scale(devicePixelRatio,devicePixelRatio);}
starsResize();addEventListener('resize',()=>{stars.width=stars.height=0;starsResize();});
const sc=['#6366F1','#818CF8','#38BDF8','#ffffff','#A5B4FC'];
for(let i=0;i<140;i++)stArr.push({x:Math.random()*3000,y:Math.random()*3000,z:Math.random()*3000,c:sc[i%5],s:Math.random()*.3+.08});
(function drawStars(){
  sctx.clearRect(0,0,innerWidth,innerHeight);
  for(const st of stArr){
    st.z-=st.s*.5; if(st.z<1)st.z=3000;
    const k=128/st.z, x=(st.x-1500)*k+innerWidth/2, y=(st.y-1500)*k+innerHeight/2;
    if(x<0||x>innerWidth||y<0||y>innerHeight)continue;
    const r=(1-st.z/3000)*1.5+.2;
    sctx.fillStyle=st.c; sctx.globalAlpha=(1-st.z/3000)*.8+.1;
    sctx.beginPath(); sctx.arc(x,y,r,0,Math.PI*2); sctx.fill();
  }
  sctx.globalAlpha=1; requestAnimationFrame(drawStars);
})();

/* ═══════════════════════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════════════════════ */
const BUILTIN_KB = [


function sizeGlobe(){
  const parent = document.getElementById('stage');
  const w = parent.clientWidth, h = parent.clientHeight;
  renderer.setSize(w,h,false);
  camera.aspect = w/h; camera.updateProjectionMatrix();
}
sizeGlobe();

const SPHERE_R = 170;
const globeGroup = new THREE.Group();
scene.add(globeGroup);

/* Outer atmospheric glow */
const glowMat = new THREE.ShaderMaterial({
  uniforms:{c:{value:0.6}, p:{value:3.4}, glowColor:{value:new THREE.Color(0x6366F1)}, viewVector:{value:camera.position}},
  vertexShader:`uniform vec3 viewVector; uniform float c; uniform float p; varying float intensity;
    void main(){ vec3 vNormal = normalize(normalMatrix * normal); vec3 vNormel = normalize(normalMatrix * viewVector);
    intensity = pow(c - dot(vNormal, vNormel), p); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader:`uniform vec3 glowColor; varying float intensity;
    void main(){ vec3 glow = glowColor * intensity; gl_FragColor = vec4(glow, 1.0); }`,
  side: THREE.BackSide, blending: THREE.AdditiveBlending, transparent: true
});
const glowSphere = new THREE.Mesh(new THREE.SphereGeometry(SPHERE_R*1.4, 48, 48), glowMat);
globeGroup.add(glowSphere);

/* Outer rim ring (cyan halo) */
const rimMat = new THREE.ShaderMaterial({
  uniforms:{c:{value:0.4}, p:{value:5.5}, glowColor:{value:new THREE.Color(0x818CF8)}, viewVector:{value:camera.position}},
  vertexShader:`uniform vec3 viewVector; uniform float c; uniform float p; varying float intensity;
    void main(){ vec3 vNormal = normalize(normalMatrix * normal); vec3 vNormel = normalize(normalMatrix * viewVector);
    intensity = pow(c - dot(vNormal, vNormel), p); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader:`uniform vec3 glowColor; varying float intensity;
    void main(){ gl_FragColor = vec4(glowColor * intensity, 1.0); }`,
  side: THREE.BackSide, blending: THREE.AdditiveBlending, transparent: true
});
globeGroup.add(new THREE.Mesh(new THREE.SphereGeometry(SPHERE_R*1.18, 48, 48), rimMat));

/* Wireframe (the globe itself) */
const wireGeo = new THREE.SphereGeometry(SPHERE_R, 32, 22);
const wireMat = new THREE.MeshBasicMaterial({color:0x1A1F4A, wireframe:true, transparent:true, opacity:0.32});
globeGroup.add(new THREE.Mesh(wireGeo, wireMat));

/* Counter-rotating fine wireframe */
const wire2Geo = new THREE.SphereGeometry(SPHERE_R*1.015, 22, 14);
const wire2Mat = new THREE.MeshBasicMaterial({color:0x0F1230, wireframe:true, transparent:true, opacity:0.22});
const wire2Mesh = new THREE.Mesh(wire2Geo, wire2Mat);
globeGroup.add(wire2Mesh);

/* Inner core */
const coreMat = new THREE.MeshBasicMaterial({color:0x03050F, transparent:true, opacity:0.85});
globeGroup.add(new THREE.Mesh(new THREE.SphereGeometry(SPHERE_R*0.92, 32, 24), coreMat));

/* Equatorial dots - latitude/longitude markers */
function makeMarkers(){
  const group = new THREE.Group();
  const dotGeo = new THREE.SphereGeometry(0.9, 6, 6);
  const dotMat = new THREE.MeshBasicMaterial({color:0x6366F1, transparent:true, opacity:0.7});
  // Equator
  for(let i=0;i<48;i++){
    const a = (i/48)*Math.PI*2;
    const m = new THREE.Mesh(dotGeo, dotMat);
    m.position.set(Math.cos(a)*SPHERE_R, 0, Math.sin(a)*SPHERE_R);
    group.add(m);
  }
  // Prime meridian
  const dotMat2 = new THREE.MeshBasicMaterial({color:0x38BDF8, transparent:true, opacity:0.55});
  for(let i=0;i<32;i++){
    const a = (i/32)*Math.PI*2;
    const m = new THREE.Mesh(dotGeo, dotMat2);
    m.position.set(0, Math.cos(a)*SPHERE_R, Math.sin(a)*SPHERE_R);
    group.add(m);
  }
  return group;
}
globeGroup.add(makeMarkers());

/* ── One thin equatorial ring — elegant, not distracting ── */
const ring1 = (()=>{
  const g=new THREE.TorusGeometry(SPHERE_R*1.09,0.5,8,120);
  const m=new THREE.MeshBasicMaterial({color:0x6366F1,transparent:true,opacity:0.14,blending:THREE.AdditiveBlending});
  const mesh=new THREE.Mesh(g,m); mesh.rotation.x=Math.PI/2;
  globeGroup.add(mesh); return mesh;
})();

/* ── Network signal drifters: 3 slow glowing packets ──
   Orbit at different tilts → makes it look like a real
   3-D network, not a planet with satellites */
const drifters = [];
[
  {col:0x6366F1, r:SPHERE_R*1.22, spd:0.00020, tilt:0.00, phase:0.0},
  {col:0x818CF8, r:SPHERE_R*1.30, spd:0.00013, tilt:0.85, phase:2.1},
  {col:0x38BDF8, r:SPHERE_R*1.18, spd:0.00009, tilt:-0.5, phase:4.4},
].forEach(cfg=>{
  const mesh=new THREE.Mesh(
    new THREE.SphereGeometry(2.8,12,12),
    new THREE.MeshBasicMaterial({color:cfg.col,transparent:true,opacity:0.80,
      blending:THREE.AdditiveBlending})
  );
  globeGroup.add(mesh);
  /* Halo around each drifter */
  const hm=new THREE.Mesh(
    new THREE.SphereGeometry(6,12,12),
    new THREE.MeshBasicMaterial({color:cfg.col,transparent:true,opacity:0.18,
      blending:THREE.AdditiveBlending})
  );
  globeGroup.add(hm);
  /* Ghost tether line — single segment from drifter toward globe centre */
  const lineGeo=new THREE.BufferGeometry();
  lineGeo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(6),3));
  const line=new THREE.Line(lineGeo,
    new THREE.LineBasicMaterial({color:cfg.col,transparent:true,opacity:0.09,
      blending:THREE.AdditiveBlending}));
  globeGroup.add(line);
  drifters.push({...cfg, mesh, hm, line, angle:cfg.phase});
});

const orbiters = []; /* legacy — unused */

/* Fibonacci sphere positions */
function fibonacciSphere(n, radius){
  const pts=[]; const phi = Math.PI*(Math.sqrt(5)-1);
  for(let i=0;i<n;i++){
    const y = 1 - (i/(n-1))*2; const rr = Math.sqrt(1-y*y);
    const theta = phi*i;
    pts.push({x:Math.cos(theta)*rr*radius, y:y*radius, z:Math.sin(theta)*rr*radius});
  }
  return pts;
}
const nodePositions = fibonacciSphere(DOCS.length, SPHERE_R);
nodePositions[0] = {x:0, y:0, z:SPHERE_R};

/* Nodes */
const nodeMeshes = [];
const nodeGroup = new THREE.Group();
globeGroup.add(nodeGroup);

function makeLabelSprite(text, color){
  const fontSize = 30;
  const tmp = document.createElement('canvas');
  const tctx = tmp.getContext('2d');
  tctx.font = `600 ${fontSize}px "IBM Plex Sans Arabic","Space Grotesk",sans-serif`;
  const pad = 16;
  const w = tctx.measureText(text).width + pad*2;
  const h = fontSize + pad*1.4;
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(w); canvas.height = Math.ceil(h);
  const ctx = canvas.getContext('2d');
  ctx.font = `600 ${fontSize}px "IBM Plex Sans Arabic","Space Grotesk",sans-serif`;
  // bg
  const rr = 12;
  ctx.fillStyle = 'rgba(5,6,22,0.88)';
  ctx.beginPath();
  ctx.moveTo(rr,0); ctx.lineTo(canvas.width-rr,0); ctx.quadraticCurveTo(canvas.width,0,canvas.width,rr);
  ctx.lineTo(canvas.width,canvas.height-rr); ctx.quadraticCurveTo(canvas.width,canvas.height,canvas.width-rr,canvas.height);
  ctx.lineTo(rr,canvas.height); ctx.quadraticCurveTo(0,canvas.height,0,canvas.height-rr);
  ctx.lineTo(0,rr); ctx.quadraticCurveTo(0,0,rr,0); ctx.closePath(); ctx.fill();
  // border
  ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.stroke();
  // text
  ctx.fillStyle = color;
  ctx.textBaseline = 'middle'; ctx.textAlign = 'center';
  ctx.shadowColor = color; ctx.shadowBlur = 8;
  ctx.fillText(text, canvas.width/2, canvas.height/2);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  const mat = new THREE.SpriteMaterial({map:tex, transparent:true, depthTest:false});
  const sprite = new THREE.Sprite(mat);
  const scale = 0.20;
  sprite.scale.set(canvas.width*scale, canvas.height*scale, 1);
  return sprite;
}

function buildNodes(){
  while(nodeGroup.children.length) nodeGroup.remove(nodeGroup.children[0]);
  nodeMeshes.length = 0;
  DOCS.forEach((d,i)=>{
    const pos = nodePositions[i];
    const color = TC[d.type];
    const isCenter = d.id==='center';
    const r = isCenter? 14 : 9.5;
    // halo
    const haloMat = new THREE.MeshBasicMaterial({color, transparent:true, opacity:0.4, blending:THREE.AdditiveBlending});
    const halo = new THREE.Mesh(new THREE.SphereGeometry(r*2.4, 20, 20), haloMat);
    halo.position.set(pos.x,pos.y,pos.z);
    nodeGroup.add(halo);
    // outer ring (hex feel)
    const ringMat = new THREE.MeshBasicMaterial({color, transparent:true, opacity:0.6, side:THREE.DoubleSide});
    const ringGeo = new THREE.RingGeometry(r*1.5, r*1.7, 6);
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.set(pos.x,pos.y,pos.z);
    ring.lookAt(0,0,0);
    nodeGroup.add(ring);
    // core
    const mat = new THREE.MeshBasicMaterial({color});
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 24), mat);
    mesh.position.set(pos.x,pos.y,pos.z);
    mesh.userData = {doc:d, idx:i, halo, baseR:r, haloMat, origColor:color, ring};
    nodeGroup.add(mesh);
    nodeMeshes.push(mesh);
    // label
    const label = makeLabelSprite(LANG==='ar'?d.label_ar:d.label_en, TC_HEX[d.type]);
    const dir = new THREE.Vector3(pos.x,pos.y,pos.z).normalize();
    label.position.set(pos.x + dir.x*22, pos.y + dir.y*22 + r*1.6, pos.z + dir.z*22);
    label.userData = {docIdx:i};
    nodeGroup.add(label);
  });
}
buildNodes();

function rebuildGlobeLabels(){
  const toRemove = nodeGroup.children.filter(c=>c instanceof THREE.Sprite);
  toRemove.forEach(c=>nodeGroup.remove(c));
  DOCS.forEach((d,i)=>{
    const pos = nodePositions[i]; const r = d.id==='center'? 14 : 9.5;
    const label = makeLabelSprite(LANG==='ar'?d.label_ar:d.label_en, TC_HEX[d.type]);
    const dir = new THREE.Vector3(pos.x,pos.y,pos.z).normalize();
    label.position.set(pos.x + dir.x*22, pos.y + dir.y*22 + r*1.6, pos.z + dir.z*22);
    nodeGroup.add(label);
  });
}

/* Animated link arcs (data-flow look) */
const linkGroup = new THREE.Group();
globeGroup.add(linkGroup);
const linkData = [];
function buildLinks(){
  while(linkGroup.children.length) linkGroup.remove(linkGroup.children[0]);
  linkData.length = 0;
  LINKS.forEach(l=>{
    const si = DOCS.findIndex(d=>d.id===l.s);
    const ti = DOCS.findIndex(d=>d.id===l.t);
    if(si<0||ti<0)return;
    const a = nodePositions[si], b = nodePositions[ti];
    const start = new THREE.Vector3(a.x,a.y,a.z);
    const end = new THREE.Vector3(b.x,b.y,b.z);
    const mid = start.clone().add(end).multiplyScalar(0.5);
    const midLen = mid.length();
    mid.normalize().multiplyScalar(midLen + 38);
    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    const points = curve.getPoints(60);
    const geo = new THREE.BufferGeometry().setFromPoints(points);
    const color = TC[DOCS[ti].type];
    const mat = new THREE.LineBasicMaterial({color, transparent:true, opacity:0.32, blending:THREE.AdditiveBlending});
    const line = new THREE.Line(geo, mat);
    linkGroup.add(line);
    // Pulse particle along the curve
    const pulseMat = new THREE.MeshBasicMaterial({color, transparent:true, opacity:0.9, blending:THREE.AdditiveBlending});
    const pulse = new THREE.Mesh(new THREE.SphereGeometry(3.2, 12, 12), pulseMat);
    linkGroup.add(pulse);
    linkData.push({curve, pulse, t:Math.random(), speed:0.0012+Math.random()*0.0018});
  });
  document.getElementById('mst-links').textContent = linkData.length;
  document.getElementById('mst-nodes').textContent = DOCS.length;
}
buildLinks();

/* Floating particles (cosmic dust) inside the globe space */
const dustGeo = new THREE.BufferGeometry();
const dustCount = 220;
const dustPos = new Float32Array(dustCount*3);
const dustColors = new Float32Array(dustCount*3);
for(let i=0;i<dustCount;i++){
  const r = SPHERE_R*1.5 + Math.random()*SPHERE_R*0.8;
  const th = Math.random()*Math.PI*2, ph = Math.acos(2*Math.random()-1);
  dustPos[i*3] = r*Math.sin(ph)*Math.cos(th);
  dustPos[i*3+1] = r*Math.sin(ph)*Math.sin(th);
  dustPos[i*3+2] = r*Math.cos(ph);
  const c = [[0,1,1],[0.55,0.36,1],[1,0.17,0.84],[0.72,1,0.24]][Math.floor(Math.random()*4)];
  dustColors[i*3]=c[0]; dustColors[i*3+1]=c[1]; dustColors[i*3+2]=c[2];
}
dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos,3));
dustGeo.setAttribute('color', new THREE.BufferAttribute(dustColors,3));
const dustMat = new THREE.PointsMaterial({size:1.4, vertexColors:true, transparent:true, opacity:0.7, blending:THREE.AdditiveBlending, depthWrite:false});
const dust = new THREE.Points(dustGeo, dustMat);
scene.add(dust);

/* Pointer interaction */
let rotX = 0, rotY = 0, targetRotX = 0, targetRotY = 0;
let isDragging = false, lastX=0, lastY=0;
let zoom = 1;

globeCanvas.addEventListener('pointerdown', e=>{
  isDragging = true; lastX=e.clientX; lastY=e.clientY;
  globeCanvas.setPointerCapture(e.pointerId);
});
globeCanvas.addEventListener('pointermove', e=>{
  const rect = globeCanvas.getBoundingClientRect();
  pointer.x = ((e.clientX-rect.left)/rect.width)*2-1;
  pointer.y = -((e.clientY-rect.top)/rect.height)*2+1;
  if(isDragging){
    const dx=(e.clientX-lastX)*0.005; const dy=(e.clientY-lastY)*0.005;
    targetRotY += dx; targetRotX += dy;
    targetRotX = Math.max(-1.2, Math.min(1.2, targetRotX));
    lastX=e.clientX; lastY=e.clientY;
  }
});
globeCanvas.addEventListener('pointerup', e=>{ isDragging=false; try{globeCanvas.releasePointerCapture(e.pointerId);}catch{} });
globeCanvas.addEventListener('pointercancel',()=>{isDragging=false;});
globeCanvas.addEventListener('wheel', e=>{
  e.preventDefault();
  zoom *= e.deltaY>0? 1.08 : 0.92;
  zoom = Math.max(0.5, Math.min(2.4, zoom));
},{passive:false});
function zoomGlobe(f){ zoom = Math.max(0.5, Math.min(2.4, zoom*f)); }
function resetGlobe(){ zoom = 1; targetRotX = 0; targetRotY = 0; }

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let hovered = null;

globeCanvas.addEventListener('click', e=>{
  const rect = globeCanvas.getBoundingClientRect();
  pointer.x = ((e.clientX-rect.left)/rect.width)*2-1;
  pointer.y = -((e.clientY-rect.top)/rect.height)*2+1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(nodeMeshes);
  if(hits.length){
    const d = hits[0].object.userData.doc;
    selDoc(d.id);
  } else {
    closeInfo();
  }
});

const tip = document.getElementById('tip');
function updateTooltip(e){
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(nodeMeshes);
  if(hits.length){
    const d = hits[0].object.userData.doc;
    document.getElementById('tip-tag').textContent = '// '+d.id.toUpperCase();
    document.getElementById('tt').textContent = LANG==='ar'?d.title_ar:d.title_en;
    document.getElementById('td').textContent = (LANG==='ar'?d.desc_ar:d.desc_en).substring(0,90)+'…';
    tip.style.display = 'block';
    if(e){ tip.style.left = (e.clientX+14)+'px'; tip.style.top = (e.clientY-44)+'px'; }
    hovered = hits[0].object;
    globeCanvas.style.cursor = 'pointer';
  } else {
    tip.style.display = 'none';
    hovered = null;
    globeCanvas.style.cursor = isDragging?'grabbing':'grab';
  }
}
globeCanvas.addEventListener('pointermove', updateTooltip);

/* ═══════════════════════════════════════════════════════════
   ANIMATION LOOP
   ═══════════════════════════════════════════════════════════ */
let frameCount = 0;
function animate(){
  requestAnimationFrame(animate);
  frameCount++;

  rotX += (targetRotX - rotX)*0.08;
  rotY += (targetRotY - rotY)*0.08;
  if(!isDragging) targetRotY += 0.0005;  /* slow, meditative rotation */

  globeGroup.rotation.x = rotX;
  globeGroup.rotation.y = rotY;

  /* Fine wireframe counter-rotation — very slow, barely visible */
  wire2Mesh.rotation.y -= 0.0008;
  wire2Mesh.rotation.x += 0.0004;

  /* Single equatorial ring — breathes opacity */
  ring1.material.opacity = 0.12 + Math.sin(Date.now()*0.0005)*0.05;

  /* ── Network drifters: smooth elliptical paths, different planes ── */
  const t_now = Date.now();
  drifters.forEach((o,i)=>{
    o.angle += o.spd;
    /* Parametric ellipse tilted by o.tilt */
    const cosA = Math.cos(o.angle), sinA = Math.sin(o.angle);
    const ct = Math.cos(o.tilt), st = Math.sin(o.tilt);
    const x =  o.r * cosA;
    const y =  o.r * sinA * st;
    const z =  o.r * sinA * ct;
    o.mesh.position.set(x, y, z);
    o.hm.position.set(x, y, z);

    /* Soft opacity pulse — like a heartbeat signal */
    const pulse = 0.65 + Math.sin(t_now*0.001 + i*2.1)*0.20;
    o.mesh.material.opacity = pulse;
    o.hm.material.opacity   = pulse * 0.22;

    /* Ghost tether from drifter toward globe surface */
    const dir = new THREE.Vector3(x,y,z).normalize();
    const near = dir.clone().multiplyScalar(SPHERE_R*1.02);
    const pos = o.line.geometry.attributes.position;
    pos.setXYZ(0, x,   y,   z);
    pos.setXYZ(1, near.x, near.y, near.z);
    pos.needsUpdate = true;
    o.line.material.opacity = pulse * 0.15;
  });

  /* ── Data packets flowing along network arcs ──
     Speed is slow enough to be readable — you can follow
     a single packet from node A to node B */
  linkData.forEach(l=>{
    l.t += l.speed * 0.55;          /* 45% slower than before  */
    if(l.t > 1) l.t = 0;
    const p = l.curve.getPoint(l.t);
    l.pulse.position.copy(p);
    /* Bell-curve opacity: bright in middle, fades at ends */
    const fade = Math.sin(l.t * Math.PI);
    l.pulse.material.opacity = fade * 0.88;
    /* Slight scale pulse */
    const s = 0.7 + fade * 0.6;
    l.pulse.scale.set(s, s, s);
  });

  /* Dust drift */
  dust.rotation.y += 0.0005;
  dust.rotation.x += 0.0002;

  camera.position.z += (380*zoom - camera.position.z)*0.08;

  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(nodeMeshes);
  nodeMeshes.forEach(m=>{
    const target = (hits.length && hits[0].object===m) ? 1.6 : 1;
    m.scale.lerp(new THREE.Vector3(target,target,target), 0.15);
    m.userData.halo.scale.lerp(new THREE.Vector3(target*1.1,target*1.1,target*1.1), 0.15);
    m.userData.haloMat.opacity = 0.4 + Math.sin(Date.now()*0.002 + m.userData.idx)*0.18;
    if(m.userData.ring){
      m.userData.ring.rotation.z += 0.01;
      m.userData.ring.material.opacity = 0.5 + Math.sin(Date.now()*0.003 + m.userData.idx)*0.25;
    }
  });

  renderer.render(scene, camera);
}
animate();

addEventListener('resize', ()=>{ sizeGlobe(); });

/* Telemetry — fake live data */
setInterval(()=>{
  document.getElementById('tlm-1').textContent = (30+Math.floor(Math.random()*45))+'%';
  document.getElementById('tlm-2').textContent = (75+Math.floor(Math.random()*22))+'%';
  document.getElementById('tlm-3').textContent = (8+Math.floor(Math.random()*16))+'ms';
  document.getElementById('tlm-frm').textContent = String(frameCount%1000).padStart(3,'0');
}, 800);

/* ═══════════════════════════════════════════════════════════
   INFO CARD
   ═══════════════════════════════════════════════════════════ */
function selDoc(id){
