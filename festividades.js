// ════════════════════════════════════════════════════════
//  FECHAS ESPECIALES (modo festividades)
//  Se elige desde ✏ Editar página → "Fechas especiales" y se guarda en
//  siteConfig.festividad (+ siteConfig.festividadTexto, opcional).
//  Al estar activa se muestran:
//    1) una cinta festiva arriba (el mensaje repetido varias veces),
//    2) un efecto animado sutil sobre toda la página,
//    3) una ilustración con título debajo de la portada.
// ════════════════════════════════════════════════════════
const FESTIVIDADES = {
  navidad: {
    nombre: 'Navidad', cuando: 'Diciembre', icono: '🎄', efecto: 'nieve',
    titulo: 'Felices Fiestas', frase: 'Endulzá tu mesa navideña con nuestras creaciones',
    cinta: '¡Felices Fiestas! Hacé tu pedido navideño', fondo: '#7A1F2B', color: '#FFF4E6'
  },
  anionuevo: {
    nombre: 'Año Nuevo', cuando: '31 de diciembre', icono: '🥂', efecto: 'fuegos',
    titulo: '¡Feliz Año Nuevo!', frase: 'Brindemos por un año lleno de dulzura',
    cinta: '¡Feliz Año Nuevo! Brindá con algo dulce', fondo: '#2B2340', color: '#F3D27A'
  },
  pascua: {
    nombre: 'Pascua', cuando: 'Marzo / abril', icono: '🐣', efecto: 'huevos',
    titulo: 'Felices Pascuas', frase: 'Huevos y roscas artesanales, hechos con amor',
    cinta: 'Felices Pascuas · Huevos y roscas artesanales', fondo: '#CFE8D8', color: '#3A2328'
  },
  enamorados: {
    nombre: 'Enamorados / Semana de la Dulzura', cuando: '14 de febrero · 1.ª semana de julio', icono: '💝', efecto: 'corazones',
    titulo: 'Regalá dulzura', frase: 'Un dulce para quien más querés',
    cinta: 'Semana de la Dulzura · Regalá algo dulce', fondo: '#B8546E', color: '#FFFFFF'
  },
  madre: {
    nombre: 'Día de la Madre', cuando: '3.er domingo de octubre', icono: '🌷', efecto: 'petalos',
    titulo: 'Feliz Día de la Madre', frase: 'Sorprendela con algo hecho con amor',
    cinta: 'Feliz Día de la Madre · Sorprendela con algo rico', fondo: '#F2C4CE', color: '#3A2328'
  },
  halloween: {
    nombre: 'Halloween', cuando: '31 de octubre', icono: '🎃', efecto: 'murcielagos',
    titulo: 'Halloween dulce', frase: '¿Truco o torta? Nosotros elegimos las dos',
    cinta: 'Halloween dulce · ¿Truco o torta?', fondo: '#2A1A2E', color: '#F2994A'
  }
};

// Opciones guardadas por fecha: { navidad: { img:'url', ocultarImg:true, ocultarTexto:true }, ... }
function opcionesFestividad(k){
  const todas = SITE_CONFIG._festividadOpciones || {};
  return todas[k] || {};
}

function festividadActiva(){
  const k = SITE_CONFIG._festividad;
  return (k && FESTIVIDADES[k]) ? k : '';
}

// Ítems para la cinta: el mensaje festivo repetido para que la cinta no quede vacía
function bannersFestivos(){
  const k = festividadActiva();
  if(!k) return [];
  const f = FESTIVIDADES[k];
  const texto = (SITE_CONFIG._festividadTexto || '').trim() || f.cinta;
  const item = { texto, icono: f.icono, color: f.color, tamano: 14, bold: true, separador: '✦' };
  return Array.from({ length: 6 }, () => ({ ...item }));
}
function fondoCintaFestiva(){
  const k = festividadActiva();
  return k ? FESTIVIDADES[k].fondo : null;
}

