import{e as d,p as ha,a as ne,I as Ne,d as h,g as K,m as O,l as ie,b as _e,c as z,f as oa,S as N,h as x,j as la,i as se,R as ke,L as y,k as Z,t as ua,s as R,$ as s,n as H,o as Rt,q as m,r as L,u as Be,v as Ma,w as U,C as Ve,O as Ca,x as ea,y as Nt,z as _,A as we,B as ee,D as za,P as Fe,E as _t,F as kt,G as Bt,H as Vt,J as je,K as Ft,M as jt,N as zt,Q as ze,T as Ht,U as He,V as Gt,W as Ce,X as pa,Y as le,Z as Ut,_ as Ge,a0 as Ue,a1 as Ye,a2 as Yt,a3 as Xe,a4 as xa,a5 as Je,a6 as na,a7 as G,a8 as aa,a9 as _a,aa as $e,ab as We,ac as ka,ad as Xt,ae as Jt}from"./index-xmGoTFGT.js";import{alCambiarSesion as Wt,salir as Qe,ingresar as Qt,mensajeErrorLogin as Kt}from"./sesion-DQxoALrm.js";import"./firebase-gGrxKeOG.js";import"./firebase-auth-BfV3MURY.js";const Zt=`\r
<!-- ADMIN BAR (se muestra solo en modo admin) -->\r
<div id="admin-bar" class="admin-bar" style="display:none">\r
  <div class="admin-badge">\r
    <span class="dot-live"></span>\r
    <span class="badge-normal">Modo Administrador — <span id="admin-badge-nombre"></span></span>\r
    <span class="badge-borrador" title="Los cambios NO se verán en la página hasta que presiones Publicar">Borrador · no visible al público</span>\r
  </div>\r
  <div class="admin-actions">\r
    <button class="btn-admin-add" data-accion="abrirModalAgregar">+ Agregar producto</button>\r
    <button class="btn-admin-reset" data-accion="abrirModalReorden">⇅ Reordenar</button>\r
    <button class="btn-admin-reset" data-accion="abrirModalCategorias">👁 Categorías</button>\r
    <button class="btn-admin-reset" data-accion="abrirModalMarquee">📢 Cinta Promocional</button>\r
    <button class="btn-admin-reset" data-accion="abrirModalEditarPagina">✏ Editar página</button>\r
    <button class="btn-admin-reset" id="btn-herramientas" data-accion="abrirModalHerramientas" style="display:none">⚙ Herramientas</button>\r
    <button data-accion="logoutAdmin">Salir</button>\r
  </div>\r
</div>\r
\r
<!-- PANEL DEL BORRADOR (solo ?admin2, con sesión iniciada) -->\r
<div class="borrador-panel" id="borrador-panel">\r
  <div class="borrador-panel-titulo">📝 Borrador <small>no visible al público</small></div>\r
  <div class="borrador-aviso" id="borrador-aviso" style="display:none">\r
    ⚠ La página publicada tiene cambios que no están en este borrador (por ejemplo, alguien editó desde ?admin). Si publica, esos cambios se sobrescribirán.\r
    <button type="button" class="borrador-aviso-ok" data-accion="ignorarAvisoBorrador">Ya lo revisé, ocultar aviso</button>\r
  </div>\r
  <div class="borrador-panel-botones">\r
    <button type="button" class="bp-sec" data-accion="verPaginaPublicada" title="Abre la página que ven los visitantes en otra pestaña">👁 Ver publicada</button>\r
    <button type="button" class="bp-sec" data-accion="descartarBorrador" title="Vuelve el borrador a como está la página publicada">↺ Descartar</button>\r
    <button type="button" class="bp-sec" data-accion="abrirVersiones" title="Volver a una versión publicada anteriormente">🕘 Versiones</button>\r
    <button type="button" class="bp-pub" id="btn-publicar-borrador" data-accion="publicarBorrador">🚀 Publicar en la página</button>\r
  </div>\r
</div>\r
\r
<!-- MODAL AGREGAR PRODUCTO (admin) -->\r
<div class="admin-modal-overlay" id="admin-modal" data-accion="cerrarAdminModal">\r
  <div class="admin-modal">\r
    <button type="button" class="admin-close" aria-label="Cerrar" data-cerrar="admin-modal">✕</button>\r
    <h2>Nuevo producto</h2>\r
    <p class="a-subtitle" id="admin-modal-subtitle"></p>\r
\r
    <div class="admin-field">\r
      <label>Nombre del producto *</label>\r
      <input type="text" id="a-nombre" placeholder="">\r
    </div>\r
    <div class="admin-field">\r
      <label>Precio</label>\r
      <input type="text" id="a-precio" placeholder="Ej: $25.000">\r
    </div>\r
    <div class="admin-field oferta-check-field">\r
      <label class="oferta-check-label">\r
        <input type="checkbox" id="a-es-oferta" data-cambio="toggleCampoOferta">\r
        <span>🏷 Agregar a la sección OFERTAS</span>\r
      </label>\r
    </div>\r
    <div class="admin-field oferta-precio-field" id="a-oferta-wrap" style="display:none">\r
      <label>Precio final con descuento *</label>\r
      <input type="text" id="a-precio-oferta" placeholder="Ej: $18.000">\r
      <p style="margin:4px 0 0;font-size:11px;color:var(--text-soft)">El precio de arriba se mostrará tachado y este precio se destacará como el nuevo precio de oferta.</p>\r
    </div>\r
    <div class="admin-field">\r
      <label>Categorías * <span style="font-size:10px;color:var(--text-soft);text-transform:none;letter-spacing:0">(podés elegir más de una)</span></label>\r
      <div id="a-tipos-checks" style="display:flex;flex-wrap:wrap;gap:8px;padding:10px 0;min-height:36px"></div>\r
      <button type="button" data-accion="toggleNuevaCat" style="margin-top:4px;background:none;border:1px dashed var(--detalles);border-radius:2px;padding:6px 12px;cursor:pointer;font-family:'Jost';font-size:13px;color:var(--text-soft)">＋ Nueva categoría</button>\r
      <div id="a-tipo-nueva-wrap" style="display:none;margin-top:8px">\r
        <input type="text" id="a-tipo-nueva" placeholder="Nombre de la nueva categoría" style="width:100%;padding:10px 14px;border:1px solid var(--detalles);border-radius:2px;font-family:'Jost';font-size:14px;color:var(--text);background:var(--secciones);outline:none">\r
      </div>\r
    </div>\r
    <div class="admin-field">\r
      <label>Descripción *</label>\r
      <textarea id="a-desc" placeholder="Contá sus características, qué lo hace especial…"></textarea>\r
    </div>\r
    <div class="admin-field">\r
      <label>Fotos del producto * <span style="font-size:10px;color:var(--text-soft);text-transform:none;letter-spacing:0">(hasta 3 fotos · solo imágenes · hacé clic en una para marcarla como portada)</span></label>\r
      <label class="admin-foto-label" for="a-foto-input">\r
        <svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>\r
        <span id="a-foto-texto">Hacé clic para subir imágenes (máximo 3)</span>\r
      </label>\r
      <input type="file" id="a-foto-input" accept="image/jpeg,image/png,image/webp" multiple style="display:none" data-archivo="agregarFotos">\r
      <div class="fotos-preview-grid" id="fotos-preview-grid"></div>\r
    </div>\r
\r
    <div class="admin-modal-btns">\r
      <button class="btn-cancelar" data-cerrar="admin-modal">Cancelar</button>\r
      <button class="btn-guardar" data-accion="guardarProducto">Guardar producto</button>\r
    </div>\r
  </div>\r
</div>\r
\r
<!-- MODAL REORDENAR (admin) -->\r
<div class="reorder-modal-overlay" id="reorder-modal" data-accion="cerrarModalReorden">\r
  <div class="reorder-modal">\r
    <button type="button" class="admin-close" aria-label="Cerrar" data-cerrar="reorder-modal">✕</button>\r
    <h2>Reordenar productos</h2>\r
    <p class="a-subtitle">Arrastrá las tarjetas para cambiar el orden</p>\r
    <div class="admin-field" style="margin-bottom:1.4rem">\r
      <label>Categoría</label>\r
      <select id="reorder-cat-select" data-cambio="cambiarCatReorden"></select>\r
    </div>\r
    <ul class="reorder-list" id="reorder-list"></ul>\r
    <div class="reorder-modal-btns">\r
      <button class="btn-cancelar" data-cerrar="reorder-modal">Cancelar</button>\r
      <button class="btn-guardar" data-accion="guardarReorden">Guardar orden</button>\r
    </div>\r
  </div>\r
</div>\r
\r
<!-- MODAL CATEGORÍAS (admin) -->\r
<div class="cat-modal-overlay" id="cat-modal" data-accion="cerrarModalCategorias">\r
  <div class="cat-modal">\r
    <button type="button" class="admin-close" aria-label="Cerrar" data-cerrar="cat-modal">✕</button>\r
    <h2>Categorías visibles</h2>\r
    <p class="a-subtitle">Elegí cuáles mostrar en la página y la imagen de cada una</p>\r
    <p style="font-size:11px;color:var(--text-soft);margin:-0.6rem 0 1rem">Tocá el círculo de una categoría para elegir su imagen (aparece en el carrusel de categorías). Si no elegís ninguna, se usa la foto del primer producto. Con «En el carrusel de categorías» elegís cuáles aparecen en ese carrusel.</p>\r
    <div id="cat-toggle-list"></div>\r
    <div class="reorder-modal-btns" style="margin-top:2rem">\r
      <button class="btn-cancelar" data-cerrar="cat-modal">Cancelar</button>\r
      <button class="btn-guardar" data-accion="guardarCategorias">Guardar</button>\r
    </div>\r
  </div>\r
</div>\r
\r
\r
<!-- MODAL EDITAR PÁGINA (admin) -->\r
<div class="admin-modal-overlay" id="edit-pagina-modal" data-accion="cerrarModalEditarPagina">\r
  <div class="admin-modal" style="max-height:90vh;overflow-y:auto">\r
    <button type="button" class="admin-close" aria-label="Cerrar" data-cerrar="edit-pagina-modal">✕</button>\r
    <h2>Editar contenido de la página</h2>\r
    <p class="a-subtitle">Los cambios se aplican al instante en toda la página</p>\r
\r
    <!-- TABS -->\r
    <div class="ep-tabs" style="display:flex;flex-wrap:wrap;gap:8px;margin:1.2rem 0 1.6rem;border-bottom:1px solid var(--detalles);padding-bottom:0">\r
      <button class="ep-tab active" data-tab="hero" data-accion="cambiarTabEP" data-arg="hero">Inicio</button>\r
      <button class="ep-tab" data-tab="nosotros" data-accion="cambiarTabEP" data-arg="nosotros">Nosotros</button>\r
      <button class="ep-tab" data-tab="contacto" data-accion="cambiarTabEP" data-arg="contacto">Contacto</button>\r
      <button class="ep-tab" data-tab="videos" data-accion="cambiarTabEP" data-arg="videos">Videos e imágenes</button>\r
      <button class="ep-tab" data-tab="fiestas" data-accion="cambiarTabEP" data-arg="fiestas">Fechas especiales</button>\r
    </div>\r
\r
    <!-- TAB: INICIO / HERO -->\r
    <div class="ep-panel" id="ep-panel-hero">     \r
      <div class="admin-field">\r
        <label>Imagen del título principal (logo del hero)</label>\r
        <p style="font-size:11px;color:var(--text-soft);margin:0 0 8px">Subí la imagen que reemplaza el texto del título en el hero. Se sube a Cloudinary y se aplica automáticamente.</p>\r
        <label class="admin-foto-label" for="ep-hero-logo-input" style="margin-top:4px">\r
          <svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>\r
          <span id="ep-hero-logo-texto">Hacé clic para subir la imagen del título</span>\r
        </label>\r
        <input type="file" id="ep-hero-logo-input" accept="image/png,image/jpeg,image/webp" style="display:none" data-archivo="cargarHeroLogo">\r
        <div id="ep-hero-logo-preview" style="margin-top:10px;display:none">\r
          <img id="ep-hero-logo-thumb" src="" alt="Preview" style="max-width:220px;border-radius:4px;border:1px solid var(--detalles)">\r
        </div>\r
        <div id="ep-hero-logo-actual" style="margin-top:8px;display:none">\r
          <p style="font-size:11px;color:var(--text-soft);margin:0 0 4px">Imagen actual:</p>\r
          <img id="ep-hero-logo-actual-img" src="" alt="Logo actual" style="max-width:180px;border-radius:4px;opacity:0.7;border:1px solid var(--detalles)">\r
        </div>\r
      </div>\r
      <div class="admin-field">\r
        <label>Imagen para el NAV (Al lado de la marca)</label>\r
        <p style="font-size:11px;color:var(--text-soft);margin:0 0 8px">Subí la imagen que aparecerá junto a tu marca en la barra superior. Usá un archivo PNG con fondo transparente.</p>\r
        <label class="admin-foto-label" for="ep-nav-logo-input" style="margin-top:4px">\r
          <svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>\r
          <span id="ep-nav-logo-texto">Hacé clic para subir la imagen del NAV</span>\r
        </label>\r
        <input type="file" id="ep-nav-logo-input" accept="image/png,image/jpeg,image/webp" style="display:none" data-archivo="cargarNavLogo">       \r
        <div id="ep-nav-logo-preview" style="margin-top:10px;display:none">\r
          <img id="ep-nav-logo-thumb" src="" alt="Preview" style="max-height:40px;border-radius:4px;border:1px solid var(--detalles);background:#f9f9f9;padding:4px">\r
        </div>        \r
        <div id="ep-nav-logo-actual" style="margin-top:8px;display:none">\r
          <p style="font-size:11px;color:var(--text-soft);margin:0 0 4px">Imagen actual:</p>\r
          <img id="ep-nav-logo-actual-img" src="" alt="Logo actual" style="max-height:40px;border-radius:4px;opacity:0.7;border:1px solid var(--detalles);background:#f9f9f9;padding:4px">\r
        </div>\r
      </div>\r
      <div class="admin-field">\r
        <label>Rubro (ej: Indumentaria y joyería)</label>\r
        <input type="text" id="ep-rubro" placeholder="Ej: Indumentaria y joyería">\r
      </div>\r
      <div class="admin-field">\r
        <label>Ubicación (ej: Córdoba)</label>\r
        <input type="text" id="ep-ubicacion" placeholder="Ej: Córdoba">\r
      </div>\r
      <div class="admin-field">\r
        <label>Subtítulo del hero</label>\r
        <textarea id="ep-hero-subtitulo" rows="2" placeholder="Frase principal debajo del título…"></textarea>\r
      </div>\r
      <div class="admin-field">\r
        <label>Imagen de la sección Nosotros</label>\r
        <p style="font-size:11px;color:var(--text-soft);margin:0 0 8px">Usá un PNG con fondo transparente (se conserva la transparencia).</p>\r
        <label class="admin-foto-label" for="ep-nosotros-img-input" style="margin-top:6px">\r
          <svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>\r
          <span id="ep-nosotros-img-texto">Hacé clic para cambiar la imagen</span>\r
        </label>\r
        <input type="file" id="ep-nosotros-img-input" accept="image/png,image/jpeg,image/webp" style="display:none" data-archivo="cargarImagenNosotros">\r
        <div id="ep-nosotros-img-preview" style="margin-top:10px;display:none">\r
          <img id="ep-nosotros-img-thumb" src="" alt="Preview" style="max-width:160px;border-radius:4px;border:1px solid var(--detalles);background:#f9f9f9">\r
        </div>\r
        <button type="button" data-accion="usarImagenNosotrosOriginal" style="margin-top:8px;background:none;border:1px dashed var(--detalles);border-radius:2px;padding:6px 12px;cursor:pointer;font-size:12px;color:var(--text-soft)">↺ Usar la imagen original</button>\r
      </div>\r
    </div>\r
\r
    <!-- TAB: VIDEOS -->\r
    <div class="ep-panel" id="ep-panel-videos" style="display:none">\r
      <div class="admin-field">\r
        <label>Videos de la página principal</label>\r
        <p style="font-size:11px;color:var(--text-soft);margin:0 0 8px">Hasta 3 videos en total (MP4, WEBM o MOV, máximo 40 MB cada uno). Para cada video elegí <strong>dónde</strong> se ubica y si se reproduce solo; los demás se ven con "tocar para ver".</p>\r
        <div class="ep-aviso-cuota" role="note">\r
          <strong>⚠ Máximo 1 video automático.</strong>\r
          No se pueden seleccionar 2 o más videos que se reproduzcan solos, por la cuota del plan gratuito de Cloudinary (donde se alojan los videos). Un video automático se descarga en todas las visitas y consume mucho del plan.\r
        </div>\r
        <label class="admin-foto-label" for="ep-video-input" id="ep-video-label" style="margin-top:4px">\r
          <svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>\r
          <span id="ep-video-texto">Hacé clic para agregar un video</span>\r
        </label>\r
        <input type="file" id="ep-video-input" accept="video/mp4,video/webm,video/quicktime" style="display:none" data-archivo="agregarVideoInicio">\r
        <div class="ep-videos-lista" id="ep-videos-lista"></div>\r
      </div>\r
      <div class="admin-field">\r
        <label>Imágenes decorativas</label>\r
        <p style="font-size:11px;color:var(--text-soft);margin:0 0 8px">Hasta 5 imágenes (JPG, PNG o WEBP) para decorar la página: entre secciones o entre categorías de productos. Se reducen automáticamente antes de subirse. Los PNG conservan la transparencia.</p>\r
        <label class="admin-foto-label" for="ep-imagen-input" id="ep-imagen-label" style="margin-top:4px">\r
          <svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>\r
          <span id="ep-imagen-texto">Hacé clic para agregar imágenes</span>\r
        </label>\r
        <input type="file" id="ep-imagen-input" accept="image/jpeg,image/png,image/webp" multiple style="display:none" data-archivo="agregarImagenDeco">\r
        <div class="ep-videos-lista" id="ep-imagenes-lista"></div>\r
        <button type="button" class="ep-btn-acomodar" id="ep-btn-acomodar" data-accion="abrirAcomodarVideos" style="display:none">\r
          🗺 Organizar videos e imágenes en la página\r
        </button>\r
        <button type="button" class="ep-btn-acomodar" id="ep-btn-estilo" data-accion="abrirEstiloMedios" style="display:none">\r
          🎨 Forma, tamaño y marco de videos e imágenes\r
        </button>\r
      </div>\r
    </div>\r
\r
    <!-- TAB: NOSOTROS -->\r
    <div class="ep-panel" id="ep-panel-nosotros" style="display:none">\r
      <div class="admin-field">\r
        <label>Etiqueta (ej: Nuestra esencia)</label>\r
        <input type="text" id="ep-nos-label" placeholder="">\r
      </div>\r
      <div class="admin-field">\r
        <label>Título</label>\r
        <input type="text" id="ep-nos-titulo" placeholder="">\r
      </div>\r
      <div class="admin-field">\r
        <label>Párrafo 1</label>\r
        <textarea id="ep-nos-p1" rows="3"></textarea>\r
      </div>\r
      <div class="admin-field">\r
        <label>Párrafo 2</label>\r
        <textarea id="ep-nos-p2" rows="3"></textarea>\r
      </div>\r
      <div class="admin-field">\r
        <label>Párrafo 3</label>\r
        <textarea id="ep-nos-p3" rows="3"></textarea>\r
      </div>\r
      <div class="admin-field">\r
        <label>Slogan</label>\r
        <input type="text" id="edit-nosotros-slogan">\r
      </div>\r
      <div class="admin-field">\r
        <label>Stat 1 — Número / Símbolo</label>\r
        <input type="text" id="ep-stat1-num" placeholder="Ej: 100%">\r
      </div>\r
      <div class="admin-field">\r
        <label>Stat 1 — Descripción</label>\r
        <input type="text" id="ep-stat1-label" placeholder="Ej: Estilo propio">\r
      </div>\r
      <div class="admin-field">\r
        <label>Stat 2 — Número / Símbolo</label>\r
        <input type="text" id="ep-stat2-num" placeholder="Ej: ★">\r
      </div>\r
      <div class="admin-field">\r
        <label>Stat 2 — Descripción</label>\r
        <input type="text" id="ep-stat2-label" placeholder="Ej: Tendencias actuales">\r
      </div>\r
    </div>\r
\r
    <!-- TAB: FECHAS ESPECIALES -->\r
    <div class="ep-panel" id="ep-panel-fiestas" style="display:none">\r
      <div class="admin-field">\r
        <label>Fecha especial activa</label>\r
        <p style="font-size:11px;color:var(--text-soft);margin:0 0 10px">Elegí una y tocá «Guardar cambios»: se activan una cinta con el mensaje, un efecto animado suave en toda la página y una ilustración debajo de la portada. Para volver a la página normal, elegí «Ninguna».</p>\r
        <div class="fest-opciones" id="ep-fest-opciones"></div>\r
      </div>\r
      <div class="admin-field" id="ep-fest-texto-wrap" style="display:none">\r
        <label>Texto de la cinta <span style="font-size:10px;color:var(--text-soft);text-transform:none;letter-spacing:0">(opcional)</span></label>\r
        <input type="text" id="ep-fest-texto" maxlength="80" data-entrada="refrescarPreviewFestividadEP">\r
        <p style="margin:4px 0 0;font-size:11px;color:var(--text-soft)">Si lo dejás vacío se usa el texto sugerido. Se repite varias veces a lo largo de la cinta. Si tenés la cinta promocional activa, sus banners se muestran después.</p>\r
      </div>\r
      <div class="admin-field" id="ep-fest-img-wrap" style="display:none">\r
        <label>Imagen de <span id="ep-fest-img-nombre" style="text-transform:none;letter-spacing:0"></span></label>\r
        <p id="ep-fest-img-estado" style="font-size:11px;color:var(--text-soft);margin:0 0 8px"></p>\r
        <label class="admin-foto-label" for="ep-fest-img-input">\r
          <svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>\r
          <span>Hacé clic para poner una imagen tuya</span>\r
        </label>\r
        <input type="file" id="ep-fest-img-input" accept="image/png,image/jpeg,image/webp" style="display:none" data-archivo="cargarImagenFestividadEP">\r
        <p style="font-size:11px;color:var(--text-soft);margin:6px 0 0">Ideal un PNG con fondo transparente. Cada fecha guarda su propia imagen.</p>\r
        <button type="button" id="ep-fest-original-btn" data-accion="usarDibujoOriginalFestEP" style="margin-top:8px;background:none;border:1px dashed var(--detalles);border-radius:2px;padding:6px 12px;cursor:pointer;font-size:12px;color:var(--text-soft)">↺ Volver al dibujo original</button>\r
        <div style="display:flex;gap:16px;flex-wrap:wrap;margin-top:12px">\r
          <label style="display:flex;align-items:center;gap:6px;font-size:12px;text-transform:none;letter-spacing:0;margin:0"><input type="checkbox" id="ep-fest-ver-img" style="width:auto" data-cambio="cambiarVisibilidadFestEP"> Mostrar la imagen</label>\r
          <label style="display:flex;align-items:center;gap:6px;font-size:12px;text-transform:none;letter-spacing:0;margin:0"><input type="checkbox" id="ep-fest-ver-texto" style="width:auto" data-cambio="cambiarVisibilidadFestEP"> Mostrar el título y la frase</label>\r
        </div>\r
      </div>\r
      <div class="fest-preview" id="ep-fest-preview" style="display:none"></div>\r
    </div>\r
\r
    <!-- TAB: CONTACTO -->\r
    <div class="ep-panel" id="ep-panel-contacto" style="display:none">\r
      <div class="admin-field">\r
        <label>Número de WhatsApp <span style="font-size:10px;color:var(--text-soft);text-transform:none;letter-spacing:0">(sin +, sin espacios · ej: 5491123456789)</span></label>\r
        <input type="text" id="ep-whatsapp" placeholder="Ej: 5491123456789">\r
        <p style="margin:4px 0 0;font-size:11px;color:var(--text-soft)">⚠ Al guardar, todos los botones y links de WhatsApp de la página se actualizan automáticamente.</p>\r
      </div>\r
      <div class="admin-field">\r
        <label>Número visible (solo estético, ej: +54 351 123-4567)</label>\r
        <input type="text" id="ep-wa-display" placeholder="+54 351 123-4567">\r
      </div>\r
      <div class="admin-field">\r
        <label>Mensaje al contactar (botones genéricos)</label>\r
        <textarea id="ep-wa-texto" rows="2"></textarea>\r
      </div>\r
      <div class="admin-field">\r
        <label>Mensaje al consultar por un producto</label>\r
        <textarea id="ep-wa-texto-producto" rows="2" placeholder="Usá {nombre} para incluir el nombre del producto"></textarea>\r
      </div>\r
      <div class="admin-field" style="margin-top:1.4rem;border-top:1px solid var(--detalles);padding-top:1.4rem">\r
        <label>Usuario de Instagram <span style="font-size:10px;color:var(--text-soft);text-transform:none;letter-spacing:0">(sin @)</span></label>\r
        <input type="text" id="ep-instagram" placeholder="Ej: alma_joyas1">\r
        <p style="margin:4px 0 0;font-size:11px;color:var(--text-soft)">⚠ Al guardar, todos los links de Instagram de la página se actualizan automáticamente.</p>\r
      </div>\r
      <div class="admin-field">\r
        <label>Etiqueta de contacto</label>\r
        <input type="text" id="ep-contacto-label" placeholder="Ej: Hablemos">\r
      </div>\r
      <div class="admin-field">\r
        <label>Título de contacto</label>\r
        <input type="text" id="ep-contacto-titulo" placeholder="Ej: ¿Buscás algo especial?">\r
      </div>\r
      <div class="admin-field">\r
        <label>Título del bloque CTA</label>\r
        <input type="text" id="ep-cta-titulo" placeholder="">\r
      </div>\r
      <div class="admin-field">\r
        <label>Texto del bloque CTA</label>\r
        <textarea id="ep-cta-parrafo" rows="3"></textarea>\r
      </div>\r
      <div class="admin-field">\r
        <label>Texto del botón CTA</label>\r
        <input type="text" id="ep-cta-boton" placeholder="Ej: Escribinos por WhatsApp">\r
      </div>\r
    </div>\r
\r
    <div class="admin-modal-btns" style="margin-top:1.6rem">\r
      <button class="btn-cancelar" data-cerrar="edit-pagina-modal">Cancelar</button>\r
      <button class="btn-guardar" data-accion="guardarEditarPagina">Guardar cambios</button>\r
    </div>\r
  </div>\r
</div>\r
\r
<!-- MODAL CINTA PROMOCIONAL (admin) -->\r
<div class="admin-modal-overlay" id="marquee-modal-overlay">\r
  <div class="admin-modal" style="max-width:720px;max-height:90vh;overflow-y:auto">\r
    <button type="button" class="admin-close" aria-label="Cerrar" data-cerrar="marquee-modal-overlay">✕</button>\r
    <h2>Cinta Promocional</h2>\r
    <p class="a-subtitle">Edite los mensajes que se desplazan en la barra superior</p>\r
\r
    <div class="admin-field" style="display:flex;gap:14px;flex-wrap:wrap;border-bottom:1px solid var(--detalles);padding-bottom:1.2rem;margin-bottom:1.2rem">\r
      <label style="flex:1;min-width:140px">\r
        <span style="display:block;margin-bottom:4px">Activar cinta</span>\r
        <input type="checkbox" id="mq-activo" data-cambio="previewMarqueeConfig">\r
      </label>\r
      <label style="flex:1;min-width:140px">\r
        <span style="display:block;margin-bottom:4px">Velocidad (seg. por vuelta)</span>\r
        <input type="number" id="mq-velocidad" min="5" max="120" step="1" value="30" data-entrada="previewMarqueeConfig">\r
      </label>\r
      <label style="flex:1;min-width:140px">\r
        <span style="display:block;margin-bottom:4px">Alto de la barra (px)</span>\r
        <input type="number" id="mq-altura" min="24" max="80" step="1" value="38" data-entrada="previewMarqueeConfig">\r
      </label>\r
      <label style="flex:1;min-width:140px">\r
        <span style="display:block;margin-bottom:4px">Color de fondo</span>\r
        <input type="color" id="mq-fondo" value="#1a1a1a" data-entrada="previewMarqueeConfig" style="width:100%;height:36px;border:1px solid var(--detalles);cursor:pointer">\r
      </label>\r
    </div>\r
\r
    <div class="admin-field">\r
      <label>Vista previa</label>\r
      <div id="mq-preview-wrap" style="overflow:hidden;border-radius:4px;border:1px solid var(--detalles)">\r
        <div class="marquee-track" id="mq-preview-track">\r
          <div class="marquee-content" id="mq-preview-content"></div>\r
          <div class="marquee-content" id="mq-preview-content-b" aria-hidden="true"></div>\r
        </div>\r
      </div>\r
    </div>\r
\r
    <div class="admin-field" style="margin-top:1.4rem">\r
      <label>Banners <span style="font-size:10px;color:var(--text-soft);text-transform:none;letter-spacing:0">(arrastrá para reordenar)</span></label>\r
      <ul class="reorder-list" id="mq-banner-list" style="margin-top:8px"></ul>\r
      <button type="button" data-accion="abrirFormBanner" data-args='[null]' style="margin-top:10px;background:none;border:1px dashed var(--detalles);border-radius:2px;padding:8px 14px;cursor:pointer;font-family:'Jost';font-size:13px;color:var(--text-soft);width:100%">＋ Agregar banner</button>\r
    </div>\r
\r
    <div class="admin-modal-btns" style="margin-top:1.6rem">\r
      <button class="btn-cancelar" data-cerrar="marquee-modal-overlay">Cancelar</button>\r
      <button class="btn-guardar" data-accion="guardarMarqueeConfig">Guardar cambios</button>\r
    </div>\r
  </div>\r
</div>\r
\r
<!-- SUB-MODAL: agregar/editar un banner individual -->\r
<div class="admin-modal-overlay" id="banner-form-overlay" data-accion="cerrarFormBanner" style="z-index:10000">\r
  <div class="admin-modal" style="max-width:480px">\r
    <button type="button" class="admin-close" aria-label="Cerrar" data-cerrar="banner-form-overlay">✕</button>\r
    <h2 id="banner-form-titulo">Nuevo banner</h2>\r
\r
    <input type="hidden" id="bf-id">\r
\r
    <div class="admin-field">\r
      <label>Texto *</label>\r
      <input type="text" id="bf-texto" placeholder="Ej: 20% OFF en anillos" data-entrada="previewBannerFormLive">\r
    </div>\r
    <div class="admin-field" style="display:flex;gap:10px">\r
      <div style="flex:1">\r
        <label>Ícono / emoji</label>\r
        <input type="text" id="bf-icono" placeholder="💎" maxlength="4" data-entrada="previewBannerFormLive">\r
      </div>\r
      <div style="flex:1">\r
        <label>Separador después</label>\r
        <select id="bf-separador" data-cambio="previewBannerFormLive">\r
          <option value="">Ninguno</option>\r
          <option value="•">•</option>\r
          <option value="★">★</option>\r
          <option value="|">|</option>\r
          <option value="♥">♥</option>\r
          <option value="✦">✦</option>\r
        </select>\r
      </div>\r
    </div>\r
    <div class="admin-field" style="display:flex;gap:10px">\r
      <div style="flex:1">\r
        <label>Color de texto</label>\r
        <input type="color" id="bf-color" value="#ffffff" data-entrada="previewBannerFormLive" style="width:100%;height:36px;border:1px solid var(--detalles);cursor:pointer">\r
      </div>\r
      <div style="flex:1">\r
        <label>Tamaño (px)</label>\r
        <input type="number" id="bf-tamano" min="10" max="32" value="14" data-entrada="previewBannerFormLive">\r
      </div>\r
    </div>\r
    <div class="admin-field">\r
      <label>Link (opcional, al hacer clic)</label>\r
      <input type="text" id="bf-link" placeholder="https://... o #productos" data-entrada="previewBannerFormLive">\r
    </div>\r
    <div class="admin-field" style="display:flex;gap:14px;flex-wrap:wrap">\r
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;text-transform:none;letter-spacing:0">\r
        <input type="checkbox" id="bf-bold" style="width:auto" data-cambio="previewBannerFormLive"> Negrita\r
      </label>\r
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;text-transform:none;letter-spacing:0">\r
        <input type="checkbox" id="bf-italic" style="width:auto" data-cambio="previewBannerFormLive"> Cursiva\r
      </label>\r
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;text-transform:none;letter-spacing:0">\r
        <input type="checkbox" id="bf-uppercase" style="width:auto" data-cambio="previewBannerFormLive"> Mayúsculas\r
      </label>\r
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;text-transform:none;letter-spacing:0">\r
        <input type="checkbox" id="bf-badge" style="width:auto" data-cambio="previewBannerFormLive"> Badge destacado\r
      </label>\r
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;text-transform:none;letter-spacing:0">\r
        <input type="checkbox" id="bf-glow" style="width:auto" data-cambio="previewBannerFormLive"> Brillo/glow\r
      </label>\r
    </div>\r
\r
    <div class="admin-modal-btns">\r
      <button class="btn-cancelar" data-cerrar="banner-form-overlay">Cancelar</button>\r
      <button class="btn-guardar" data-accion="guardarBannerForm">Guardar banner</button>\r
    </div>\r
  </div>\r
</div>\r
\r
<!-- MODAL HERRAMIENTAS (admin) -->\r
<div class="cat-modal-overlay" id="tools-modal" data-accion="cerrarModalHerramientas">\r
  <div class="cat-modal">\r
    <button type="button" class="admin-close" aria-label="Cerrar" data-cerrar="tools-modal">✕</button>\r
    <h2>Herramientas</h2>\r
    <p class="a-subtitle">Fotos en Cloudinary y mantenimiento del catálogo</p>\r
\r
    <div class="admin-field">\r
      <label>Cloudinary</label>\r
      <p class="tools-estado" id="tools-cld-estado">Cargando…</p>\r
      <button class="btn-cancelar" data-accion="cambiarConfigCloudinary">Configurar Cloudinary</button>\r
    </div>\r
\r
    <div class="admin-field">\r
      <label>Fotos en formato anterior</label>\r
      <p class="tools-estado" id="tools-b64-estado">Cargando…</p>\r
      <button class="btn-guardar" id="tools-btn-migrar" data-accion="migrarFotosACloudinary">Migrar fotos a Cloudinary</button>\r
    </div>\r
\r
    <div class="admin-field">\r
      <label>Catálogo público</label>\r
      <p class="tools-estado">Usalo si, después de restaurar un respaldo o de editar en la consola de Firebase, algún contenido no se ve actualizado.</p>\r
      <button class="btn-cancelar" data-accion="reconstruirIndice">Regenerar índice</button>\r
    </div>\r
\r
    <div class="admin-field">\r
      <label>Respaldo</label>\r
      <p class="tools-estado">Descarga un archivo con todo el contenido (productos, categorías, textos, videos, cinta). No incluye las fotos: esas quedan en Cloudinary.</p>\r
      <button class="btn-cancelar" data-accion="exportarRespaldo">⬇ Descargar respaldo</button>\r
    </div>\r
\r
    <div class="admin-field" id="tools-importar-wrap">\r
      <label>Restaurar un respaldo</label>\r
      <p class="tools-estado" id="tools-importar-estado">Se restaura SOLO en el borrador (?admin2): después se revisa y se publica. La página publicada no se toca.</p>\r
      <label class="btn-cancelar tools-btn-archivo">📂 Elegir archivo de respaldo…\r
        <input type="file" accept="application/json,.json" data-archivo="importarRespaldo" hidden>\r
      </label>\r
    </div>\r
\r
    <div class="admin-field">\r
      <label>Fotos y videos en uso</label>\r
      <p class="tools-estado">Lista los archivos de Cloudinary que usa la página. Sirve para identificar en el panel de Cloudinary los que sobran (no se borra nada desde acá).</p>\r
      <button class="btn-cancelar" data-accion="listarMediosEnUso">Ver lista</button>\r
    </div>\r
\r
    <p class="tools-estado tools-version" id="tools-version"></p>\r
    <div class="tools-log" id="tools-log"></div>\r
  </div>\r
</div>\r
\r
<!-- ¿CONTINUAR EL BORRADOR? (al ingresar en ?admin2) -->\r
<div class="cat-modal-overlay" id="borrador-inicio-modal">\r
  <div class="cat-modal" role="dialog" aria-modal="true" aria-labelledby="borrador-inicio-titulo">\r
    <h2 id="borrador-inicio-titulo">Borrador sin publicar</h2>\r
    <p class="a-subtitle" id="borrador-inicio-detalle"></p>\r
    <p class="tools-estado">¿Querés seguir trabajando sobre ese borrador, o descartarlo y empezar de nuevo desde la página publicada?</p>\r
    <div class="admin-modal-btns">\r
      <button type="button" class="btn-cancelar" data-opcion="descartar">Descartar y empezar de nuevo</button>\r
      <button type="button" class="btn-guardar" data-opcion="continuar">Continuar el borrador</button>\r
    </div>\r
  </div>\r
</div>\r
\r
<!-- MODAL VERSIONES PUBLICADAS (solo ?admin2) -->\r
<div class="cat-modal-overlay" id="versiones-modal" data-cerrar-fuera="versiones-modal">\r
  <div class="cat-modal" role="dialog" aria-modal="true" aria-labelledby="versiones-titulo">\r
    <button type="button" class="admin-close" aria-label="Cerrar" data-cerrar="versiones-modal" aria-label="Cerrar">✕</button>\r
    <h2 id="versiones-titulo">Versiones publicadas</h2>\r
    <p class="a-subtitle">Cada vez que se publica, se guarda cómo estaba la página antes. Restaurar una versión la copia al BORRADOR: después la revisás y, si está bien, la publicás.</p>\r
    <div id="versiones-lista" class="versiones-lista"><p class="tools-estado">Cargando…</p></div>\r
  </div>\r
</div>\r
\r
<!-- MODAL LOGIN ADMIN -->\r
<div class="login-modal-overlay" id="login-modal">\r
  <div class="login-modal" role="dialog" aria-modal="true" aria-labelledby="login-titulo">\r
    <div class="login-modal-logo" id="login-modal-logo"></div>\r
    <h2 id="login-titulo">Acceso Administrador</h2>\r
    <p class="login-subtitle">Ingresá tus credenciales para continuar</p>\r
    <div class="login-field">\r
      <label for="login-email">Email</label>\r
      <input type="email" id="login-email" placeholder="admin@ejemplo.com" autocomplete="username">\r
    </div>\r
    <div class="login-field">\r
      <label for="login-password">Contraseña</label>\r
      <div class="login-password-wrapper">\r
        <input type="password" id="login-password" placeholder="••••••••" autocomplete="current-password">\r
        <button type="button" class="login-eye-btn" data-accion="toggleLoginPassword" title="Mostrar/ocultar contraseña" aria-label="Mostrar u ocultar la contraseña" id="login-eye-btn">\r
          <svg id="eye-icon-show" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18" height="18">\r
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>\r
            <circle cx="12" cy="12" r="3"/>\r
          </svg>\r
          <svg id="eye-icon-hide" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18" height="18" style="display:none">\r
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>\r
            <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>\r
            <line x1="1" y1="1" x2="23" y2="23"/>\r
          </svg>\r
        </button>\r
      </div>\r
    </div>\r
    <p class="login-error" id="login-error" role="alert"></p>\r
    <p class="login-forgot"><a href="#" data-accion="mostrarAyudaContrasena">¿Olvidaste tu contraseña?</a></p>\r
    <button class="login-btn" id="login-btn" data-accion="submitLogin">Ingresar</button>\r
    <button class="login-cancel" data-accion="cancelarLogin">Cancelar</button>\r
  </div>\r
</div>\r
\r
\r
\r
<!-- VENTANA: ACOMODAR VIDEOS (esquema visual de la página) -->\r
<div class="admin-modal-overlay vl-overlay" id="video-layout-modal" data-accion="cerrarAcomodarVideosFuera">\r
  <div class="admin-modal vl-modal">\r
    <button type="button" class="admin-close" aria-label="Cerrar" data-accion="cerrarAcomodarVideos" data-args='[false]'>✕</button>\r
    <h2>Organizar videos e imágenes</h2>\r
    <p class="a-subtitle">Distribución actual de la página</p>\r
    <p class="vl-instrucciones">\r
      <span class="vl-solo-compu">Arrastrá cada video o imagen a la ubicación deseada de la página.</span>\r
      <span class="vl-solo-cel">Tocá un video o imagen y después la ubicación deseada de la página.</span>\r
      También podés ubicarlos entre categorías de productos. Al soltarlo sobre otro elemento, se ubicará antes de este.\r
    </p>\r
    <div class="vl-ayuda-sel" id="vl-ayuda-sel" style="display:none"></div>\r
    <div class="vl-esquema" id="vl-esquema"></div>\r
    <div class="admin-actions vl-acciones">\r
      <button class="btn-cancelar" data-accion="cerrarAcomodarVideos" data-args='[false]'>Cancelar</button>\r
      <button class="btn-guardar" data-accion="cerrarAcomodarVideos" data-args='[true]'>Aplicar</button>\r
    </div>\r
    <p class="vl-nota">Después tocá «Guardar cambios» en «Editar página» para publicarlo.</p>\r
  </div>\r
</div>\r
\r
<!-- VENTANA: FORMATO DE VIDEOS E IMÁGENES (forma, tamaño, esquinas, marco) -->\r
<div class="admin-modal-overlay vl-overlay" id="video-estilo-modal" data-accion="cerrarEstiloMediosFuera">\r
  <div class="admin-modal ve-modal">\r
    <button type="button" class="admin-close" aria-label="Cerrar" data-accion="cerrarEstiloMedios" data-args='[false]'>✕</button>\r
    <h2>Formato de videos e imágenes</h2>\r
    <p class="a-subtitle">Vista previa de la página</p>\r
    <p class="vl-instrucciones">Elegí un video o imagen en el esquema y ajustá su forma, alineación, tamaño, esquinas y marco. La vista previa muestra cómo se verá en la página.</p>\r
    <div class="ve-layout">\r
      <div class="ve-esquema-wrap"><div class="vl-esquema ve-esquema" id="ve-esquema"></div></div>\r
      <div class="ve-panel" id="ve-panel">\r
        <div class="ve-sel-nombre" id="ve-sel-nombre"></div>\r
        <div class="ve-campo">\r
          <span class="ve-titulo">Forma</span>\r
          <div class="ve-formas" id="ve-formas">\r
            <button type="button" data-forma="original" data-accion="cambiarEstiloMedio" data-args='["forma", "original"]'><i class="ve-ico ve-ico-original"></i>Original</button>\r
            <button type="button" data-forma="cuadrado" data-accion="cambiarEstiloMedio" data-args='["forma", "cuadrado"]'><i class="ve-ico ve-ico-cuadrado"></i>Cuadrado</button>\r
            <button type="button" data-forma="circulo" data-accion="cambiarEstiloMedio" data-args='["forma", "circulo"]'><i class="ve-ico ve-ico-circulo"></i>Círculo</button>\r
          </div>\r
        </div>\r
        <div class="ve-campo">\r
          <span class="ve-titulo">Alineación</span>\r
          <div class="ve-formas ve-alinear" id="ve-alinear">\r
            <button type="button" data-alinear="izquierda" data-accion="cambiarEstiloMedio" data-args='["alinear", "izquierda"]'><i class="ve-ico-al ve-al-izq"><b></b></i>Izquierda</button>\r
            <button type="button" data-alinear="centro" data-accion="cambiarEstiloMedio" data-args='["alinear", "centro"]'><i class="ve-ico-al ve-al-cen"><b></b></i>Centro</button>\r
            <button type="button" data-alinear="derecha" data-accion="cambiarEstiloMedio" data-args='["alinear", "derecha"]'><i class="ve-ico-al ve-al-der"><b></b></i>Derecha</button>\r
          </div>\r
        </div>\r
        <div class="ve-campo">\r
          <span class="ve-titulo">Tamaño <b id="ve-tam-val"></b></span>\r
          <input type="range" id="ve-tam" min="20" max="100" step="5" data-entrada="cambiarEstiloMedio" data-arg="tam">\r
        </div>\r
        <div class="ve-campo" id="ve-radio-fila">\r
          <span class="ve-titulo">Esquinas redondeadas <b id="ve-radio-val"></b></span>\r
          <input type="range" id="ve-radio" min="0" max="80" step="1" data-entrada="cambiarEstiloMedio" data-arg="radio">\r
        </div>\r
        <div class="ve-campo">\r
          <span class="ve-titulo">Marco <b id="ve-marco-val"></b></span>\r
          <input type="range" id="ve-marco" min="0" max="20" step="1" data-entrada="cambiarEstiloMedio" data-arg="marco">\r
          <div class="ve-colores" id="ve-colores"></div>\r
        </div>\r
        <label class="ve-check"><input type="checkbox" id="ve-sombra" data-cambio="cambiarEstiloMedio" data-arg="sombra"> Sombra</label>\r
        <div class="ve-panel-btns">\r
          <button type="button" data-accion="restablecerEstiloMedio" title="Vuelve este elemento al formato original">↺ Restablecer</button>\r
          <button type="button" data-accion="copiarEstiloATodos" title="Aplica este mismo formato a todos los videos e imágenes">⧉ Aplicar a todos</button>\r
        </div>\r
      </div>\r
    </div>\r
    <div class="admin-actions vl-acciones">\r
      <button class="btn-cancelar" data-accion="cerrarEstiloMedios" data-args='[false]'>Cancelar</button>\r
      <button class="btn-guardar" data-accion="cerrarEstiloMedios" data-args='[true]'>Aplicar</button>\r
    </div>\r
    <p class="vl-nota">Después tocá «Guardar cambios» en «Editar página» para publicarlo.</p>\r
  </div>\r
</div>\r
`,Za=400;function Ke(){const a=K(),e=d;return{categoriasOcultas:e.categoriasOcultas,categoriaOrden:e.categoriaOrden,ordenCategorias:e.ordenCategorias,productosOcultos:e.productosOcultos,imagenesCategorias:Object.fromEntries(Object.entries(e.imagenesCategorias).filter(([t])=>a.includes(t))),categoriasFueraCarrusel:e.categoriasFueraCarrusel.filter(t=>a.includes(t)),categorias:a}}function Ha(){la(Ke())}let Oe=!1;async function ar(){const a=await h.leer(d.rutas.meta),e=a.exists&&a.data.lastModified||0;return!d.metaTs||e===d.metaTs?!1:(d.productos=await ie(),_e(a.data),d.metaTs=e,Ha(),z(),Oe||(Oe=!0,x("Otro administrador guardó cambios hace un momento: se cargaron antes de guardar los tuyos.",6e3)),!0)}async function X(a=[],e={}){const t=Date.now(),r=d.rutas,o=(g,w)=>w.tipo==="delete"?g.borrar(`${r.prods}/${w.id}`):g.escribir(`${r.prods}/${w.id}`,w.data),n=d.productos.map(ha),i=ne(n),c=[];for(let g=0;g<a.length;g+=Za){const w=a.slice(g,g+Za);if(g+Za>=a.length&&w.length+(i?i.length:1)+Ne+1<=480){c.push(...w);break}const b=h.lote();w.forEach(u=>o(b,u)),await b.commit()}const l=h.lote();c.forEach(g=>o(l,g));const p=Math.max(d.indicePartes||1,1);if(i){i.forEach((g,w)=>{const b={productos:g,lastModified:t};i.length>1&&(b.partes=i.length),l.escribir(w===0?r.indice:r.indiceParte(w),b)});for(let g=i.length;g<p;g++)l.borrar(r.indiceParte(g))}else{l.borrar(r.indice);for(let g=1;g<p;g++)l.borrar(r.indiceParte(g))}const f={lastModified:t,categorias:K(),indice:h.campoBorrar(),indiceVersion:h.campoBorrar()};return e.meta&&Object.assign(f,Ke()),l.escribir(r.meta,f,{merge:!0}),await l.commit(),d.metaTs=t,d.indicePartes=i?i.length:1,e.meta&&Ha(),i||O("⚠ El catálogo todavía tiene fotos guardadas dentro de la base (formato anterior).<br>"+tt(),12e3),t}async function Ze(a,e){const t=Date.now(),r=h.lote();return r.escribir(a,e),r.escribir(d.rutas.meta,{lastModified:t},{merge:!0}),await r.commit(),d.metaTs=t,t}async function er(){try{const[a,e]=await Promise.all([se(d.rutas),h.leer(d.rutas.meta)]);if(a&&(d.indicePartes=a.partes),!a||!e.exists)return!0;const t=e.data;if(t.indice!==void 0||t.indiceVersion!==void 0||la(t.categorias||[])!==la(K()))return!0;const r=o=>o.slice().sort((n,i)=>String(n.id).localeCompare(String(i.id)));return la(r(a.productos))!==la(r(d.productos.map(ha)))}catch(a){return console.warn("No se pudo comparar el índice (se regenera):",a),!0}}let ta=null;function at(){return ta||(ta=(async()=>{await d.cargaInicial;const[a,e]=await Promise.all([ie(),h.leer(d.rutas.meta)]);d.productos=a,e.exists&&(_e(e.data),d.metaTs=e.data.lastModified||0),Ha(),z(),await er()&&await X([]);const t=et()+de().length;t>0&&O(`⚠ Hay ${t} foto${t!==1?"s":""} en formato anterior.<br>`+tt(),1e4)})().catch(a=>{throw ta=null,console.error("Error sincronizando admin:",a),O("⚠ No se pudo sincronizar el catálogo. Revisá la conexión y recargá la página.",8e3),a}),ta)}async function Ga(){ta||at(),await ta}async function J(){await Ga(),await ar()}function et(){let a=0;return d.productos.forEach(e=>{const t=Array.isArray(e.imgs)&&e.imgs.length?e.imgs:[e.img];a+=t.filter(oa).length}),a}function de(){const a=N;return[["nosotrosImg","_nosotrosImg"],["heroLogoImg","_heroLogoImg"],["navLogoImg","_navLogoImg"]].filter(([,e])=>oa(a[e]))}function tt(){return d.esPublicador===!0?'Andá a ⚙ Herramientas → "Migrar fotos a Cloudinary".':"Contactate con el servicio técnico de LUCANSOFT."}const tr=["image/jpeg","image/png","image/webp","image/gif","image/bmp","image/avif"],rr=["video/mp4","video/webm","video/quicktime"];let ra=null;async function rt(){const a=await h.leer(ke),e=a.exists?a.data:null;return e&&e.cloudName&&e.preset&&(ra={cloudName:e.cloudName,preset:e.preset}),e}async function ce(){return ra||(await rt(),ra||ot())}async function ot(){const a=ra||{},e=(prompt('Cloudinary — "Cloud name" (figura en el panel de Cloudinary):',a.cloudName||"")||"").trim();if(!e)throw new Error("Falta configurar Cloudinary (cloud name).");const t=(prompt('Cloudinary — nombre del "Upload preset" (modo Unsigned):',a.preset||"")||"").trim();if(!t)throw new Error("Falta configurar Cloudinary (upload preset).");return await h.escribir(ke,{cloudName:e,preset:t}),ra={cloudName:e,preset:t},ra}function Ua(a){return a?a.type&&a.type.startsWith("video/")?`"${a.name}" es un video. En los productos solo se pueden subir fotos.`:tr.includes(a.type)?null:`"${a.name}" no es un formato de foto compatible (usá JPG, PNG o WEBP).`:"No se seleccionó ningún archivo."}function nt(a){return a?!a.type.startsWith("video/")||!rr.includes(a.type)?`"${a.name}" no es un video compatible (usá MP4, WEBM o MOV).`:a.size>y.VIDEO_MAX_BYTES?`"${a.name}" pesa ${Z(a.size)} y el máximo permitido es ${Z(y.VIDEO_MAX_BYTES)}.
Comprimilo (por ejemplo, con HandBrake o un compresor online) y probá de nuevo.`:null:"No se seleccionó ningún archivo."}async function Ea(a){const e=ua(a);if(e>y.IMG_MAX_BYTES)throw new Error(`La imagen pesa ${Z(e)} y el máximo es ${Z(y.IMG_MAX_BYTES)}.`);if(typeof a=="string"&&a.startsWith("data:")&&!a.startsWith("data:image/"))throw new Error("Solo se pueden subir imágenes.");const{cloudName:t,preset:r}=await ce(),o=new FormData;o.append("file",a),o.append("upload_preset",r);let n;try{n=await fetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(t)}/image/upload`,{method:"POST",body:o})}catch{throw new Error("No se pudo subir la imagen (revisá la conexión).")}const i=await n.json().catch(()=>({}));if(!n.ok||!i.secure_url)throw new Error("Cloudinary: "+(i.error&&i.error.message||"HTTP "+n.status));return i.secure_url}async function or(a,e){const t=nt(a);if(t)throw new Error(t);const{cloudName:r,preset:o}=await ce(),n=new FormData;return n.append("file",a),n.append("upload_preset",o),new Promise((i,c)=>{const l=new XMLHttpRequest;l.open("POST",`https://api.cloudinary.com/v1_1/${encodeURIComponent(r)}/video/upload`),l.upload.onprogress=p=>{p.lengthComputable&&e&&e(Math.round(p.loaded*100/p.total))},l.onload=()=>{let p={};try{p=JSON.parse(l.responseText)}catch{}l.status>=200&&l.status<300&&p.secure_url?i(p.secure_url):c(new Error("Cloudinary: "+(p.error&&p.error.message||"HTTP "+l.status)))},l.onerror=()=>c(new Error("No se pudo subir el video (revisá la conexión).")),l.send(n)})}async function it(a,e){const t=a.filter(oa).length;let r=0;const o=[];for(const n of a)oa(n)?(e&&e(r+1,t),o.push(await Ea(n)),r++):o.push(n);return o}function Ya(a,e,t,r){const o=c=>{alert(c),r&&r()},n=Ua(a);if(n){o(n);return}const i=new FileReader;i.onerror=()=>o(`No se pudo leer "${a.name}".`),i.onload=c=>{const l=new Image;l.onerror=()=>o(`"${a.name}" no se pudo abrir como imagen. Probá guardarla como JPG o PNG.`),l.onload=()=>{let p=l.width,f=l.height;if(p>e&&(f=Math.round(f*e/p),p=e),f>e&&(p=Math.round(p*e/f),f=e),p*f>y.IMG_MAX_MP*1e6){o(`"${a.name}" es demasiado grande.`);return}const g=document.createElement("canvas");g.width=p,g.height=f,t(g,l)},l.src=c.target.result},i.readAsDataURL(a)}function nr(a,e,t){Ya(a,1600,(r,o)=>{r.getContext("2d").drawImage(o,0,0,r.width,r.height);let n=.85,i=r.toDataURL("image/jpeg",n);for(;ua(i)>y.IMG_MAX_BYTES&&n>.4;)n-=.1,i=r.toDataURL("image/jpeg",n);e(i)},t)}function ue(a,e,t){Ya(a,1e3,(r,o)=>{const n=r.getContext("2d");n.clearRect(0,0,r.width,r.height),n.drawImage(o,0,0,r.width,r.height);let i=r.toDataURL("image/png");ua(i)>y.IMG_MAX_BYTES&&(i=r.toDataURL("image/webp",.9)),e(i)},t)}function ir(a,e,t){const r=a.type==="image/png"||a.type==="image/webp";Ya(a,1600,(o,n)=>{const i=o.getContext("2d");i.clearRect(0,0,o.width,o.height),i.drawImage(n,0,0,o.width,o.height);let c;if(r)c=o.toDataURL("image/png"),ua(c)>y.IMG_MAX_BYTES&&(c=o.toDataURL("image/webp",.9));else{let l=.85;for(c=o.toDataURL("image/jpeg",l);ua(c)>y.IMG_MAX_BYTES&&l>.4;)l-=.1,c=o.toDataURL("image/jpeg",l)}e(c,o.width,o.height)},t)}const sr='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>',lr='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',pe=a=>d.productos.find(e=>e.id===a);function Ba(a,e){a.classList.toggle("is-hidden",e),a.title=e?"Producto oculto — clic para mostrar":"Ocultar producto",a.setAttribute("aria-label",a.title),a.innerHTML=e?sr:lr}function da(a,e,t,r,o){const n=document.createElement("button");return n.type="button",n.className=a,n.dataset.accion=e,n.dataset.arg=t,n.innerHTML=r,n.title=o,n.setAttribute("aria-label",o),n}function dr(a,e){const t=d.productosOcultos.includes(e.id);a.appendChild(da("admin-delete-btn","eliminarProducto",e.id,"×","Eliminar producto"));const r=da("admin-edit-btn","abrirModalEditar",e.id,"✏","Editar producto");r.style.right="50px",a.appendChild(r);const o=da("admin-visibility-btn","toggleVisibilidadProducto",e.id,"","");if(Ba(o,t),a.appendChild(o),t){const n=document.createElement("div");n.className="oculto-badge",n.textContent="No visible",a.appendChild(n)}}function cr(a,e){a.appendChild(da("admin-edit-btn","editarDesdeModal",e.id,"✏","Editar producto"));const t=da("admin-visibility-btn","toggleVisibilidadProducto",e.id,"","");Ba(t,d.productosOcultos.includes(e.id)),a.appendChild(t),a.appendChild(da("admin-delete-btn","eliminarDesdeModal",e.id,"×","Eliminar producto"))}const st=R(async a=>{const e=pe(a);if(!e||!confirm(`¿Eliminar "${e.nombre}" del catálogo?`))return!1;x("Guardando…");try{return await J(),d.productos=d.productos.filter(t=>t.id!==a),d.productosOcultos=d.productosOcultos.filter(t=>t!==a),z(),await X([{tipo:"delete",id:a}],{meta:!0}),x("Producto eliminado ✓"),!0}catch(t){return console.error("Error eliminando producto:",t),O("⚠ Error al eliminar.<br>"+m(L(t)),1e4),!1}});async function ur(a){await st(a)&&Be()}function pr(a){Be(),dt(a)}let ae=Promise.resolve();function mr(a){const e=!d.productosOcultos.includes(a);d.productosOcultos=e?[...d.productosOcultos,a]:d.productosOcultos.filter(r=>r!==a),document.querySelectorAll(`.producto-card[data-prod-id="${CSS.escape(a)}"]`).forEach(r=>{r.classList.toggle("producto-oculto",e);const o=r.querySelector(".admin-visibility-btn");o&&Ba(o,e);const n=r.querySelector(".oculto-badge");if(e&&!n){const i=document.createElement("div");i.className="oculto-badge",i.textContent="No visible",r.appendChild(i)}else!e&&n&&n.remove()});const t=document.querySelector(`#modal-admin-actions .admin-visibility-btn[data-arg="${CSS.escape(a)}"]`);return t&&Ba(t,e),x("Guardando…"),ae=ae.then(async()=>{try{await J();const r=d.productosOcultos.includes(a);e&&!r&&d.productosOcultos.push(a),!e&&r&&(d.productosOcultos=d.productosOcultos.filter(o=>o!==a)),await X([],{meta:!0}),x(e?"Producto ocultado ✓":"Producto visible ✓")}catch(r){console.error("Error guardando visibilidad:",r),O("⚠ Error al guardar.<br>"+m(L(r)),1e4)}}),ae}let P=[],B=0,$a=null;function gr(){s("a-oferta-wrap").style.display=s("a-es-oferta").checked?"block":"none"}function br(){s("a-es-oferta").checked=!1,s("a-precio-oferta").value="",s("a-oferta-wrap").style.display="none"}function lt(a){document.querySelector("#admin-modal .admin-modal h2").textContent=a}function me(){$a=null,P=[],B=0,s("a-nombre").value="",s("a-precio").value="",s("a-desc").value="",ct([]),br(),Sa(),lt("Nuevo producto")}function fr(){me(),s("admin-modal").classList.add("active"),setTimeout(()=>s("a-nombre").focus(),100)}function vr(a){!a||a.target.id!=="admin-modal"||(s("admin-modal").classList.remove("active"),me())}function dt(a){const e=typeof a=="string"?pe(a):a;if(!e)return;$a=e.id,s("a-nombre").value=e.nombre||"",s("a-precio").value=(e.precio||"").replace("$",""),ct(H(e)),s("a-desc").value=e.desc||"";const t=Rt(e);s("a-es-oferta").checked=t,s("a-precio-oferta").value=t?(e.precioOferta||"").replace("$",""):"",s("a-oferta-wrap").style.display=t?"block":"none",P=Array.isArray(e.imgs)&&e.imgs.length?[...e.imgs]:e.img?[e.img]:[],B=0,Sa(),lt("Editar producto"),s("admin-modal").classList.add("active")}function yr(){const a=P.length,e=y.FOTOS_POR_PRODUCTO;if(a===0)return`Hacé clic para subir imágenes (máximo ${e})`;const t=`${a} imagen${a!==1?"es":""} cargada${a!==1?"s":""} de ${e}`;return a>=e?t+" — llegaste al máximo":t}function hr(a){let e=Array.from(a.target.files);if(a.target.value="",!e.length)return;const t=[];e=e.filter(l=>{const p=Ua(l);return p&&t.push(p),!p});const r=y.FOTOS_POR_PRODUCTO-P.length;if(r<=0){alert(`Cada producto puede tener como máximo ${y.FOTOS_POR_PRODUCTO} fotos.
Eliminá alguna para agregar otra.`);return}if(e.length>r&&(t.push(`Cada producto puede tener como máximo ${y.FOTOS_POR_PRODUCTO} fotos: se agregaron solo ${r} de las ${e.length} elegidas.`),e=e.slice(0,r)),t.length&&alert(t.join(`

`)),!e.length)return;const o=P.length===0,n=new Array(e.length).fill(null);let i=e.length;const c=()=>{--i>0||(n.filter(Boolean).forEach(l=>{P.length<y.FOTOS_POR_PRODUCTO&&P.push(l)}),o&&(B=0),Sa())};e.forEach((l,p)=>nr(l,f=>{n[p]=f,c()},c))}function Sa(){const a=s("fotos-preview-grid");a&&(s("a-foto-texto").textContent=yr(),a.innerHTML=P.map((e,t)=>`
    <div class="foto-thumb-wrap${t===B?" is-portada":""}" title="Clic para marcar como portada">
      <img src="${m(U(e,Ve))}" class="${t===B?"portada-activa":""}" alt="Foto ${t+1}" data-accion="elegirPortada" data-args="[${t}]">
      <button type="button" class="foto-thumb-remove" title="Eliminar foto" aria-label="Eliminar foto ${t+1}" data-accion="quitarFoto" data-args="[${t}]">×</button>
      ${t===B?'<span class="portada-badge">Portada</span>':""}
    </div>`).join(""))}function xr(a){B=a,Sa()}function Er(a){P.splice(a,1),B>=P.length&&(B=Math.max(0,P.length-1)),Sa()}function wr(){const a=s("a-tipo-nueva-wrap"),e=s("a-tipo-nueva");a.style.display==="block"?(a.style.display="none",e.value=""):(a.style.display="block",e.focus())}function ct(a=[]){const e=Array.isArray(a)?a:[a],t=N.categoriasFijas||[],r=[...new Set([...t,...K()])].filter(n=>n!==Ca),o=s("a-tipos-checks");o.innerHTML="",r.forEach(n=>{const i=document.createElement("label");i.className="cat-checkbox-label";const c=document.createElement("input");c.type="checkbox",c.value=n,c.checked=e.includes(n),i.appendChild(c),i.append(" "+n),o.appendChild(i)}),s("a-tipo-nueva-wrap").style.display="none",s("a-tipo-nueva").value=""}const Ae=a=>a?"$"+Number(a.replace(/\D/g,"")).toLocaleString("es-AR"):"",Cr=R(async()=>{const a=s("a-nombre").value.trim(),e=Ae(s("a-precio").value.trim()),t=s("a-desc").value.trim(),r=Array.from(document.querySelectorAll("#a-tipos-checks input[type=checkbox]:checked")).map(f=>f.value),o=s("a-tipo-nueva").value.trim();if(o&&o!==Ca&&!r.includes(o)&&r.push(o),!a){alert("Por favor, ingrese el nombre del producto.");return}if(!r.length){alert("Elegí al menos una categoría.");return}if(!P.length){alert("Subí al menos una foto del producto.");return}if(P.length>y.FOTOS_POR_PRODUCTO&&P.some(oa)){alert(`Cada producto puede tener como máximo ${y.FOTOS_POR_PRODUCTO} fotos. Eliminá ${P.length-y.FOTOS_POR_PRODUCTO} para poder guardar.`);return}const n=Ma("ofertas")&&s("a-es-oferta").checked,i=s("a-precio-oferta").value.trim();if(n){if(!e){alert("Para agregar el producto a Ofertas, ingrese primero el precio original.");return}if(!i){alert("Ingresá el precio final con descuento para la oferta.");return}}const c=n?Ae(i):"",l=r.filter(f=>f!==Ca);n&&l.push(Ca);const p=[P[B],...P.filter((f,g)=>g!==B)];await ea(document.querySelector("#admin-modal .btn-guardar"),"Guardando…",async()=>{try{await J();const f=await it(p,(w,b)=>x(`Subiendo foto ${w} de ${b}…`));let g=$a?pe($a):null;g||(g={id:$a||h.nuevoId()},d.productos.push(g)),Object.assign(g,{nombre:a,precio:e,tipo:l[0],tipos:l,desc:t,img:f[0],imgs:f,enOferta:n}),n?(g.precioOferta=c,g.precioOriginal=e):(delete g.precioOferta,delete g.precioOriginal),x("Guardando…"),await X([{tipo:"set",id:g.id,data:ha(g)}],{meta:!0}),z(),s("admin-modal").classList.remove("active"),me(),x("Producto guardado ✓"),setTimeout(()=>Nt("productos"),300)}catch(f){console.error("Error guardando producto:",f),O("⚠ No se pudo guardar el producto.<br>"+m(L(f)),12e3)}})});function $r(a,e){const t=String(a).replace(/\D/g,"");e.target.value=t?Number(t).toLocaleString("es-AR"):""}function Or(){if(s("a-precio").dataset.entrada="formatearPrecio",!Ma("ofertas")){const a=document.querySelector(".oferta-check-field");a&&(a.style.display="none")}}const Ar={eliminarProducto:st,eliminarDesdeModal:ur,editarDesdeModal:pr,toggleVisibilidadProducto:mr,abrirModalAgregar:fr,abrirModalEditar:dt,cerrarAdminModal:vr,toggleCampoOferta:gr,agregarFotos:hr,elegirPortada:xr,quitarFoto:Er,toggleNuevaCat:wr,guardarProducto:Cr,formatearPrecio:$r};function ut(a,e,t,r,o){a.draggable=!0,a.addEventListener("dragstart",n=>{e._origen=Number(a.dataset.index),a.classList.add(t);try{n.dataTransfer.effectAllowed="move"}catch{}}),a.addEventListener("dragend",()=>{a.classList.remove(t),e.querySelectorAll("."+r).forEach(n=>n.classList.remove(r))}),a.addEventListener("dragover",n=>{n.preventDefault(),e.querySelectorAll("."+r).forEach(i=>i.classList.remove(r)),a.classList.add(r)}),a.addEventListener("drop",n=>{n.preventDefault();const i=e._origen,c=Number(a.dataset.index);e._origen=null,!(i==null||i===c)&&o(i,c)})}let Oa=[],ca=null;function Lr(){const a=s("reorder-cat-select");a.innerHTML=K().map(e=>`<option value="${m(e)}">${m(e)}</option>`).join(""),ca=a.value,pt(),ge(),s("reorder-modal").classList.add("active")}function Ir(a){ca=a,pt(),ge()}function pt(){const a=ca==="__todos__"?[...d.productos]:d.productos.filter(r=>H(r).includes(ca)),e=d.ordenCategorias[ca]||[],t=r=>{const o=e.indexOf(r);return o===-1?1/0:o};Oa=a.map((r,o)=>({p:r,i:o})).sort((r,o)=>t(r.p.id)-t(o.p.id)||r.i-o.i).map(r=>r.p)}function Mr(a){a&&a.target.id==="reorder-modal"&&s("reorder-modal").classList.remove("active")}function ge(){const a=s("reorder-list");a.innerHTML="",Oa.forEach((e,t)=>{const r=document.createElement("li");r.className="reorder-item",r.dataset.index=t,r.innerHTML=`
      <span class="reorder-handle" aria-hidden="true">⠿</span>
      <span class="reorder-num">${t+1}</span>
      <img class="reorder-thumb" src="${m(U(e.img,Ve))}" alt="${m(e.nombre)}" loading="lazy">
      <div class="reorder-info">
        <div class="reorder-name">${m(e.nombre)}</div>
        <div class="reorder-tipo">${m(H(e).join(", "))}</div>
      </div>`,ut(r,a,"dragging","drag-over",(o,n)=>{const[i]=Oa.splice(o,1);Oa.splice(n,0,i),ge()}),a.appendChild(r)})}const Sr=R(async()=>{const a=ca,e=Oa.map(t=>t.id);await ea(document.querySelector("#reorder-modal .btn-guardar"),"Guardando…",async()=>{try{await J(),d.ordenCategorias={...d.ordenCategorias,[a]:e},z(),s("reorder-modal").classList.remove("active"),x("Guardando orden…"),await X([],{meta:!0}),x("Orden guardado ✓")}catch(t){console.error("Error guardando orden:",t),O("⚠ Error al guardar.<br>"+m(L(t)),1e4)}})});let Q={},ma=new Set,ga=new Set,k=[],ba=new Set;function Pr(){Q={},ma=new Set,ga=new Set(d.categoriasFueraCarrusel),k=K(),ba=new Set(d.categoriasOcultas),Pa(),s("cat-modal").classList.add("active")}function Tr(a){a&&a.target.id==="cat-modal"&&s("cat-modal").classList.remove("active")}function qr(a){const e=document.createElement("input");e.type="file",e.accept="image/jpeg,image/png,image/webp",e.onchange=()=>{const t=e.files[0];if(!t)return;const r=Ua(t);if(r){alert(r);return}const o=t.type==="image/png"||t.type==="image/webp";Ya(t,600,(n,i)=>{const c=n.getContext("2d");c.clearRect(0,0,n.width,n.height),c.drawImage(i,0,0,n.width,n.height),Q[a]=o?n.toDataURL("image/png"):n.toDataURL("image/jpeg",.88),ma.delete(a),Pa()})},e.click()}function Dr(a){delete Q[a],ma.add(a),Pa()}function Rr(a){if(Q[a])return{src:Q[a],propia:!0,nueva:!0};if(!ma.has(a)&&d.imagenesCategorias[a])return{src:U(d.imagenesCategorias[a],we),propia:!0};const e=d.productos.filter(r=>H(r).includes(a)),t=(e.find(r=>r.img&&!d.productosOcultos.includes(r.id))||e.find(r=>r.img)||{}).img;return{src:t?U(t,we):"",propia:!1}}function Pa(){const a=s("cat-toggle-list");a.innerHTML="",K().forEach(e=>{k.includes(e)||k.push(e)}),k=k.filter(e=>K().includes(e)),k.forEach((e,t)=>{const r=d.productos.filter(c=>H(c).includes(e)).length,o=Rr(e),n=document.createElement("div");n.className="cat-toggle-item",n.dataset.cat=e,n.dataset.index=t;const i=m(JSON.stringify([e]));n.innerHTML=`
      <div style="display:flex;align-items:center;gap:10px;flex:1;min-width:0">
        <span class="cat-drag-handle" title="Arrastrá para reordenar" aria-hidden="true">⠿</span>
        <button type="button" class="cat-img-btn${o.nueva?" nueva":""}" title="Cambiar la imagen de la categoría" aria-label="Cambiar la imagen de ${m(e)}" data-accion="elegirImagenCategoria" data-args="${i}">
          ${o.src?`<img src="${m(o.src)}" alt="" draggable="false">`:"<span>+</span>"}
        </button>
        <div style="min-width:0">
          <div class="cat-toggle-name">${m(e)}</div>
          <div class="cat-toggle-count">${r} ${_(r,"producto","productos")}</div>
          <label class="cat-carrusel-check" title="Si la desmarca, esta categoría no aparecerá en el carrusel de categorías (seguirá visible en la página)">
            <input type="checkbox" class="chk-carrusel" data-cambio="cambiarEnCarrusel" data-args="${i}" ${ga.has(e)?"":"checked"}> En el carrusel de categorías
          </label>
          <div class="cat-img-estado">${o.propia?(o.nueva?"Imagen nueva (se sube al guardar)":"Imagen propia")+` · <a href="#" class="cat-img-quitar" data-accion="quitarImagenCategoria" data-args="${i}">usar la del primer producto</a>`:"Imagen del primer producto · tocá para cambiarla"}</div>
        </div>
      </div>
      <div class="cat-toggle-actions">
        <button type="button" class="btn-cat-delete" title="Eliminar categoría y sus productos" aria-label="Eliminar la categoría ${m(e)}" data-accion="eliminarCategoria" data-args="${i}">×</button>
        <label class="toggle-switch" title="Visible en la página">
          <input type="checkbox" data-cat="${m(e)}" aria-label="${m(e)} visible" data-cambio="cambiarVisibleCategoria" data-args="${i}" ${ba.has(e)?"":"checked"}>
          <span class="toggle-slider"></span>
        </label>
      </div>`,ut(n,a,"cat-dragging","cat-drag-over",(c,l)=>{const[p]=k.splice(c,1);k.splice(l,0,p),Pa()}),a.appendChild(n)})}function Nr(a,e){e?ga.delete(a):ga.add(a)}function _r(a,e){e?ba.delete(a):ba.add(a)}const kr=R(async()=>{await ea(document.querySelector("#cat-modal .btn-guardar"),"Guardando…",async()=>{try{await J();const a=Object.keys(Q),e={};for(let r=0;r<a.length;r++)x(`Subiendo imagen de categoría ${r+1} de ${a.length}…`),e[a[r]]=await Ea(Q[a[r]]);const t={...d.imagenesCategorias,...e};ma.forEach(r=>{delete t[r]}),d.imagenesCategorias=t,Q={},ma=new Set,d.categoriaOrden=[...k],d.categoriasFueraCarrusel=[...ga],d.categoriasOcultas=[...ba],z(),s("cat-modal").classList.remove("active"),x("Guardando…"),await X([],{meta:!0}),x("Categorías actualizadas ✓")}catch(a){console.error("Error guardando categorías:",a),O("⚠ Error al guardar.<br>"+m(L(a)),1e4)}})}),Br=R(async a=>{const e=d.productos.filter(n=>{const i=H(n);return i.includes(a)&&i.length<=1}),t=d.productos.filter(n=>{const i=H(n);return i.includes(a)&&i.length>1}),r=[];e.length&&r.push(`se eliminarán ${e.length} ${_(e.length,"producto","productos")} que solo están en esta categoría`),t.length&&r.push(`${t.length} ${_(t.length,"producto","productos")} con otras categorías se conservan`);const o=`¿Eliminar la categoría "${a}"?`+(r.length?`

${r.join(" y ")}.
Esta acción no se puede deshacer.`:"");if(confirm(o)){x("Guardando…");try{await J();const n=new Set(d.productos.filter(l=>{const p=H(l);return p.includes(a)&&p.length<=1}).map(l=>l.id)),i=[];d.productos=d.productos.filter(l=>n.has(l.id)?(i.push({tipo:"delete",id:l.id}),!1):!0),d.productos.forEach(l=>{const p=H(l);p.includes(a)&&(l.tipos=p.filter(f=>f!==a),l.tipo=l.tipos[0],a===Ca&&(l.enOferta=!1,delete l.precioOferta,delete l.precioOriginal),i.push({tipo:"set",id:l.id,data:ha(l)}))}),d.categoriasOcultas=d.categoriasOcultas.filter(l=>l!==a),d.categoriaOrden=d.categoriaOrden.filter(l=>l!==a);const c={...d.ordenCategorias};delete c[a],d.ordenCategorias=c,d.productosOcultos=d.productosOcultos.filter(l=>!n.has(l)),ba.delete(a),ga.delete(a),k=k.filter(l=>l!==a),Pa(),z(),await X(i,{meta:!0}),x("Categoría eliminada ✓")}catch(n){console.error("Error eliminando categoría:",n),O("⚠ Error al eliminar.<br>"+m(L(n)),1e4)}}}),Vr={abrirModalReorden:Lr,cambiarCatReorden:Ir,cerrarModalReorden:Mr,guardarReorden:Sr,abrirModalCategorias:Pr,cerrarModalCategorias:Tr,elegirImagenCategoria:qr,quitarImagenCategoria:Dr,cambiarEnCarrusel:Nr,cambiarVisibleCategoria:_r,guardarCategorias:kr,eliminarCategoria:Br};let E=[],$=[];function Fr(a){jr(),E=Bt(a._videosInicio),$=Vt(a._imagenesInicio),Y()}function jr(){E.forEach(a=>{a.preview&&URL.revokeObjectURL(a.preview)})}async function zr(){if(E.length>y.VIDEOS_INICIO)throw new Error(`Solo se permiten ${y.VIDEOS_INICIO} videos en la página principal.`);if(E.filter(i=>i.auto).length>y.VIDEOS_AUTO)throw new Error("Solo 1 video puede reproducirse automáticamente (cuota del plan gratuito).");if($.length>y.IMAGENES_DECO)throw new Error(`Solo se permiten ${y.IMAGENES_DECO} imágenes decorativas.`);const a=E.filter(i=>i.file);let e=0;for(const i of E)i.file&&(e++,i.url=await or(i.file,c=>x(`Subiendo video ${e} de ${a.length}… ${c}%`)),URL.revokeObjectURL(i.preview),delete i.file,delete i.preview);const t=$.filter(i=>i.b64);let r=0;for(const i of $)i.b64&&(r++,x(`Subiendo imagen decorativa ${r} de ${t.length}…`),i.url=await Ea(i.b64),delete i.b64);const o=E.filter(i=>i.url).map(i=>{var p;const c={url:i.url,pos:i.pos,auto:!!i.auto,orden:(p=i.orden)!=null?p:0},l=ee(i.estilo,"video");return l&&(c.estilo=l),c}),n=$.filter(i=>i.url).map(i=>{var p;const c={url:i.url,pos:i.pos,orden:(p=i.orden)!=null?p:0};i.w>0&&i.h>0&&(c.w=i.w,c.h=i.h);const l=ee(i.estilo,"imagen");return l&&(c.estilo=l),c});return{videos:o,imagenes:n}}function mt(){const a=[...E,...$].map(e=>e.orden).filter(e=>typeof e=="number");return a.length?Math.max(...a)+1:0}function Hr(a){const e=a.target.files[0];if(a.target.value="",!e)return;if(E.length>=y.VIDEOS_INICIO){alert(`Ya hay ${y.VIDEOS_INICIO} videos. Eliminá uno para agregar otro.`);return}const t=nt(e);if(t){alert(t);return}e.size>y.VIDEO_AVISO_BYTES&&!confirm(`El video pesa ${Z(e.size)}. Se puede subir, pero se recomienda que sea corto y liviano (menos de ${Z(y.VIDEO_AVISO_BYTES)}).

¿Subirlo igual?`)||(E.push({file:e,preview:URL.createObjectURL(e),pos:Fe,auto:!1,orden:mt()}),Y())}function Gr(a){const e=E[a];e&&e.preview&&URL.revokeObjectURL(e.preview),E.splice(a,1),Y()}function Ur(a,e){if(!E[a])return;const t=E.filter((r,o)=>o!==a&&r.auto).length;if(e&&t>=y.VIDEOS_AUTO){alert(`Solo 1 video puede reproducirse automáticamente.

Por la cuota del plan gratuito (Cloudinary, donde se alojan los videos), no se pueden configurar 2 o más videos automáticos. Destildá "Reproducir solo" en el otro video si querés cambiarlo.`),Y();return}E[a].auto=e,Y()}function Yr(a){let e=Array.from(a.target.files);if(a.target.value="",!e.length)return;const t=[];e=e.filter(o=>{const n=Ua(o);return n&&t.push(n),!n});const r=y.IMAGENES_DECO-$.length;if(r<=0){alert(`Ya hay ${y.IMAGENES_DECO} imágenes. Eliminá una para agregar otra.`);return}e.length>r&&(t.push(`Se pueden agregar hasta ${y.IMAGENES_DECO} imágenes: se agregaron solo ${r} de las ${e.length} elegidas.`),e=e.slice(0,r)),t.length&&alert(t.join(`

`)),e.forEach(o=>{ir(o,(n,i,c)=>{$.length>=y.IMAGENES_DECO||($.push({b64:n,w:i,h:c,pos:Fe,orden:mt()}),Y())})})}function Xr(a){$.splice(a,1),Y()}function fa(a){const e=new Set(a.filter(t=>t.num).map(t=>t.num));return a.forEach(t=>{if(t.num)return;let r=1;for(;e.has(r);)r++;t.num=r,e.add(r)}),a}function Le(a){const e=Ft.find(t=>t.id===a);if(e)return e.label;if(typeof a=="string"&&a.startsWith("cat:")){const t=a.slice(4);return d.categoriasEnPagina.includes(t)?`Después de la categoría «${t}»`:`Categoría «${t}» (no visible: se muestra después de Productos)`}return""}function Ie(a,e){const t=za(a.estilo,e),o=[{original:"Forma original",cuadrado:"Cuadrado",circulo:"Círculo"}[t.forma],t.tam+"%"];return t.marco>0&&o.push("marco "+t.marco+" px"),t.alinear!=="centro"&&o.push("a la "+t.alinear),o.join(" · ")}const gt=a=>a.file?`<video src="${m(a.preview)}" muted playsinline preload="metadata"></video>`:`<img src="${m(je(a.url,ze,"jpg"))}" alt="" draggable="false">`,bt=a=>`<img src="${m(a.b64||U(a.url,jt))}" alt="" draggable="false">`;function Y(){const a=s("ep-videos-lista");if(!a)return;fa(E),fa($);const e=E.length,t=E.filter(u=>u.auto).length>=y.VIDEOS_AUTO;a.innerHTML=E.map((u,v)=>`
    <div class="ep-video-item">
      ${gt(u)}
      ${u.file?'<span class="ep-video-pendiente">NUEVO</span>':""}
      <button type="button" class="foto-thumb-remove" title="Quitar video" aria-label="Quitar video ${u.num}" data-accion="quitarVideoInicio" data-args="[${v}]">×</button>
      <small><strong>Video ${u.num}</strong>${u.file?" · "+m(Z(u.file.size)):""}</small>
      <div class="ep-video-pos" title="Para cambiarlo usá «Organizar videos e imágenes en la página»">📍 ${m(Le(u.pos))}</div>
      <div class="ep-video-pos" title="Para cambiarlo usá «Forma, tamaño y marco»">🎨 ${m(Ie(u,"video"))}</div>
      <label class="ep-video-auto${!u.auto&&t?" bloqueado":""}" title="${!u.auto&&t?"Ya hay 1 video automático (máximo permitido por la cuota del plan gratuito)":""}"><input type="checkbox" ${u.auto?"checked":""} data-cambio="cambiarAutoVideo" data-args="[${v}]"> Reproducir solo</label>
    </div>`).join("");const r=e>=y.VIDEOS_INICIO,o=s("ep-video-label");o&&o.classList.toggle("deshabilitado",r);const n=s("ep-video-texto");n&&(n.textContent=r?`Máximo alcanzado (${y.VIDEOS_INICIO} de ${y.VIDEOS_INICIO}) — quitá uno para agregar otro`:`Hacé clic para agregar un video (${e} de ${y.VIDEOS_INICIO})`);const i=s("ep-imagenes-lista"),c=$.length;i&&(i.innerHTML=$.map((u,v)=>`
      <div class="ep-video-item">
        ${bt(u)}
        ${u.b64?'<span class="ep-video-pendiente">NUEVA</span>':""}
        <button type="button" class="foto-thumb-remove" title="Quitar imagen" aria-label="Quitar imagen ${u.num}" data-accion="quitarImagenDeco" data-args="[${v}]">×</button>
        <small><strong>Imagen ${u.num}</strong>${u.b64?" · "+m(Z(ua(u.b64))):""}</small>
        <div class="ep-video-pos" title="Para cambiarlo usá «Organizar videos e imágenes en la página»">📍 ${m(Le(u.pos))}</div>
        <div class="ep-video-pos" title="Para cambiarlo usá «Forma, tamaño y marco»">🎨 ${m(Ie(u,"imagen"))}</div>
      </div>`).join(""));const l=c>=y.IMAGENES_DECO,p=s("ep-imagen-label");p&&p.classList.toggle("deshabilitado",l);const f=s("ep-imagen-texto");f&&(f.textContent=l?`Máximo alcanzado (${y.IMAGENES_DECO} de ${y.IMAGENES_DECO}) — quitá una para agregar otra`:`Hacé clic para agregar imágenes (${c} de ${y.IMAGENES_DECO})`);const g=e+c?"":"none",w=s("ep-btn-acomodar");w&&(w.style.display=g);const b=s("ep-btn-estilo");b&&(b.style.display=g)}let S=[],T=null,W=null;const ft=a=>(a.tipo==="imagen"?"Imagen ":"Video ")+a.num,vt=()=>[..._t,...d.categoriasEnPagina.map(a=>"cat:"+a)];function Jr(){if(!E.length&&!$.length){alert("Primero agregá al menos un video o una imagen.");return}fa(E),fa($);const a=vt();S=[...E.map(e=>({...e,tipo:"video"})),...$.map(e=>({...e,tipo:"imagen"}))].map(e=>a.includes(e.pos)?e:{...e,pos:"productos"}).sort((e,t)=>{var r,o;return((r=e.orden)!=null?r:0)-((o=t.orden)!=null?o:0)}),T=null,be(),s("video-layout-modal").classList.add("active")}function yt(a){if(a===!0){S.forEach((t,r)=>{t.orden=r});const e=({tipo:t,...r})=>r;E=S.filter(t=>t.tipo==="video").map(e),$=S.filter(t=>t.tipo==="imagen").map(e),Y()}S=[],T=null,s("video-layout-modal").classList.remove("active")}function Wr(a){a&&a.target.id==="video-layout-modal"&&yt(!1)}function Da(a,e,t){if(a==null||!S[a]||a===t)return;const r=S[a],o=t!=null?S[t]:null;S.splice(a,1),r.pos=e;let n;if(o)n=S.indexOf(o);else{let i=-1;S.forEach((c,l)=>{c.pos===e&&(i=l)}),n=i===-1?S.length:i+1}S.splice(n,0,r),T=null,be()}function Qr(a,e){const t=a.tipo==="imagen";return`<div class="vl-chip${t?" vl-chip-imagen":""}${T===e?" seleccionado":""}" draggable="true" data-idx="${e}" role="button" tabindex="0"
      title="Arrastralo, o tocalo y después elegí la ubicación">
    <div class="vl-chip-img">${t?bt(a):gt(a)}</div>
    <div class="vl-chip-txt">
      <strong>${m(ft(a))}</strong>
      <span>${t?"🖼 Imagen":a.auto?"▶ Se reproduce solo":"Tocar para ver"}</span>
    </div>
    <span class="vl-chip-grip" aria-hidden="true">⠿</span>
  </div>`}function Kr(a,e){const t=S.map((r,o)=>({v:r,i:o})).filter(r=>r.v.pos===a);return`<div class="vl-zona${e?" "+e:""}${t.length?" con-videos":""}${T!=null?" esperando":""}" data-pos="${m(a)}">
    ${t.map(r=>Qr(r.v,r.i)).join("")}
    <div class="vl-zona-hint">${T!=null?"⬇ Tocá acá para ubicarlo":t.length?"Soltá acá para agregar otro":"Soltá acá"}</div>
  </div>`}function ht(a,e){const t=d.categoriasEnPagina.map(r=>`
      <div class="vl-cat"><span>Categoría: ${m(r)}</span><div class="vl-prod-grid"><i></i><i></i><i></i><i></i></div></div>
      ${a("cat:"+r,"vl-zona-cat")}`).join("");return`
    <div class="vl-bloque vl-nav">Barra de menú</div>
    <div class="vl-bloque vl-hero"><span>Título principal</span><small>Portada de la página</small></div>
    ${a("hero")}
    <div class="vl-bloque vl-nos"><span>Nosotros</span><div class="vl-nos-fig"><i></i><b></b></div></div>
    ${a("nosotros")}
    <div class="vl-bloque vl-prod">
      <span>Productos</span>
      ${t||'<div class="vl-prod-grid"><i></i><i></i><i></i><i></i></div>'}
      ${e&&d.categoriasEnPagina.length?'<div class="vl-cat vl-cat-todos"><span>Todos los productos</span></div>':""}
    </div>
    ${a("productos")}
    <div class="vl-bloque vl-cont"><span>Contacto</span></div>
    ${a("final")}
    <div class="vl-bloque vl-pie">Pie de página</div>`}function be(){const a=s("vl-esquema");if(!a)return;a.innerHTML=ht(Kr,!0),a.querySelectorAll(".vl-chip").forEach(t=>{const r=Number(t.dataset.idx);t.addEventListener("click",o=>{o.stopPropagation(),T===null||T===r?(T=T===r?null:r,be()):Da(T,S[r].pos,r)}),t.addEventListener("dragstart",o=>{W=r,t.classList.add("arrastrando");try{o.dataTransfer.setData("text/plain",String(r)),o.dataTransfer.effectAllowed="move"}catch{}}),t.addEventListener("dragend",()=>{W=null,t.classList.remove("arrastrando"),a.querySelectorAll(".sobre").forEach(o=>o.classList.remove("sobre"))}),t.addEventListener("dragover",o=>{W!==null&&(o.preventDefault(),o.stopPropagation(),t.classList.add("sobre"))}),t.addEventListener("dragleave",()=>t.classList.remove("sobre")),t.addEventListener("drop",o=>{o.preventDefault(),o.stopPropagation();const n=W;W=null,Da(n,S[r].pos,r)})}),a.querySelectorAll(".vl-zona").forEach(t=>{const r=t.dataset.pos;t.addEventListener("click",()=>{T!==null&&Da(T,r,null)}),t.addEventListener("dragover",o=>{W!==null&&(o.preventDefault(),t.classList.add("sobre"))}),t.addEventListener("dragleave",o=>{t.contains(o.relatedTarget)||t.classList.remove("sobre")}),t.addEventListener("drop",o=>{o.preventDefault();const n=W;W=null,Da(n,r,null)})});const e=s("vl-ayuda-sel");e&&(e.textContent=T!==null?`${ft(S[T])} seleccionado: tocá la ubicación deseada de la página (o tocalo de nuevo para deseleccionarlo).`:"",e.style.display=T!==null?"block":"none")}let V=[],j=0,Me=null;function Zr(){if(!E.length&&!$.length){alert("Primero agregá al menos un video o una imagen.");return}fa(E),fa($);const a=vt();V=[...E.map((e,t)=>({tipo:"video",i:t,v:e})),...$.map((e,t)=>({tipo:"imagen",i:t,v:e}))].map(e=>({...e,pos:a.includes(e.v.pos)?e.v.pos:"productos",estilo:za(e.v.estilo,e.tipo)})).sort((e,t)=>{var r,o;return((r=e.v.orden)!=null?r:0)-((o=t.v.orden)!=null?o:0)}),j=0,s("video-estilo-modal").classList.add("active"),to(),Ct(),Xa(),window.addEventListener("resize",Et)}function xt(a){a===!0&&(V.forEach(e=>{const t=e.tipo==="video"?E:$;if(!t[e.i])return;const r=ee(e.estilo,e.tipo);r?t[e.i].estilo=r:delete t[e.i].estilo}),Y()),V=[],window.removeEventListener("resize",Et),s("video-estilo-modal").classList.remove("active")}function ao(a){a&&a.target.id==="video-estilo-modal"&&xt(!1)}function Et(){clearTimeout(Me),Me=setTimeout(()=>{V.length&&Ct()},150)}function wt(){const a=s("ve-esquema"),e=a?a.clientWidth-20:500;return Math.max(.15,e/zt)}function eo(a,e,t){const r=He({...a.v,estilo:a.estilo},a.tipo,t,!1);let o;a.tipo==="imagen"?o=`<img src="${m(a.v.b64||U(a.v.url,Gt))}" alt="" draggable="false" style="${r.media}">`:a.v.file?o=`<video src="${m(a.v.preview)}" muted playsinline preload="metadata" style="${r.media}"></video>`:o=`<img src="${m(je(a.v.url,ze,"jpg"))}" alt="" draggable="false" style="${r.media}">`;const n=(a.tipo==="imagen"?"Imagen ":"Video ")+a.v.num;return`<div class="ve-item${e===j?" seleccionado":""}" data-idx="${e}" title="Seleccionar ${m(n)}" role="button" tabindex="0" style="align-self:${r.alinearFlex}">
    <div class="ve-medio medio-estilo${a.tipo==="video"?" ve-medio-video":""}" style="${r.wrap}">${o}${a.tipo==="video"?'<span class="ve-play">▶</span>':""}</div>
    <span class="ve-etq">${m(n)}</span>
  </div>`}function Ct(){const a=s("ve-esquema");if(!a)return;const e=wt(),t=r=>{const o=V.map((n,i)=>({x:n,i})).filter(n=>n.x.pos===r);return o.length?`<div class="ve-zona" style="padding:${Math.max(8,48*e)}px 0"><div class="ve-contenido" style="width:${Math.round(1100*e)}px;gap:${Math.max(6,32*e)}px">${o.map(n=>eo(n.x,n.i,e)).join("")}</div></div>`:""};a.innerHTML=ht(t,!1),a.querySelectorAll(".ve-item").forEach(r=>{r.addEventListener("click",()=>{j=Number(r.dataset.idx),a.querySelectorAll(".ve-item").forEach(o=>o.classList.toggle("seleccionado",o===r)),Xa()})})}function fe(a){const e=V[a],t=document.querySelector(`#ve-esquema .ve-item[data-idx="${a}"]`);if(!e||!t)return;const r=He({...e.v,estilo:e.estilo},e.tipo,wt(),!1);t.style.alignSelf=r.alinearFlex;const o=t.querySelector(".ve-medio");o.style.cssText=r.wrap;const n=o.querySelector("img, video");n&&(n.style.cssText=r.media)}function to(){const a=s("ve-colores");a&&(a.innerHTML=kt.map(e=>`<button type="button" class="ve-color" data-color="${e}" style="background:${e}" title="${e}" aria-label="Color ${e}" data-accion="cambiarEstiloMedio" data-args='["marcoColor","${e}"]'></button>`).join("")+'<label class="ve-color ve-color-libre" title="Otro color"><input type="color" id="ve-color" aria-label="Otro color" data-entrada="cambiarEstiloMedio" data-arg="marcoColor">＋</label>')}function Xa(){const a=V[j];if(!a)return;const e=a.estilo;s("ve-sel-nombre").textContent="Seleccionado: "+(a.tipo==="imagen"?"Imagen ":"Video ")+a.v.num,document.querySelectorAll("#ve-formas button").forEach(r=>r.classList.toggle("activo",r.dataset.forma===e.forma)),document.querySelectorAll("#ve-alinear button").forEach(r=>r.classList.toggle("activo",r.dataset.alinear===e.alinear)),s("ve-tam").value=e.tam,s("ve-tam-val").textContent=e.tam+"%",s("ve-radio").value=e.radio,s("ve-radio-val").textContent=e.radio+" px",s("ve-radio-fila").style.display=e.forma==="circulo"?"none":"",s("ve-marco").value=e.marco,s("ve-marco-val").textContent=e.marco?e.marco+" px":"Sin marco",s("ve-colores").classList.toggle("deshabilitado",!e.marco),document.querySelectorAll("#ve-colores .ve-color[data-color]").forEach(r=>r.classList.toggle("activo",r.dataset.color===e.marcoColor));const t=s("ve-color");t&&(t.value=e.marcoColor),s("ve-sombra").checked=!!e.sombra}function ro(a,e){const t=V[j];t&&(a==="marcoColor"&&!t.estilo.marco&&(t.estilo.marco=4),t.estilo=za({...t.estilo,[a]:e},t.tipo),fe(j),Xa())}function oo(){const a=V[j];a&&(a.estilo=Ht(a.tipo),fe(j),Xa())}function no(){const a=V[j];a&&(V.forEach((e,t)=>{t!==j&&(e.estilo=za({...a.estilo},e.tipo),fe(t))}),x("Formato aplicado a todos los elementos ✓"))}const io={agregarVideoInicio:Hr,quitarVideoInicio:Gr,cambiarAutoVideo:Ur,agregarImagenDeco:Yr,quitarImagenDeco:Xr,abrirAcomodarVideos:Jr,cerrarAcomodarVideos:yt,cerrarAcomodarVideosFuera:Wr,abrirEstiloMedios:Zr,cerrarEstiloMedios:xt,cerrarEstiloMediosFuera:ao,cambiarEstiloMedio:ro,restablecerEstiloMedio:oo,copiarEstiloATodos:no};let Aa=null,La=!1,Va=null,Fa=null;function $t(a,e){const t=a.target.files[0];a.target.value="",t&&ue(t,r=>{e==="hero"?Va=r:Fa=r,s(`ep-${e}-logo-thumb`).src=r,s(`ep-${e}-logo-preview`).style.display="block",s(`ep-${e}-logo-texto`).textContent="Imagen cargada — hacé clic para cambiarla";const o=s(`ep-${e}-logo-actual`);o&&(o.style.display="none")})}const so=a=>$t(a,"hero"),lo=a=>$t(a,"nav");function Se(a,e,t,r){s(`ep-${a}-logo-preview`).style.display="none";const o=s(`ep-${a}-logo-actual`);e&&o?(o.style.display="block",s(`ep-${a}-logo-actual-img`).src=U(e,le),s(`ep-${a}-logo-texto`).textContent=t):o&&(o.style.display="none",s(`ep-${a}-logo-texto`).textContent=r)}const A=(a,e)=>{s(a).value=e||""},C=a=>s(a).value.trim();function co(){const a=N;Va=Fa=Aa=null,La=!1,Se("hero",a._heroLogoImg,"Hacé clic para cambiar la imagen del título","Hacé clic para subir la imagen del título"),Se("nav",a._navLogoImg||a.navLogoImgDefault,"Hacé clic para cambiar la imagen de la barra superior","Hacé clic para subir la imagen de la barra superior"),A("ep-rubro",a.rubro),A("ep-ubicacion",a.ubicacion),s("ep-hero-subtitulo").value=Ce((a.heroSubtitulo||"").replace(/<br\s*\/?>/gi,`
`));const e=s("ep-nosotros-img-preview");a._nosotrosImg?(s("ep-nosotros-img-thumb").src=U(a._nosotrosImg,le),e.style.display="block",s("ep-nosotros-img-texto").textContent="Imagen cargada — hacé clic para cambiarla"):(e.style.display="none",s("ep-nosotros-img-texto").textContent="Hacé clic para cambiar la imagen"),A("ep-nos-label",a.nosotros.label),A("ep-nos-titulo",a.nosotros.titulo);const t=a.nosotros.parrafos||["","",""];["ep-nos-p1","ep-nos-p2","ep-nos-p3"].forEach((o,n)=>{s(o).value=Ce((t[n]||"").replace(/<[^>]+>/g,""))}),A("edit-nosotros-slogan",a.nosotros.slogan);const r=a.nosotros.stats||[];A("ep-stat1-num",(r[0]||{}).num),A("ep-stat1-label",(r[0]||{}).label),A("ep-stat2-num",(r[1]||{}).num),A("ep-stat2-label",(r[1]||{}).label),A("ep-whatsapp",a.whatsapp),A("ep-wa-display",a.contacto.waDisplay),A("ep-wa-texto",a.contacto.waTexto),A("ep-wa-texto-producto",a.contacto.waTextoProducto),A("ep-instagram",a.instagram),A("ep-contacto-label",a.contacto.label),A("ep-contacto-titulo",a.contacto.titulo),A("ep-cta-titulo",a.contacto.ctaTitulo),A("ep-cta-parrafo",a.contacto.ctaParrafo),A("ep-cta-boton",a.contacto.ctaBoton),Fr(a),bo(),Ot("hero"),s("edit-pagina-modal").classList.add("active")}function uo(a){a&&a.target.id==="edit-pagina-modal"&&s("edit-pagina-modal").classList.remove("active")}function Ot(a){document.querySelectorAll(".ep-tab").forEach(e=>{const t=e.dataset.tab===a;e.classList.toggle("active",t),e.setAttribute("aria-selected",t?"true":"false")}),document.querySelectorAll(".ep-panel").forEach(e=>{e.style.display="none"}),s("ep-panel-"+a).style.display="block"}function po(){Aa=null,La=!0;const a=document.querySelector(".about-img-placeholder img");s("ep-nosotros-img-thumb").src=a&&a.dataset.srcOriginal||"img/logo.png",s("ep-nosotros-img-preview").style.display="block",s("ep-nosotros-img-texto").textContent="Se utilizará la imagen original — hacé clic para subir otra"}function mo(a){const e=a.target.files[0];a.target.value="",e&&ue(e,t=>{Aa=t,La=!1,s("ep-nosotros-img-thumb").src=t,s("ep-nosotros-img-preview").style.display="block",s("ep-nosotros-img-texto").textContent="Imagen cargada — hacé clic para cambiarla"})}const go=R(async()=>{const a=N;await ea(document.querySelector("#edit-pagina-modal .btn-guardar"),"Guardando…",async()=>{try{await J();const e=[["nosotros",Aa],["hero",Va],["nav",Fa]].filter(([,n])=>n),t={};for(let n=0;n<e.length;n++)x(`Subiendo imagen ${n+1} de ${e.length}…`),t[e[n][0]]=await Ea(e[n][1]);const r=await zr(),o=Ma("festividades")?{festividad:Ta(),festividadTexto:C("ep-fest-texto"),festividadOpciones:await xo()}:null;a.rubro=C("ep-rubro"),a.ubicacion=C("ep-ubicacion"),a.heroSubtitulo=m(C("ep-hero-subtitulo")).replace(/\n/g,"<br>"),a.nosotros.label=C("ep-nos-label"),a.nosotros.titulo=C("ep-nos-titulo"),a.nosotros.parrafos=["ep-nos-p1","ep-nos-p2","ep-nos-p3"].map(C).filter(n=>n!=="").map(m),a.nosotros.slogan=C("edit-nosotros-slogan"),a.nosotros.stats=[{num:C("ep-stat1-num"),label:C("ep-stat1-label")},{num:C("ep-stat2-num"),label:C("ep-stat2-label")}],a.whatsapp=C("ep-whatsapp").replace(/\D/g,""),a.instagram=C("ep-instagram").replace(/^@/,""),a.contacto.waDisplay=C("ep-wa-display"),a.contacto.waTexto=C("ep-wa-texto"),a.contacto.waTextoProducto=C("ep-wa-texto-producto"),a.contacto.label=C("ep-contacto-label"),a.contacto.titulo=C("ep-contacto-titulo"),a.contacto.ctaTitulo=C("ep-cta-titulo"),a.contacto.ctaParrafo=C("ep-cta-parrafo"),a.contacto.ctaBoton=C("ep-cta-boton"),t.nosotros?a._nosotrosImg=t.nosotros:La&&(a._nosotrosImg=null),t.hero&&(a._heroLogoImg=t.hero),t.nav&&(a._navLogoImg=t.nav),a._videosInicio=r.videos,a._imagenesInicio=r.imagenes,o&&(a._festividad=o.festividad,a._festividadTexto=o.festividadTexto,a._festividadOpciones=o.festividadOpciones),x("Guardando…"),await Ze(d.rutas.config,{rubro:a.rubro,ubicacion:a.ubicacion,heroSubtitulo:a.heroSubtitulo,nosotros:a.nosotros,whatsapp:a.whatsapp,instagram:a.instagram,contacto:a.contacto,nosotrosImg:a._nosotrosImg||null,heroLogoImg:a._heroLogoImg||null,navLogoImg:a._navLogoImg||null,videosInicio:a._videosInicio||[],imagenesInicio:a._imagenesInicio||[],festividad:a._festividad||"",festividadTexto:a._festividadTexto||"",festividadOpciones:a._festividadOpciones||{}}),Ge(),Ue(),Aa=Va=Fa=null,La=!1,s("edit-pagina-modal").classList.remove("active"),x("Cambios guardados ✓")}catch(e){console.error("Error guardando configEditable:",e),O("⚠ No se pudieron guardar los cambios.<br>"+m(L(e)),1e4)}})});let ia={},F={};function bo(){ia=JSON.parse(JSON.stringify(N._festividadOpciones||{})),F={};const a=s("ep-fest-texto");a&&(a.value=N._festividadTexto||""),Eo(Ut())}const Ja=a=>ia[a]||(ia[a]={});function fo(a){if(F[a])return F[a];const e=ia[a]||{};return e.img?U(e.img,le):`img/festividades/${a}.svg`}function vo(a){const e=a.target.files[0];a.target.value="";const t=Ta();!e||!t||ue(e,r=>{F[t]=r,Ja(t).ocultarImg=!1,wa(t)},()=>O("No se pudo leer la imagen. Probá con un JPG o PNG."))}function yo(){const a=Ta();a&&(delete F[a],delete Ja(a).img,wa(a))}function ho(){const a=Ta();if(!a)return;const e=Ja(a);e.ocultarImg=!s("ep-fest-ver-img").checked,e.ocultarTexto=!s("ep-fest-ver-texto").checked,wa(a)}async function xo(){const a=Object.keys(F).filter(t=>pa[t]);for(let t=0;t<a.length;t++)x(`Subiendo imagen de fecha especial ${t+1} de ${a.length}…`),Ja(a[t]).img=await Ea(F[a[t]]);F={};const e={};return Object.keys(ia).forEach(t=>{if(!pa[t])return;const r=ia[t],o={};r.img&&(o.img=r.img),r.ocultarImg&&(o.ocultarImg=!0),r.ocultarTexto&&(o.ocultarTexto=!0),Object.keys(o).length&&(e[t]=o)}),e}function Eo(a){const e=s("ep-fest-opciones");if(!e)return;const t=[["",{nombre:"Ninguna",cuando:"Página normal",icono:"✕"}],...Object.entries(pa)];e.innerHTML=t.map(([r,o])=>`
    <label class="fest-opcion${r===a?" activa":""}">
      <input type="radio" name="ep-festividad" value="${m(r)}" ${r===a?"checked":""} data-cambio="elegirFestividadEP">
      <span class="fest-opcion-icono" aria-hidden="true">${o.icono}</span>
      <span class="fest-opcion-txt"><strong>${m(o.nombre)}</strong><small>${m(o.cuando)}</small></span>
    </label>`).join(""),wa(a)}function wo(a){document.querySelectorAll(".fest-opcion").forEach(e=>e.classList.toggle("activa",e.querySelector("input").value===a)),wa(a)}function wa(a){const e=s("ep-fest-preview"),t=s("ep-fest-texto-wrap"),r=s("ep-fest-img-wrap"),o=s("ep-fest-texto");if(!e)return;if(!a||!pa[a]){e.style.display="none",t&&(t.style.display="none"),r&&(r.style.display="none");return}const n=pa[a],i=ia[a]||{},c=!!(F[a]||i.img),l=!i.ocultarImg,p=!i.ocultarTexto;r&&(r.style.display="",s("ep-fest-img-nombre").textContent=n.nombre,s("ep-fest-img-estado").textContent=F[a]?"Imagen nueva elegida: se sube al tocar «Guardar cambios».":i.img?"Estás usando una imagen propia.":"Estás usando el dibujo original.",s("ep-fest-original-btn").style.display=c?"":"none",s("ep-fest-ver-img").checked=l,s("ep-fest-ver-texto").checked=p);const f=m(o&&o.value.trim()||n.cinta);e.style.display="",e.innerHTML=`
    <div class="fest-prev-cinta" style="background:${n.fondo};color:${n.color}">${n.icono} ${f} ✦ ${n.icono} ${f}</div>
    ${l?`<img src="${m(fo(a))}" alt="">`:""}
    ${p?`<div class="fest-prev-titulo">${m(n.titulo)}</div><div class="fest-prev-frase">${m(n.frase)}</div>`:""}
    ${!l&&!p?'<div class="fest-prev-frase" style="padding-top:1rem">Solo se muestran la cinta y el efecto animado</div>':""}`,t&&(t.style.display=""),o&&(o.placeholder=n.cinta)}function Ta(){const a=document.querySelector('input[name="ep-festividad"]:checked'),e=a?a.value:"";return pa[e]?e:""}function Co(){wa(Ta())}function $o(){const a=(t,r)=>{if(Ma(r))return;const o=document.querySelector(`.ep-tab[data-tab="${t}"]`);o&&(o.style.display="none")};a("videos","videosEImagenes"),a("fiestas","festividades");const e=document.querySelector("#edit-pagina-modal .ep-tabs");e&&e.setAttribute("role","tablist"),document.querySelectorAll(".ep-tab").forEach(t=>{t.type="button",t.setAttribute("role","tab")})}const Oo={abrirModalEditarPagina:co,cerrarModalEditarPagina:uo,cambiarTabEP:Ot,cargarHeroLogo:so,cargarNavLogo:lo,usarImagenNosotrosOriginal:po,cargarImagenNosotros:mo,guardarEditarPagina:go,cargarImagenFestividadEP:vo,usarDibujoOriginalFestEP:yo,cambiarVisibilidadFestEP:ho,elegirFestividadEP:wo,refrescarPreviewFestividadEP:Co};let q=[];function Ao(){const a=d.marqueeConfig;q=JSON.parse(JSON.stringify(a.banners||[])),s("mq-activo").checked=a.activo,s("mq-velocidad").value=a.velocidad,s("mq-altura").value=a.altura,s("mq-fondo").value=a.fondo,qa(),sa(),s("marquee-modal-overlay").classList.add("active")}function Lo(a){a&&a.target.id==="marquee-modal-overlay"&&s("marquee-modal-overlay").classList.remove("active")}const Ia=()=>[...q].sort((a,e)=>(a.orden||0)-(e.orden||0));function At(a){return`<div class="marquee-content">${a}</div><div class="marquee-content" aria-hidden="true">${a}</div><div class="marquee-content" aria-hidden="true">${a}</div>`}function sa(){const a=s("mq-preview-track"),e=s("mq-preview-wrap");if(!a)return;a.style.animationDuration=(parseInt(s("mq-velocidad").value,10)||30)+"s",e&&(e.style.background=s("mq-fondo").value,e.style.height=(parseInt(s("mq-altura").value,10)||38)+"px");const t=Ia().filter(r=>r.visible!==!1);a.innerHTML=t.length?At(t.map(Ye).join("")):'<span class="marquee-item" style="color:#999">Sin banners activos</span>'}function qa(){const a=s("mq-banner-list");a.innerHTML="",q=Ia(),q.forEach((e,t)=>{const r=document.createElement("li");r.className="reorder-item",r.draggable=!0,r.dataset.index=t,r.style.opacity=e.visible===!1?"0.5":"1";const o=m(e.id);r.innerHTML=`
      <span class="reorder-handle" aria-hidden="true">⠿</span>
      <span class="reorder-num">${t+1}</span>
      <div class="reorder-info" style="flex:1">
        <div class="reorder-name">${m(e.icono||"")} ${m(e.texto||"(sin texto)")}</div>
        <div class="reorder-tipo">${e.visible===!1?"Oculto":"Visible"}</div>
      </div>
      <div style="display:flex;gap:6px">
        <button type="button" data-accion="abrirFormBanner" data-arg="${o}" title="Editar" aria-label="Editar banner" style="background:none;border:none;cursor:pointer;font-size:15px">✏️</button>
        <button type="button" data-accion="toggleVisibilidadBanner" data-arg="${o}" title="${e.visible===!1?"Mostrar":"Ocultar"}" aria-label="${e.visible===!1?"Mostrar":"Ocultar"} banner" style="background:none;border:none;cursor:pointer;font-size:15px">${e.visible===!1?"👁️":"🙈"}</button>
        <button type="button" data-accion="eliminarBanner" data-arg="${o}" title="Eliminar" aria-label="Eliminar banner" style="background:none;border:none;cursor:pointer;font-size:15px">🗑️</button>
      </div>`,r.addEventListener("dragstart",n=>{a._origen=t,r.classList.add("dragging");try{n.dataTransfer.effectAllowed="move"}catch{}}),r.addEventListener("dragend",()=>{r.classList.remove("dragging"),a.querySelectorAll(".reorder-item").forEach(n=>n.classList.remove("drag-over"))}),r.addEventListener("dragover",n=>{n.preventDefault(),a.querySelectorAll(".reorder-item").forEach(i=>i.classList.remove("drag-over")),r.classList.add("drag-over")}),r.addEventListener("drop",n=>{n.preventDefault();const i=a._origen;if(a._origen=null,i==null||i===t)return;const c=Ia(),[l]=c.splice(i,1);c.splice(t,0,l),c.forEach((p,f)=>{p.orden=f}),q=c,qa(),sa()}),a.appendChild(r)})}function Io(a){const e=q.find(t=>t.id===a);e&&(e.visible=e.visible===!1,qa(),sa())}function Mo(a){confirm("¿Eliminar este banner permanentemente? Esta acción no se puede deshacer.")&&(q=q.filter(e=>e.id!==a),q.forEach((e,t)=>{e.orden=t}),qa(),sa())}const So=["texto","icono","separador","color","tamano","link"],Lt=["bold","italic","uppercase","badge","glow"];function Po(a){const e=!a||typeof a!="string",t=e?{id:"",texto:"",icono:"",color:"#ffffff",tamano:14,separador:"•",link:"",visible:!0}:q.find(r=>r.id===a);t&&(s("banner-form-titulo").textContent=e?"Nuevo banner":"Editar banner",s("bf-id").value=t.id||"",s("bf-texto").value=t.texto||"",s("bf-icono").value=t.icono||"",s("bf-separador").value=t.separador||"",s("bf-color").value=t.color||"#ffffff",s("bf-tamano").value=t.tamano||14,s("bf-link").value=t.link||"",Lt.forEach(r=>{s("bf-"+r).checked=!!t[r]}),s("banner-form-overlay").classList.add("active"),Mt(),setTimeout(()=>s("bf-texto").focus(),100))}function It(){const a={};return So.forEach(e=>{a[e]=s("bf-"+e).value}),a.texto=a.texto.trim(),a.icono=a.icono.trim(),a.link=a.link.trim(),a.tamano=parseInt(a.tamano,10)||14,Lt.forEach(e=>{a[e]=s("bf-"+e).checked}),a}function Mt(){const a=s("bf-id").value,e={...It(),id:a||"__preview__",visible:!0,orden:0};e.texto=e.texto||"(sin texto)";const t=Ia(),o=(a?t.map(i=>i.id===a?{...e,orden:i.orden}:i):[...t,{...e,orden:t.length}]).filter(i=>i.visible!==!1).sort((i,c)=>(i.orden||0)-(c.orden||0)).map(Ye).join(""),n=s("mq-preview-track");n&&(n.innerHTML=At(o))}function To(a){a&&a.target.id==="banner-form-overlay"&&(s("banner-form-overlay").classList.remove("active"),sa())}function qo(){const a=It();if(!a.texto){O("El texto del banner es obligatorio");return}const e=s("bf-id").value;if(a.id=e||"b_"+Date.now(),e){const t=q.findIndex(r=>r.id===e);t>-1&&(a.visible=q[t].visible,a.orden=q[t].orden,q[t]=a)}else a.visible=!0,a.orden=q.reduce((t,r)=>Math.max(t,Number(r.orden)||0),-1)+1,q.push(a);s("banner-form-overlay").classList.remove("active"),qa(),sa()}const Do=R(async()=>{const a={activo:s("mq-activo").checked,velocidad:parseInt(s("mq-velocidad").value,10)||30,altura:parseInt(s("mq-altura").value,10)||38,fondo:s("mq-fondo").value,banners:Ia()};await ea(document.querySelector("#marquee-modal-overlay .btn-guardar"),"Guardando…",async()=>{x("Guardando cinta promocional…");try{await J(),await Ze(d.rutas.marquee,a),Object.assign(d.marqueeConfig,a),Yt(),s("marquee-modal-overlay").classList.remove("active"),x("Cinta promocional guardada ✓")}catch(e){console.error("Error guardando cinta promocional:",e),O("⚠ Error al guardar.<br>"+m(L(e)),1e4)}})}),Ro={abrirModalMarquee:Ao,cerrarModalMarquee:Lo,previewMarqueeConfig:sa,toggleVisibilidadBanner:Io,eliminarBanner:Mo,abrirFormBanner:Po,previewBannerFormLive:Mt,cerrarFormBanner:To,guardarBannerForm:qo,guardarMarqueeConfig:Do},Pe=400;async function va(a,{items:e=!0}={}){const[t,r,o,n,i]=await Promise.all([e?h.leerColeccion(a.prods):Promise.resolve(null),h.leer(a.meta),h.leer(a.indice),h.leer(a.config),h.leer(a.marquee)]),c=o.exists&&Number(o.data.partes)>1?Math.min(Number(o.data.partes),Ne):o.exists?1:0,l=e&&o.exists?await se(a,o):null;return{items:t,meta:r,idx:o,indice:l,partes:c,config:n,marquee:i}}function St(a){if(a.indice){const e=a.indice.productos.map(r=>r.id).sort().join("|"),t=a.items.map(r=>r.id).sort().join("|");if(e===t)return a.indice.productos}return ve(a.items)}async function Wa(a,e,t,r){const o=Date.now(),n=new Set(e.items.map(b=>b.id)),i=[];t.ids.forEach(b=>{n.has(b)||i.push(u=>u.borrar(`${a.prods}/${b}`))}),e.items.forEach(b=>i.push(u=>u.escribir(`${a.prods}/${b.id}`,b.data)));const c=[],l=e.indice?ne(e.indice):null;l?l.forEach((b,u)=>{const v={productos:b,lastModified:o};l.length>1&&(v.partes=l.length),c.push(I=>I.escribir(u===0?a.indice:a.indiceParte(u),v))}):c.push(b=>b.borrar(a.indice));for(let b=l?l.length:1;b<Math.max(t.partes,1);b++)c.push(u=>u.borrar(a.indiceParte(b)));c.push(b=>b.escribir(a.meta,{...e.meta||{},lastModified:o})),c.push(b=>e.config?b.escribir(a.config,e.config):b.borrar(a.config)),c.push(b=>e.marquee?b.escribir(a.marquee,e.marquee):b.borrar(a.marquee));const p=i.length+c.length;let f=0,g=0;for(;i.length-g+c.length>Pe;){const b=i.slice(g,g+Pe),u=h.lote();b.forEach(v=>v(u)),await u.commit(),g+=b.length,f+=b.length,r&&r(f,p)}const w=h.lote();return i.slice(g).forEach(b=>b(w)),c.forEach(b=>b(w)),await w.commit(),r&&r(p,p),o}const ve=a=>a.map(e=>ha({...e.data,id:e.id}));async function No(a,e,t){const[r,o]=await Promise.all([va(a),va(e)]);return{ts:await Wa(e,{items:r.items,meta:r.meta.exists?r.meta.data:null,indice:St(r),config:r.config.exists?r.config.data:null,marquee:r.marquee.exists?r.marquee.data:null},{ids:new Set(o.items.map(i=>i.id)),partes:o.partes},t),destinoAntes:o}}async function ya(a){const[e,t,r,o]=await Promise.all([se(a),h.leer(a.meta),h.leer(a.config),h.leer(a.marquee)]),n=e?e.productos.slice().sort((c,l)=>String(c.id).localeCompare(String(l.id))):null,i=t.exists?{...t.data}:{};return["lastModified","indice","indiceVersion","categorias"].forEach(c=>delete i[c]),Je(la({prods:n,meta:i,config:r.exists?r.data:null,marquee:o.exists?o.data:null}))}async function ye(){const a=await h.leer(G.meta);return a.exists&&a.data.lastModified||0}async function Pt(){const a=await h.leer(xa),e=a.exists?a.data:{};return e.baseHuella?await ya(G)!==e.baseHuella:await ye()>(e.baseTs||0)}async function he(a){const e=await ye(),t=await ya(G);await No(G,na,a),await h.escribir(xa,{baseTs:e,baseHuella:t,creado:Date.now()})}async function xe(a){try{if(!a||!a.email||!(window.crypto&&crypto.subtle))return!1;const e=await Je(a.email.trim().toLowerCase());return(N.admin.publicadoresHash||[]).includes(e)}catch{return!1}}function Tt(){alert(`El modo borrador (?admin2) es solo para el administrador técnico.

Ingresará al modo administrador estándar.`),location.href=location.pathname+"?admin"}let Ra=!1;async function _o(a){if(!(Ra||!a)){Ra=!0;try{if(d.esPublicador=await xe(a),!d.esPublicador){Tt();return}(await h.leer(xa)).exists||(x("Creando el borrador (copia de la página publicada)…"),await he()),d.resolverBorradorListo(),Qa().catch(()=>{})}catch(e){Ra=!1,console.error("Error preparando el borrador:",e),O("⚠ No se pudo abrir el borrador. ¿Se publicaron las reglas nuevas de Firestore?<br>"+m(L(e)),15e3)}}}function ko(a){return new Promise(e=>{const t=s("borrador-inicio-modal");s("borrador-inicio-detalle").textContent=a;const r=n=>{t.classList.remove("active"),t.removeEventListener("click",o),e(n)};function o(n){const i=n.target.closest("[data-opcion]");i&&r(i.dataset.opcion)}t.addEventListener("click",o),t.classList.add("active"),t.querySelector('[data-opcion="continuar"]').focus()})}async function Bo(a,e){if(d.esPublicador=await xe(a),!d.esPublicador)return Tt(),!1;Ra=!0;const t=await h.leer(xa);let r=!0;if(t.exists){e&&(e.textContent="Revisando el borrador…");const[o,n]=await Promise.all([ya(na),ya(G)]);if(o!==n){const i=t.data.creado?new Date(t.data.creado).toLocaleString("es-AR"):"";s("login-modal").classList.remove("active"),r=await ko(`Hay un borrador con cambios que todavía no se publicaron${i?` (empezado el ${i})`:""}.`)==="descartar"}else r=!1}return r&&(e&&(e.textContent="Copiando la página publicada…"),x("Copiando la página publicada al borrador…"),await he()),d.resolverBorradorListo(),Qa().catch(()=>{}),!0}async function Qa(){const a=s("borrador-aviso");a&&(a.style.display=await Pt()?"":"none")}const Vo=R(async()=>{if(confirm(`¿Ocultar el aviso?

Realice esta acción solo si ya revisó la página publicada (botón «Ver publicada») y confirmó que no hay cambios importantes que puedan perderse al publicar.`))try{await h.escribir(xa,{baseHuella:await ya(G),baseTs:await ye()},{merge:!0}),Qa().catch(()=>{}),x("Aviso ocultado ✓")}catch(a){O("⚠ No se pudo ocultar el aviso.<br>"+m(L(a)),8e3)}}),te=()=>Math.max(1,Number(N.admin.versionesGuardadas)||5),re=(a,e)=>`${_a(a)}_${e}`;async function qt(){const a=await h.leer(Xe);return a.exists&&Array.isArray(a.data.lista)?a.data.lista:[]}async function Fo(a){const e=String(Date.now()),t=a.items.map(p=>({id:p.id,data:p.data})),r=ne(t);if(!r)throw new Error("El catálogo publicado es demasiado grande para guardarlo como versión.");const o=await qt(),n={id:e,ts:Number(e),productos:t.length,partes:r.length+1},i=[n,...o].slice(0,te()),c=[n,...o].slice(te()),l=h.lote();l.escribir(_a(e),{ts:n.ts,partes:n.partes,items:[],meta:a.meta.exists?a.meta.data:null,config:a.config.exists?a.config.data:null,marquee:a.marquee.exists?a.marquee.data:null}),r.forEach((p,f)=>l.escribir(re(e,f+1),{items:p})),l.escribir(Xe,{lista:i}),c.forEach(p=>{l.borrar(_a(p.id));for(let f=1;f<(p.partes||1);f++)l.borrar(re(p.id,f))}),await l.commit()}async function jo(a){const e=await h.leer(_a(a.id));if(!e.exists)throw new Error("La versión ya no existe.");const t=e.data,r=await Promise.all(Array.from({length:Math.max(0,(t.partes||1)-1)},(n,i)=>h.leer(re(a.id,i+1))));if(r.some(n=>!n.exists))throw new Error("A la versión le faltan partes: no se puede restaurar.");return{items:t.items.concat(...r.map(n=>n.data.items)),meta:t.meta,config:t.config,marquee:t.marquee}}const zo=R(async()=>{!aa||d.esPublicador!==!0||await ea(s("btn-publicar-borrador"),"Publicando…",async()=>{try{const a=await Pt()?`⚠ ATENCIÓN: la página publicada se modificó DESPUÉS de que se inició este borrador (por ejemplo, alguien editó desde ?admin).

Si publicás, esos cambios se pierden y la página quedará exactamente como este borrador.

¿Publicar de todos modos?`:`¿Publicar el borrador?

Todo el contenido actual (productos, textos, videos, cinta, orden y categorías) pasa a la página que ven los visitantes.`;if(!confirm(a))return;const[e,t]=await Promise.all([va(na),va(G)]);try{x("Guardando la versión anterior…"),await Fo(t)}catch(o){if(console.error("No se pudo guardar la versión anterior:",o),!confirm("No se pudo guardar una copia de la versión publicada actual ("+L(o)+`).

