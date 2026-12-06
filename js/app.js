/* ==========================================================
   training.css : Domain Training section + image-only viewer
========================================================== */

#training{ background:linear-gradient(180deg,var(--bg),var(--surface) 55%,var(--bg)); }

.tr-stats{ display:flex; flex-wrap:wrap; justify-content:center; gap:14px; margin-bottom:34px; }
.tr-stat{ background:var(--surface-2); border:1px solid var(--border); border-radius:14px; padding:14px 26px; text-align:center; min-width:130px; }
.tr-stat strong{ display:block; font-family:"Space Grotesk",sans-serif; font-size:1.5rem; color:var(--accent); }
.tr-stat span{ color:var(--secondary); font-size:.85rem; }

.tr-process{ list-style:none; counter-reset:step; display:flex; flex-wrap:wrap; justify-content:center; gap:10px; margin:0 auto 44px; max-width:1100px; }
.tr-process li{ counter-increment:step; background:var(--surface-2); border:1px solid var(--border); border-radius:999px; padding:9px 16px 9px 12px; font-size:.88rem; color:var(--primary); display:flex; align-items:center; gap:9px; }
.tr-process li::before{ content:counter(step); background:var(--accent); color:#06121f; width:22px; height:22px; border-radius:50%; display:grid; place-items:center; font-weight:700; font-size:.75rem; flex:none; }

.tr-tabs{ display:flex; justify-content:center; gap:10px; margin-bottom:28px; flex-wrap:wrap; }
.tr-tab{ background:var(--surface-2); color:var(--secondary); border:1px solid var(--border); padding:12px 24px; border-radius:12px; font:600 .95rem "Inter",sans-serif; cursor:pointer; transition:var(--transition); }
.tr-tab:hover{ color:var(--primary); border-color:rgba(63,169,245,.5); }
.tr-tab.active{ background:var(--accent); color:#06121f; border-color:var(--accent); }

.tr-panel[hidden]{ display:none; }
.tr-intro{ color:var(--secondary); line-height:1.8; max-width:860px; margin:0 auto 14px; text-align:center; }
.tr-draft{ text-align:center; color:var(--accent); font-weight:600; margin-bottom:16px; }
.tr-legend{ list-style:none; display:flex; flex-wrap:wrap; justify-content:center; gap:10px 22px; margin-bottom:30px; color:var(--secondary); font-size:.88rem; }
.tr-legend li{ display:flex; align-items:center; gap:8px; }
.tr-legend i{ width:14px; height:14px; border-radius:4px; display:inline-block; border:1px solid rgba(255,255,255,.25); }

.tr-grid{ display:grid; grid-template-columns:repeat(auto-fit,minmax(300px,1fr)); gap:26px; }
.tr-card{ background:linear-gradient(145deg,rgba(29,36,48,.95),rgba(20,26,36,.95)); border:1px solid rgba(255,255,255,.06); border-radius:22px; overflow:hidden; box-shadow:var(--shadow); display:flex; flex-direction:column; }
.tr-img{ display:block; width:100%; padding:0; border:0; background:#111827; cursor:zoom-in; aspect-ratio:16/10; overflow:hidden; }
.tr-img img{ width:100%; height:100%; object-fit:contain; display:block; transition:transform .4s ease; }
.tr-img:hover img{ transform:scale(1.04); }
.tr-body{ padding:22px; display:flex; flex-direction:column; gap:12px; flex:1; }
.tr-body h3{ font-family:"Space Grotesk",sans-serif; font-size:1.25rem; }
.tr-body h3 small{ color:var(--accent); font:600 .8rem "Inter",sans-serif; margin-left:6px; }
.tr-body ul{ color:var(--secondary); line-height:1.6; font-size:.92rem; padding-left:18px; }
.tr-chips{ display:flex; flex-wrap:wrap; gap:8px; }
.tr-chips span{ background:var(--surface-2); border:1px solid var(--border); border-radius:999px; padding:4px 11px; font-size:.78rem; color:var(--secondary); }
.tr-actions{ display:flex; flex-wrap:wrap; gap:10px; margin-top:auto; padding-top:6px; }
.tr-btn{ background:var(--accent); color:#06121f; border:1px solid var(--accent); padding:10px 18px; border-radius:10px; font:600 .88rem "Inter",sans-serif; cursor:pointer; text-decoration:none; transition:var(--transition); }
.tr-btn:hover{ background:var(--accent-hover); }
.tr-btn.ghost{ background:transparent; color:var(--primary); border-color:var(--border); }
.tr-btn.ghost:hover{ border-color:var(--accent); color:var(--accent); }

/* lightbox */
.tr-noscroll{ overflow:hidden; }
.tr-lightbox{ position:fixed; inset:0; z-index:9999; background:rgba(5,8,14,.94); display:flex; flex-direction:column; }
.tr-lb-bar{ display:flex; align-items:center; gap:14px; padding:12px 16px; color:var(--primary); font-weight:600; }
.tr-lb-bar small{ color:var(--secondary); font-weight:400; margin-left:auto; }
.tr-lb-close{ background:var(--surface-2); color:var(--primary); border:1px solid var(--border); width:40px; height:40px; border-radius:10px; font-size:1.1rem; cursor:pointer; }
.tr-lb-scroll{ flex:1; overflow:auto; display:flex; align-items:flex-start; justify-content:center; padding:6px 16px 24px; -webkit-overflow-scrolling:touch; }
.tr-lb-scroll img{ background:#fff; max-width:100%; height:auto; cursor:zoom-in; border-radius:6px; }
.tr-lightbox.zoomed .tr-lb-scroll{ justify-content:flex-start; }
.tr-lightbox.zoomed .tr-lb-scroll img{ max-width:none; width:230%; cursor:zoom-out; }

/* image-only project in the viewer (no 3D model) */
#modelViewer{ position:relative; }
.viewer-image{ position:absolute; inset:0; background:#0B0F19; display:flex; align-items:center; justify-content:center; border-radius:0 0 22px 22px; z-index:3; }
.viewer-image img{ max-width:100%; max-height:100%; object-fit:contain; }

@media (max-width:640px){
  .tr-grid{ grid-template-columns:1fr; }
  .tr-tab{ flex:1; padding:12px 10px; font-size:.85rem; }
  .tr-process li{ font-size:.8rem; }
  .tr-lb-bar small{ display:none; }
  .tr-lightbox.zoomed .tr-lb-scroll img{ width:320%; }
}

/* ---------- v2: featured cards, parts list, drawing buttons ---------- */
.tr-sub{ font-family:"Space Grotesk",sans-serif; text-align:center; font-size:1.15rem; margin:46px 0 14px; color:var(--primary); }
.tr-grid + .tr-sub{ margin-top:46px; }
.tr-card{ transition:var(--transition); }
.tr-card:hover{ border-color:rgba(63,169,245,.35); }
.tr-img{ position:relative; }
.tr-img.is3d{ cursor:pointer; background:#f1f4f8; }
.tr-img.is3d img{ object-fit:contain; }
.tr-3d{ position:absolute; right:12px; bottom:12px; background:rgba(11,15,25,.88); color:#fff; font:600 .78rem "Inter",sans-serif; padding:7px 12px; border-radius:999px; opacity:0; transform:translateY(6px); transition:var(--transition); }
.tr-img.is3d:hover .tr-3d, .tr-img.is3d:focus-visible .tr-3d{ opacity:1; transform:none; }
@media (hover:none){ .tr-3d{ opacity:1; transform:none; } }

.tr-card.featured{ grid-column:1/-1; flex-direction:row; border-color:rgba(63,169,245,.28); }
.tr-card.featured .tr-img{ flex:1.15; aspect-ratio:auto; min-height:360px; }
.tr-card.featured .tr-img img{ object-fit:cover; object-position:center; }
.tr-card.featured .tr-body{ flex:1; padding:30px; gap:14px; }
.tr-card.featured h3{ font-size:1.7rem; }
.tr-badge{ align-self:flex-start; background:rgba(63,169,245,.14); color:var(--accent); border:1px solid rgba(63,169,245,.35); border-radius:999px; padding:4px 12px; font:600 .72rem "Inter",sans-serif; letter-spacing:.08em; text-transform:uppercase; }

.tr-partswrap p{ color:var(--secondary); font-size:.78rem; text-transform:uppercase; letter-spacing:.1em; margin-bottom:8px; }
.tr-parts{ display:flex; flex-wrap:wrap; gap:6px; }
.tr-parts span{ background:var(--surface-2); border:1px solid var(--border); border-radius:8px; padding:4px 10px; font-size:.8rem; color:var(--primary); }
.tr-parts b{ color:var(--accent); font-weight:600; margin-left:2px; }

.tr-lb-pdf{ color:var(--accent); font-weight:600; font-size:.85rem; text-decoration:none; border:1px solid var(--border); padding:8px 14px; border-radius:10px; white-space:nowrap; }
.tr-lb-pdf:hover{ border-color:var(--accent); }
.tr-legend i{ background-clip:padding-box; }

@media (max-width:900px){
  .tr-card.featured{ flex-direction:column; }
  .tr-card.featured .tr-img{ aspect-ratio:16/10; min-height:0; }
  .tr-card.featured .tr-body{ padding:22px; }
  .tr-card.featured h3{ font-size:1.35rem; }
}