// Aplica (o quita) todo lo festivo. Se llama desde applyConfig().
function aplicarFestividad(){
  const k = festividadActiva();
  Object.keys(FESTIVIDADES).forEach(x => document.body.classList.toggle('fest-' + x, x === k));
  document.body.classList.toggle('festividad-activa', !!k);

  // Ilustración debajo de la portada
  const sec = document.getElementById('festividad-deco');
  if(sec){
    const o = k ? opcionesFestividad(k) : {};
    const verImg = !o.ocultarImg, verTexto = !o.ocultarTexto;
    if(k && (verImg || verTexto)){
      const f = FESTIVIDADES[k];
      const img = document.getElementById('festividad-img');
      const src = o.img ? cldUrl(o.img, CLD_LOGO) : `img/festividades/${k}.svg`;
      if(img.getAttribute('src') !== src) img.src = src;
      img.alt = f.titulo;
      img.style.display = verImg ? '' : 'none';
      const tit = document.getElementById('festividad-titulo'), fra = document.getElementById('festividad-frase');
      tit.textContent = f.titulo; fra.textContent = f.frase;
      tit.style.display = fra.style.display = verTexto ? '' : 'none';
      sec.style.display = '';
    } else {
      sec.style.display = 'none';
    }
  }

  // Cinta (mezcla la festiva con la cinta promocional, si está activa)
  if(typeof renderMarqueePublico === 'function') renderMarqueePublico();

  // Efecto animado
  iniciarEfectoFestivo(k ? FESTIVIDADES[k].efecto : null);
}

// ── EFECTOS ANIMADOS (canvas) ────────────────────────────────────
// Sutiles: pocas partículas, chicas, semitransparentes y lentas. No
// bloquean clics (pointer-events:none), se pausan con la pestaña oculta
// y no se muestran si el sistema pide "reducir movimiento".
const FX = { tipo: null, canvas: null, ctx: null, raf: 0, parts: [], extra: [], w: 0, h: 0, t: 0, prox: 0, ultimo: 0 };

const rnd = (a, b) => a + Math.random() * (b - a);
const elegir = arr => arr[Math.floor(Math.random() * arr.length)];

function iniciarEfectoFestivo(tipo){
  if(FX.tipo === tipo && FX.raf) return;
  detenerEfectoFestivo();
  FX.tipo = tipo;
  if(!tipo) return;
  if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  if(!FX.canvas){
    FX.canvas = document.createElement('canvas');
    FX.canvas.id = 'festividad-fx';
    FX.canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(FX.canvas);
    FX.ctx = FX.canvas.getContext('2d');
    window.addEventListener('resize', ajustarCanvasFx);
    document.addEventListener('visibilitychange', () => {
      if(document.hidden){ cancelAnimationFrame(FX.raf); FX.raf = 0; }
      else if(FX.tipo && !FX.raf){ FX.ultimo = performance.now(); FX.raf = requestAnimationFrame(cuadroFx); }
    });
  }
  FX.canvas.style.display = 'block';
  ajustarCanvasFx();
  FX.parts = []; FX.extra = []; FX.t = 0; FX.prox = 1.2;
  const n = cantidadParticulas();
  for(let i = 0; i < n; i++) FX.parts.push(nuevaParticula(true));
  FX.ultimo = performance.now();
  FX.raf = requestAnimationFrame(cuadroFx);
}

function detenerEfectoFestivo(){
  cancelAnimationFrame(FX.raf);
  FX.raf = 0; FX.parts = []; FX.extra = [];
  if(FX.ctx) FX.ctx.clearRect(0, 0, FX.w, FX.h);
  if(FX.canvas) FX.canvas.style.display = 'none';
}