¿Publicar igual, sin copia?`))return}const r=await Wa(G,{items:e.items,meta:e.meta.exists?e.meta.data:null,indice:St(e),config:e.config.exists?e.config.data:null,marquee:e.marquee.exists?e.marquee.data:null},{ids:new Set(t.items.map(o=>o.id)),partes:t.partes},(o,n)=>x(`Publicando… ${o} de ${n}`));await h.escribir(xa,{baseTs:r,baseHuella:await ya(G),publicado:r},{merge:!0}),Qa().catch(()=>{}),x("Publicado ✓ — los visitantes ya ven los cambios")}catch(a){console.error("Error publicando borrador:",a),O("⚠ No se pudo publicar.<br>"+m(L(a)),1e4)}})}),Ho=R(async()=>{if(!(!aa||d.esPublicador!==!0)&&confirm(`¿Descartar el borrador?

Se perderán los cambios no publicados y el borrador volverá a quedar igual que la página publicada.`))try{x("Descartando borrador…"),await he(),location.reload()}catch(a){O("⚠ No se pudo descartar.<br>"+m(L(a)),8e3)}});function Go(){window.open(location.pathname,"_blank","noopener")}let Na=[];async function Uo(){if(d.esPublicador!==!0)return;const a=s("versiones-lista");a.innerHTML='<p class="tools-estado">Cargando…</p>',s("versiones-modal").classList.add("active");try{Na=await qt(),a.innerHTML=Na.length?Na.map((e,t)=>`
        <div class="version-item">
          <div><strong>${m(new Date(e.ts).toLocaleString("es-AR"))}</strong>
            <small>${e.productos} ${_(e.productos,"producto","productos")}${t===0?" · la versión anterior a la última publicación":""}</small></div>
          <button type="button" class="btn-cancelar" data-accion="restaurarVersion" data-args="[${t}]">Restaurar en el borrador</button>
        </div>`).join(""):`<p class="tools-estado">Todavía no hay versiones guardadas. Se guarda una cada vez que se publica (se conservan las últimas ${te()}).</p>`}catch(e){a.innerHTML=`<p class="tools-estado">⚠ No se pudieron leer las versiones: ${m(L(e))}</p>`}}const Yo=R(async(a,e)=>{const t=Na[a];t&&confirm(`¿Restaurar la versión del ${new Date(t.ts).toLocaleString("es-AR")} en el BORRADOR?