function ajustarCanvasFx(){
  if(!FX.canvas) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  FX.w = window.innerWidth; FX.h = window.innerHeight;
  FX.canvas.width = Math.round(FX.w * dpr);
  FX.canvas.height = Math.round(FX.h * dpr);
  FX.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function cantidadParticulas(){
  const base = Math.max(12, Math.min(30, Math.round(window.innerWidth / 48)));
  if(FX.tipo === 'fuegos') return Math.round(base / 2);       // brillitos dorados que caen
  if(FX.tipo === 'murcielagos') return Math.round(base / 2);  // hojitas
  return base;
}

const PALETAS = {
  corazones: ['#E8A0B0', '#D4849A', '#F2C4CE', '#E26D8A'],
  petalos:   ['#F2C4CE', '#E8A0B0', '#F7D6DE', '#F4B6A6', '#E9C9F0'],
  huevos:    ['#F9D5E5', '#CDE7D8', '#FFF1B8', '#D7E3FC', '#E9D5FF'],
  hojas:     ['#E8893A', '#F2B35A', '#C9702A', '#8E5BA8'],
  fuegos:    ['#E8C77A', '#D4849A', '#FFFFFF', '#E8A0B0', '#C9A96E']
};

function nuevaParticula(inicio){
  const t = FX.tipo;
  const p = {
    x: rnd(0, FX.w),
    y: inicio ? rnd(-FX.h, FX.h) : rnd(-60, -15),
    fase: rnd(0, Math.PI * 2),
    rot: rnd(0, Math.PI * 2),
    vrot: rnd(-0.6, 0.6)
  };
  if(t === 'nieve'){
    p.copo = Math.random() < 0.25;
    p.s = p.copo ? rnd(5, 8) : rnd(2, 3.8);
    p.vy = rnd(14, 34); p.amp = rnd(8, 22); p.a = rnd(0.55, 0.9);
  } else if(t === 'corazones'){
    p.s = rnd(5, 10); p.vy = rnd(16, 30); p.amp = rnd(10, 24); p.a = rnd(0.35, 0.65);
    p.col = elegir(PALETAS.corazones); p.vrot = rnd(-0.3, 0.3);
  } else if(t === 'petalos'){
    p.s = rnd(5, 9); p.vy = rnd(16, 30); p.amp = rnd(14, 30); p.a = rnd(0.4, 0.7);
    p.col = elegir(PALETAS.petalos); p.vrot = rnd(-1.2, 1.2);
  } else if(t === 'huevos'){
    p.s = rnd(6, 9); p.vy = rnd(14, 26); p.amp = rnd(8, 18); p.a = rnd(0.45, 0.75);
    p.col = elegir(PALETAS.huevos); p.vrot = rnd(-0.5, 0.5);
  } else if(t === 'fuegos'){
    p.s = rnd(1, 2.2); p.vy = rnd(10, 22); p.amp = rnd(6, 14); p.a = rnd(0.4, 0.8);
    p.col = elegir(['#E8C77A', '#C9A96E', '#F3D27A']);
  } else if(t === 'murcielagos'){
    p.s = rnd(5, 8); p.vy = rnd(16, 28); p.amp = rnd(12, 26); p.a = rnd(0.35, 0.6);
    p.col = elegir(PALETAS.hojas); p.vrot = rnd(-1, 1);
  }
  return p;
}

function cuadroFx(ahora){
  const dt = Math.min(0.05, (ahora - FX.ultimo) / 1000);
  FX.ultimo = ahora;
  FX.t += dt;
  const ctx = FX.ctx;
  ctx.clearRect(0, 0, FX.w, FX.h);

  // Partículas que caen (todas las fechas)
  for(let i = 0; i < FX.parts.length; i++){
    const p = FX.parts[i];
    p.y += p.vy * dt;
    p.rot += p.vrot * dt;
    const x = p.x + Math.sin(FX.t * 0.6 + p.fase) * p.amp;
    if(p.y > FX.h + 30){ FX.parts[i] = nuevaParticula(false); continue; }
    dibujarParticula(ctx, p, x, p.y);
  }

  if(FX.tipo === 'fuegos') cuadroFuegos(ctx, dt);
  if(FX.tipo === 'murcielagos') cuadroMurcielagos(ctx, dt);

  FX.raf = requestAnimationFrame(cuadroFx);
}

function dibujarParticula(ctx, p, x, y){
  ctx.save();
  ctx.globalAlpha = p.a;
  ctx.translate(x, y);
  switch(FX.tipo){
    case 'nieve':
      if(p.copo){
        ctx.rotate(p.rot);
        ctx.strokeStyle = '#8FAACB'; ctx.lineWidth = 1.5; ctx.lineCap = 'round';
        for(let k = 0; k < 3; k++){
          ctx.rotate(Math.PI / 3);
          ctx.beginPath(); ctx.moveTo(-p.s, 0); ctx.lineTo(p.s, 0); ctx.stroke();
        }
      } else {
        ctx.beginPath(); ctx.arc(0, 0, p.s, 0, Math.PI * 2);
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, p.s);
        g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#B4C8DE');
        ctx.fillStyle = g; ctx.fill();
      }
      break;
    case 'corazones':
      ctx.rotate(p.rot * 0.4);
      trazarCorazon(ctx, p.s); ctx.fillStyle = p.col; ctx.fill();
      break;
    case 'petalos':
      ctx.rotate(p.rot);
      ctx.scale(Math.cos(FX.t * 1.5 + p.fase) * 0.5 + 0.6, 1);
      ctx.beginPath(); ctx.ellipse(0, 0, p.s, p.s * 0.55, 0, 0, Math.PI * 2);
      ctx.fillStyle = p.col; ctx.fill();
      break;
    case 'huevos':
      ctx.rotate(Math.sin(FX.t + p.fase) * 0.4);
      trazarHuevo(ctx, p.s); ctx.fillStyle = p.col; ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-p.s * 0.7, 0);
      ctx.lineTo(-p.s * 0.35, -p.s * 0.25); ctx.lineTo(0, 0); ctx.lineTo(p.s * 0.35, -p.s * 0.25); ctx.lineTo(p.s * 0.7, 0);
      ctx.stroke();
      break;
    case 'fuegos':
      ctx.globalAlpha = p.a * (0.55 + 0.45 * Math.sin(FX.t * 4 + p.fase));
      ctx.beginPath(); ctx.arc(0, 0, p.s, 0, Math.PI * 2);
      ctx.fillStyle = p.col; ctx.fill();
      break;
    case 'murcielagos':   // hojitas de otoño
      ctx.rotate(p.rot);
      ctx.beginPath(); ctx.ellipse(0, 0, p.s, p.s * 0.45, 0, 0, Math.PI * 2);
      ctx.fillStyle = p.col; ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.15)'; ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.moveTo(-p.s, 0); ctx.lineTo(p.s, 0); ctx.stroke();
      break;
  }
  ctx.restore();
}