Lo que hay ahora en el borrador se reemplaza. La página publicada no cambia hasta que toques «Publicar».`)&&await ea(e&&e.target.closest("button"),"Restaurando…",async()=>{try{const r=await jo(t),o=await va(na);await Wa(na,{items:r.items,meta:r.meta,config:r.config,marquee:r.marquee,indice:ve(r.items)},{ids:new Set(o.items.map(n=>n.id)),partes:o.partes},(n,i)=>x(`Restaurando… ${n} de ${i}`)),x("Versión restaurada en el borrador ✓ — recargando…"),setTimeout(()=>location.reload(),900)}catch(r){console.error("Error restaurando versión:",r),O("⚠ No se pudo restaurar.<br>"+m(L(r)),1e4)}})});async function Xo(a,e){const t=await va(na);return Wa(na,{...a,indice:ve(a.items)},{ids:new Set(t.items.map(r=>r.id)),partes:t.partes},e)}const Jo={ignorarAvisoBorrador:Vo,publicarBorrador:zo,descartarBorrador:Ho,verPaginaPublicada:Go,abrirVersiones:Uo,restaurarVersion:Yo},Dt="lucansoft-cms-respaldo";function D(a){const e=s("tools-log");e&&(e.innerHTML=a)}async function Ka(){const a=s("tools-cld-estado");if(a)try{const c=await rt();a.innerHTML=c&&c.cloudName&&c.preset?`Configurado ✓ — cloud name: <strong>${m(c.cloudName)}</strong> · preset: <strong>${m(c.preset)}</strong>`:'Sin configurar. Se va a pedir la primera vez que subas una foto (o tocá "Configurar Cloudinary").'}catch{a.textContent='No se pudo leer la configuración (¿se publicó la regla de "privado" en Firestore?).'}const e=et(),t=de().length,r=s("tools-b64-estado");r&&(r.textContent=e+t===0?"Todas las fotos ya están en Cloudinary ✓":`Pendientes: ${e} ${_(e,"foto","fotos")} de productos y ${t} ${_(t,"imagen","imágenes")} de la página (formato anterior base64).`);const o=s("tools-btn-migrar");o&&(o.disabled=e+t===0);const n=s("tools-importar-wrap");n&&(n.style.display=Ma("borrador")?"":"none");const i=s("tools-version");i&&(i.textContent=`CMS LUCANSOFT v${We} · cliente: ${ka} · ${aa?"editando el BORRADOR":"editando la página publicada"}`)}async function Wo(){if(d.esPublicador!==!0)return;s("tools-modal").classList.add("active"),D("");const a=s("tools-b64-estado");a&&(a.textContent="Sincronizando catálogo…");try{await Ga()}catch{}Ka()}function Qo(a){a&&a.target.id==="tools-modal"&&s("tools-modal").classList.remove("active")}async function Ko(){try{await ot(),x("Cloudinary configurado ✓")}catch(a){O("⚠ "+m(a.message),6e3)}Ka()}const Zo=R(async()=>{const a=s("tools-btn-migrar");a&&(a.disabled=!0);try{await J(),await ce();const e=d.productos.filter(r=>(Array.isArray(r.imgs)&&r.imgs.length?r.imgs:[r.img]).some(oa));for(let r=0;r<e.length;r++){const o=e[r];D(`Producto ${r+1} de ${e.length}: <strong>${m(o.nombre)}</strong>…`);const n=Array.isArray(o.imgs)&&o.imgs.length?o.imgs:[o.img],i=await it(n.filter(Boolean));o.imgs=i,o.img=i[0]||"",await h.escribir(`${d.rutas.prods}/${o.id}`,ha(o))}const t=de();if(t.length){const r={};for(let o=0;o<t.length;o++){const[n,i]=t[o];D(`Imagen de la página ${o+1} de ${t.length}…`);const c=await Ea(N[i]);N[i]=c,r[n]=c}await h.escribir(d.rutas.config,r,{merge:!0}),Ge()}D("Regenerando el catálogo público…"),await X([]),z(),Ue(),D(`Listo ✓ — ${e.length} ${_(e.length,"producto migrado","productos migrados")}${t.length?` y ${t.length} ${_(t.length,"imagen","imágenes")} de la página`:""}.`),x("Migración completa ✓")}catch(e){console.error("Error migrando fotos:",e),D("⚠ Se interrumpió la migración: "+m(L(e))+"<br>Lo migrado hasta el momento quedó guardado. Tocá el botón de nuevo para continuar.")}finally{Ka()}}),an=R(async()=>{try{D("Leyendo todos los productos…"),await Ga(),d.productos=await ie(),await X([],{meta:!0}),Ha(),z(),D(`Índice regenerado ✓ (${d.productos.length} ${_(d.productos.length,"producto","productos")}).`)}catch(a){console.error("Error regenerando índice:",a),D("⚠ No se pudo regenerar: "+m(L(a)))}Ka()});async function en(a){const[e,t,r,o]=await Promise.all([h.leerColeccion(a.prods),h.leer(a.meta),h.leer(a.config),h.leer(a.marquee)]);return{items:e.map(n=>({id:n.id,data:n.data})),meta:t.exists?t.data:null,config:r.exists?r.data:null,marquee:o.exists?o.data:null}}const tn=R(async a=>{await ea(a&&a.target.closest("button"),"Preparando…",async()=>{try{const e=await en(d.rutas),t={formato:Dt,version:1,cms:We,cliente:ka,proyecto:N.firebase.projectId,origen:d.rutas.raiz,fecha:new Date().toISOString(),...e},r=new Blob([JSON.stringify(t,null,1)],{type:"application/json"}),o=document.createElement("a"),n=new Date().toISOString().slice(0,16).replace(/[:T]/g,"-");o.href=URL.createObjectURL(r),o.download=`respaldo-${ka}-${d.rutas.raiz}-${n}.json`,document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(o.href),2e3),D(`Respaldo descargado ✓ — ${e.items.length} ${_(e.items.length,"producto","productos")}.`)}catch(e){console.error("Error exportando respaldo:",e),D("⚠ No se pudo generar el respaldo: "+m(L(e)))}})});function rn(a){if(!a||a.formato!==Dt)return"El archivo no es un respaldo de este sistema.";if(!Array.isArray(a.items)||a.items.some(e=>!e||typeof e.id!="string"||!e.id||/\//.test(e.id)||typeof e.data!="object"))return"El respaldo tiene productos con un formato inválido.";for(const e of["meta","config","marquee"])if(a[e]!==null&&a[e]!==void 0&&typeof a[e]!="object")return`El respaldo tiene "${e}" con un formato inválido.`;return null}const on=R(async a=>{const e=a.target.files[0];if(a.target.value="",!e)return;if(!aa){alert(`Por seguridad, un respaldo se restaura solo en el BORRADOR.

Entrá con ?admin2, restauralo, revisalo y después publicalo.`);return}let t;try{t=JSON.parse(await e.text())}catch{alert("El archivo no se pudo leer (no es un JSON válido).");return}const r=rn(t);if(r){alert(r);return}const o=t.cliente&&t.cliente!==ka?`

⚠ El respaldo es de otro cliente ("${t.cliente}").`:"";if(confirm(`¿Restaurar en el BORRADOR el respaldo del ${t.fecha?new Date(t.fecha).toLocaleString("es-AR"):"(sin fecha)"}?

${t.items.length} ${_(t.items.length,"producto","productos")}. Lo que hay ahora en el borrador se reemplaza; la página publicada no cambia hasta que publiques.${o}`))try{D("Restaurando en el borrador…"),await Xo({items:t.items,meta:t.meta||null,config:t.config||null,marquee:t.marquee||null},(n,i)=>D(`Restaurando en el borrador… ${n} de ${i}`)),D("Respaldo restaurado en el borrador ✓ — recargando…"),setTimeout(()=>location.reload(),900)}catch(n){console.error("Error importando respaldo:",n),D("⚠ No se pudo restaurar: "+m(L(n)))}});function nn(){const a=new Map,e=(r,o)=>{typeof r=="string"&&r&&!oa(r)&&!a.has(r)&&a.set(r,o)};d.productos.forEach(r=>(Array.isArray(r.imgs)&&r.imgs.length?r.imgs:[r.img]).forEach(o=>e(o,`Producto: ${r.nombre}`))),Object.entries(d.imagenesCategorias||{}).forEach(([r,o])=>e(o,`Categoría: ${r}`));const t=N;return e(t._heroLogoImg,"Logo del título"),e(t._navLogoImg,"Logo de la barra"),e(t._nosotrosImg,"Imagen de Nosotros"),(t._videosInicio||[]).forEach((r,o)=>e(r.url,`Video ${o+1} de la página`)),(t._imagenesInicio||[]).forEach((r,o)=>e(r.url,`Imagen decorativa ${o+1}`)),Object.entries(t._festividadOpciones||{}).forEach(([r,o])=>e(o&&o.img,`Fecha especial: ${r}`)),a}async function sn(){try{await Ga()}catch{}const a=nn(),e=[...a.entries()].filter(([o])=>$e(o)),t=[...a.entries()].filter(([o])=>!$e(o)),r=o=>{const n=o.match(/\/upload\/(?:[^/]+\/)*?(?:v\d+\/)?([^?]+)$/);return n?n[1]:o};D(`
    <p><strong>${e.length}</strong> ${_(e.length,"archivo","archivos")} de Cloudinary en uso${t.length?` y ${t.length} de otro origen`:""}
    (${aa?"en el borrador":"en la página publicada"}). En Cloudinary → Media Library se pueden buscar por su nombre;
    los que no figuren acá no los usa la página.</p>
    <textarea class="tools-lista-medios" readonly rows="8" aria-label="Lista de archivos en uso">${m([...e,...t].map(([o,n])=>`${r(o)}	${n}`).join(`
`))}</textarea>`)}const ln={abrirModalHerramientas:Wo,cerrarModalHerramientas:Qo,cambiarConfigCloudinary:Ko,migrarFotosACloudinary:Zo,reconstruirIndice:an,exportarRespaldo:tn,importarRespaldo:on,listarMediosEnUso:sn};let Te=!1;function dn(){if(Te)return;Te=!0;const a=".admin-modal-overlay, .reorder-modal-overlay, .cat-modal-overlay",e=5,t=70,r=22;let o=null,n=null;const i=u=>u&&u.closest&&u.closest(a);function c(u){for(let v=u;v&&v!==document.body;v=v.parentElement){const I=getComputedStyle(v).overflowY;if((I==="auto"||I==="scroll")&&v.scrollHeight>v.clientHeight+1)return v}return document.scrollingElement||document.documentElement}function l(u,v,I){if(!v)return null;const M=new DragEvent(u,Object.assign({bubbles:!0,cancelable:!0,composed:!0,clientX:n.x,clientY:n.y,dataTransfer:n.dt},I||{}));return v.dispatchEvent(M),M}function p(){if(!n)return;const u=document.elementFromPoint(n.x,n.y);u!==n.sobre&&(n.sobre&&l("dragleave",n.sobre,{relatedTarget:u}),u&&l("dragenter",u,{relatedTarget:n.sobre}),n.sobre=u);const v=l("dragover",u);n.permite=!!(v&&v.defaultPrevented)}function f(){n&&n.fantasma&&(n.fantasma.style.transform=`translate(${n.x-n.offX}px, ${n.y-n.offY}px)`)}function g(){if(!n)return;const u=n.cont,I=u===document.scrollingElement||u===document.documentElement?{top:0,bottom:window.innerHeight}:u.getBoundingClientRect();let M=0;if(n.y<I.top+t?M=-Math.min(r,Math.ceil((I.top+t-n.y)/3)):n.y>I.bottom-t&&(M=Math.min(r,Math.ceil((n.y-(I.bottom-t))/3))),M){const Ee=u.scrollTop;u.scrollTop+=M,u.scrollTop!==Ee&&p()}n.raf=requestAnimationFrame(g)}function w(){const u=o.el,v=u.getBoundingClientRect();let I=null;try{I=new DataTransfer}catch{}n={el:u,dt:I,sobre:null,permite:!1,x:o.x,y:o.y,offX:o.x-v.left,offY:o.y-v.top,cont:c(u.parentElement||u)},o=null,l("dragstart",u);const M=u.cloneNode(!0);M.classList.add("arrastre-fantasma"),M.removeAttribute("id"),M.style.width=v.width+"px",M.style.height=v.height+"px",document.body.appendChild(M),n.fantasma=M,f(),document.body.classList.add("arrastrando-admin"),p(),n.raf=requestAnimationFrame(g)}function b(u){if(!n)return;const v=n;cancelAnimationFrame(v.raf),u?(p(),v.permite&&v.sobre&&l("drop",v.sobre)):v.sobre&&l("dragleave",v.sobre),l("dragend",v.el),v.fantasma&&v.fantasma.remove(),document.body.classList.remove("arrastrando-admin"),n=null;const I=M=>{M.stopPropagation(),M.preventDefault()};window.addEventListener("click",I,{capture:!0,once:!0}),setTimeout(()=>window.removeEventListener("click",I,{capture:!0}),0)}document.addEventListener("mousedown",u=>{if(u.button!==0)return;const v=u.target.closest&&u.target.closest('[draggable="true"]');!v||!i(v)||u.target.closest("button, input, select, textarea, a, label")||(o={el:v,x:u.clientX,y:u.clientY},u.preventDefault())},!0),document.addEventListener("dragstart",u=>{u.isTrusted&&i(u.target)&&(u.preventDefault(),u.stopImmediatePropagation())},!0),window.addEventListener("mousemove",u=>{if(o){if(Math.abs(u.clientX-o.x)+Math.abs(u.clientY-o.y)<e)return;o.x=u.clientX,o.y=u.clientY,w()}if(n){if(!(u.buttons&1)){b(!0);return}n.x=u.clientX,n.y=u.clientY,f(),p()}},!0),window.addEventListener("mouseup",()=>{o=null,n&&b(!0)},!0),document.addEventListener("scroll",()=>{n&&p()},!0),window.addEventListener("keydown",u=>{u.key==="Escape"&&n&&b(!1)}),window.addEventListener("blur",()=>{o=null,n&&b(!1)})}let oe=!1;function cn(){s("login-modal").classList.add("active"),setTimeout(()=>{const a=s("login-email");a&&!d.adminMode&&a.focus()},150)}function un(){alert(N.admin.ayudaContrasena||"Para restablecer tu contraseña, contactate con el servicio técnico.")}function pn(){s("login-modal").classList.remove("active"),s("login-error").textContent="",s("login-email").value="",s("login-password").value=""}function mn(){const a=s("login-password"),e=a.type==="password";a.type=e?"text":"password",s("eye-icon-show").style.display=e?"none":"",s("eye-icon-hide").style.display=e?"":"none"}async function qe(){const a=s("login-email").value.trim(),e=s("login-password").value,t=s("login-btn"),r=s("login-error");if(t.disabled)return;if(!a||!e){r.textContent="Completá email y contraseña.";return}t.textContent="Ingresando…",t.disabled=!0,r.textContent="",oe=!0;const o=()=>{oe=!1,t.textContent="Ingresar",t.disabled=!1};let n;try{n=await Qt(a,e)}catch(i){r.textContent=Kt(i),o();return}if(aa){try{if(!await Bo(n.user,t))return;ja(n.user)}catch(i){console.error("Error preparando el borrador:",i),r.textContent="No se pudo preparar el borrador. Revisá la conexión e intentá de nuevo.";try{await Qe()}catch{}}finally{o()}return}o(),ja(n.user)}function gn(){Qe().finally(()=>location.reload())}let De=!1;async function bn(a){d.esPublicador===null&&(d.esPublicador=await xe(a));const e=s("btn-herramientas");e&&(e.style.display=d.esPublicador?"":"none")}function ja(a){bn(a);const e=s("login-modal");e&&e.classList.remove("active"),!De&&(De=!0,d.adminMode=!0,document.body.classList.add("admin","admin-mode"),s("admin-bar").style.display="flex",Jt(),d.carruselesConstruidos&&z(),at().catch(()=>{}))}function fn(a){if(a&&!(aa&&oe)){if(aa){_o(a).then(()=>{d.esPublicador&&ja(a)});return}ja(a)}}function Re(){const a=N,e=s("admin-badge-nombre");e&&(e.textContent=a.admin.nombrePanel);const t=s("login-modal-logo");t&&(t.innerHTML=`${m(a.marcaPrincipal)} <span>${m(a.marcaItalica)}</span>`);const r=s("admin-modal-subtitle");r&&(r.textContent="Completá los datos del Producto");const o=s("a-nombre");o&&(o.placeholder=`Ej: ${a.tipoProductoEjemplo}`)}async function En(){const a=document.createElement("div");for(a.id="admin-raiz",a.innerHTML=Zt;a.firstChild;)document.body.appendChild(a.firstChild);Xt({submitLogin:qe,cancelarLogin:pn,toggleLoginPassword:mn,mostrarAyudaContrasena:un,logoutAdmin:gn,...Ar,...Vr,...Oo,...io,...Ro,...Jo,...ln}),d.hooksAdmin.decorarCard=dr,d.hooksAdmin.accionesModal=cr,d.hooksAdmin.alAplicarConfig=Re,Re(),Or(),$o(),dn(),["login-email","login-password"].forEach(e=>{s(e).addEventListener("keydown",t=>{t.key==="Enter"&&qe()})}),cn();try{await Wt(fn)}catch(e){console.error("No se pudo iniciar Firebase Auth:",e),O("⚠ No se pudo iniciar el acceso de administrador. Revisá la conexión y recargá.",1e4)}}export{En as iniciarAdmin};