function trazarCorazon(ctx, s){
  ctx.beginPath();
  ctx.moveTo(0, s * 0.35);
  ctx.bezierCurveTo(0, -s * 0.1, -s, -s * 0.2, -s, s * 0.25);
  ctx.bezierCurveTo(-s, s * 0.7, 0, s * 0.9, 0, s * 1.2);
  ctx.bezierCurveTo(0, s * 0.9, s, s * 0.7, s, s * 0.25);
  ctx.bezierCurveTo(s, -s * 0.2, 0, -s * 0.1, 0, s * 0.35);
  ctx.closePath();
}
function trazarHuevo(ctx, s){
  ctx.beginPath();
  ctx.moveTo(0, -s * 1.25);
  ctx.bezierCurveTo(s * 0.85, -s * 1.2, s, s * 0.3, s * 0.85, s * 0.6);
  ctx.bezierCurveTo(s * 0.6, s * 1.1, -s * 0.6, s * 1.1, -s * 0.85, s * 0.6);
  ctx.bezierCurveTo(-s, s * 0.3, -s * 0.85, -s * 1.2, 0, -s * 1.25);
  ctx.closePath();
}

// Año Nuevo: de vez en cuando, un fuego artificial chico arriba de la pantalla
function cuadroFuegos(ctx, dt){
  FX.prox -= dt;
  if(FX.prox <= 0 && FX.extra.length < 3){
    FX.prox = rnd(1.8, 3.4) * (FX.w < 700 ? 1.4 : 1);
    const cx = rnd(FX.w * 0.12, FX.w * 0.88), cy = rnd(FX.h * 0.1, FX.h * 0.42);
    const col = elegir(PALETAS.fuegos), n = 22, chispas = [];
    for(let i = 0; i < n; i++){
      const ang = (i / n) * Math.PI * 2 + rnd(-0.08, 0.08), v = rnd(45, 95);
      chispas.push({ x: cx, y: cy, vx: Math.cos(ang) * v, vy: Math.sin(ang) * v });
    }
    FX.extra.push({ chispas, col, vida: 0, dur: rnd(1.3, 1.8) });
  }
  ctx.save();
  ctx.lineCap = 'round';
  FX.extra = FX.extra.filter(b => {
    b.vida += dt;
    const k = b.vida / b.dur;
    if(k >= 1) return false;
    ctx.globalAlpha = Math.pow(1 - k, 1.6) * 0.7;
    ctx.strokeStyle = b.col; ctx.lineWidth = 1.6;
    b.chispas.forEach(c => {
      const px = c.x, py = c.y;
      c.vx *= (1 - 1.2 * dt); c.vy = c.vy * (1 - 1.2 * dt) + 38 * dt;
      c.x += c.vx * dt; c.y += c.vy * dt;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(c.x, c.y); ctx.stroke();
    });
    return true;
  });
  ctx.restore();
}

// Halloween: de vez en cuando cruza un murciélago (máx. 2 a la vez)
function cuadroMurcielagos(ctx, dt){
  FX.prox -= dt;
  if(FX.prox <= 0 && FX.extra.length < 2){
    FX.prox = rnd(3, 6);
    const izq = Math.random() < 0.5;
    FX.extra.push({ x: izq ? -40 : FX.w + 40, y: rnd(FX.h * 0.1, FX.h * 0.55), vx: (izq ? 1 : -1) * rnd(70, 110), fase: rnd(0, 6), s: rnd(0.8, 1.2) });
  }
  ctx.save();
  FX.extra = FX.extra.filter(b => {
    b.x += b.vx * dt;
    if(b.x < -60 || b.x > FX.w + 60) return false;
    const y = b.y + Math.sin(FX.t * 2 + b.fase) * 14;
    const aleteo = Math.sin(FX.t * 14 + b.fase);
    ctx.save();
    ctx.globalAlpha = 0.55;
    ctx.translate(b.x, y); ctx.scale(b.s * (b.vx < 0 ? -1 : 1), b.s);
    ctx.fillStyle = '#3A2328';
    ctx.beginPath(); ctx.ellipse(0, 0, 3.2, 5, 0, 0, Math.PI * 2); ctx.fill();
    [-1, 1].forEach(lado => {
      ctx.beginPath();
      ctx.moveTo(0, -1);
      ctx.quadraticCurveTo(lado * 8, -9 * aleteo - 4, lado * 17, -6 * aleteo);
      ctx.quadraticCurveTo(lado * 12, 2, lado * 9, 1);
      ctx.quadraticCurveTo(lado * 6, 5, 0, 2);
      ctx.closePath(); ctx.fill();
    });
    ctx.restore();
    return true;
  });
  ctx.restore();
}

// ── ADMIN: pestaña "Fechas especiales" de ✏ Editar página ────────
// Copia de trabajo de las opciones por fecha y fotos nuevas aún sin subir
let festOpcEditando = {};
let festImgPendiente = {};

function prepararFestividadesEP(){
  festOpcEditando = JSON.parse(JSON.stringify(SITE_CONFIG._festividadOpciones || {}));
  festImgPendiente = {};
  const input = document.getElementById('ep-fest-texto');
  if(input) input.value = SITE_CONFIG._festividadTexto || '';
  renderOpcionesFestividad(festividadActiva());
}

function opcEP(k){ return festOpcEditando[k] || (festOpcEditando[k] = {}); }

// Imagen que se verá para la fecha k en el editor (nueva, propia o dibujo original)
function srcImagenFestEP(k){
  if(festImgPendiente[k]) return festImgPendiente[k];
  const o = festOpcEditando[k] || {};
  return o.img ? cldUrl(o.img, CLD_LOGO) : `img/festividades/${k}.svg`;
}

function cargarImagenFestividadEP(e){
  const file = e.target.files[0];
  e.target.value = '';
  const k = festividadElegidaEP();
  if(!file || !k) return;
  comprimirImagenPNG(file, base64 => {
    festImgPendiente[k] = base64;
    opcEP(k).ocultarImg = false;
    actualizarPreviewFestividadEP(k);
  }, () => mostrarToastError('No se pudo leer la imagen. Probá con un JPG o PNG.'));
}

function usarDibujoOriginalFestEP(){
  const k = festividadElegidaEP();
  if(!k) return;
  delete festImgPendiente[k];
  delete opcEP(k).img;
  actualizarPreviewFestividadEP(k);
}

function cambiarVisibilidadFestEP(){
  const k = festividadElegidaEP();
  if(!k) return;
  const o = opcEP(k);
  o.ocultarImg   = !document.getElementById('ep-fest-ver-img').checked;
  o.ocultarTexto = !document.getElementById('ep-fest-ver-texto').checked;
  actualizarPreviewFestividadEP(k);
}

// Al guardar: sube las fotos nuevas y devuelve las opciones limpias (solo lo que difiere del original)
async function opcionesFestividadParaGuardar(){
  const ks = Object.keys(festImgPendiente).filter(k => FESTIVIDADES[k]);
  for(let i = 0; i < ks.length; i++){
    mostrarToast(`Subiendo imagen de fecha especial ${i + 1} de ${ks.length}…`);
    opcEP(ks[i]).img = await subirImagenCloudinary(festImgPendiente[ks[i]]);
  }
  festImgPendiente = {};
  const limpio = {};
  Object.keys(festOpcEditando).forEach(k => {
    if(!FESTIVIDADES[k]) return;
    const o = festOpcEditando[k], r = {};
    if(o.img) r.img = o.img;
    if(o.ocultarImg) r.ocultarImg = true;
    if(o.ocultarTexto) r.ocultarTexto = true;
    if(Object.keys(r).length) limpio[k] = r;
  });
  return limpio;
}

function renderOpcionesFestividad(seleccion){
  const cont = document.getElementById('ep-fest-opciones');
  if(!cont) return;
  const opciones = [['', { nombre: 'Ninguna', cuando: 'Página normal', icono: '✕' }], ...Object.entries(FESTIVIDADES)];
  cont.innerHTML = opciones.map(([k, f]) => `
    <label class="fest-opcion${k === seleccion ? ' activa' : ''}">
      <input type="radio" name="ep-festividad" value="${k}" ${k === seleccion ? 'checked' : ''} onchange="elegirFestividadEP(this.value)">
      <span class="fest-opcion-icono">${f.icono}</span>
      <span class="fest-opcion-txt"><strong>${f.nombre}</strong><small>${f.cuando}</small></span>
    </label>`).join('');
  actualizarPreviewFestividadEP(seleccion);
}

function elegirFestividadEP(k){
  document.querySelectorAll('.fest-opcion').forEach(l => l.classList.toggle('activa', l.querySelector('input').value === k));
  actualizarPreviewFestividadEP(k);
}

function actualizarPreviewFestividadEP(k){
  const prev = document.getElementById('ep-fest-preview');
  const textoWrap = document.getElementById('ep-fest-texto-wrap');
  const imgWrap = document.getElementById('ep-fest-img-wrap');
  const input = document.getElementById('ep-fest-texto');
  if(!prev) return;
  if(!k || !FESTIVIDADES[k]){
    prev.style.display = 'none';
    if(textoWrap) textoWrap.style.display = 'none';
    if(imgWrap) imgWrap.style.display = 'none';
    return;
  }
  const f = FESTIVIDADES[k];
  const o = festOpcEditando[k] || {};
  const propia = !!(festImgPendiente[k] || o.img);
  const verImg = !o.ocultarImg, verTexto = !o.ocultarTexto;
  if(imgWrap){
    imgWrap.style.display = '';
    document.getElementById('ep-fest-img-nombre').textContent = f.nombre;
    document.getElementById('ep-fest-img-estado').textContent = festImgPendiente[k]
      ? 'Imagen nueva elegida: se sube al tocar «Guardar cambios».'
      : (o.img ? 'Estás usando una imagen propia.' : 'Estás usando el dibujo original.');
    document.getElementById('ep-fest-original-btn').style.display = propia ? '' : 'none';
    document.getElementById('ep-fest-ver-img').checked = verImg;
    document.getElementById('ep-fest-ver-texto').checked = verTexto;
  }
  const cinta = esc((input && input.value.trim()) || f.cinta);
  prev.style.display = '';
  prev.innerHTML = `
    <div class="fest-prev-cinta" style="background:${f.fondo};color:${f.color}">${f.icono} ${cinta} ✦ ${f.icono} ${cinta}</div>
    ${verImg ? `<img src="${esc(srcImagenFestEP(k))}" alt="">` : ''}
    ${verTexto ? `<div class="fest-prev-titulo">${esc(f.titulo)}</div><div class="fest-prev-frase">${esc(f.frase)}</div>` : ''}
    ${!verImg && !verTexto ? '<div class="fest-prev-frase" style="padding-top:1rem">Solo se muestran la cinta y el efecto animado</div>' : ''}`;
  if(textoWrap) textoWrap.style.display = '';
  if(input) input.placeholder = f.cinta;
}

function festividadElegidaEP(){
  const r = document.querySelector('input[name="ep-festividad"]:checked');
  const k = r ? r.value : '';
  return FESTIVIDADES[k] ? k : '';
}
