/* ==========================================================
   training.js
   Domain Training section (CADMAXX): plastic + sheet metal
   Data comes from projects/training.json
========================================================== */

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export async function initTraining() {
    const root = document.getElementById("trainingRoot");
    if (!root) return;

    let data;
    try {
        const res = await fetch("projects/training.json");
        data = await res.json();
    } catch (err) {
        console.error("Unable to load training data.", err);
        return;
    }

    const P = data.plastic, S = data.sheet;

    root.innerHTML = `
        <div class="tr-stats">
            ${data.stats.map(s => `<div class="tr-stat"><strong>${esc(s.v)}</strong><span>${esc(s.l)}</span></div>`).join("")}
        </div>

        <ol class="tr-process" aria-label="Plastic design process">
            ${data.process.map(p => `<li>${esc(p)}</li>`).join("")}
        </ol>

        <div class="tr-tabs" role="tablist" aria-label="Domain training areas">
            <button class="tr-tab active" role="tab" aria-selected="true" aria-controls="trPlastic" id="tabPlastic">Plastic Product Design</button>
            <button class="tr-tab" role="tab" aria-selected="false" aria-controls="trSheet" id="tabSheet">Sheet Metal &amp; Assembly</button>
        </div>

        <div class="tr-panel" id="trPlastic" role="tabpanel" aria-labelledby="tabPlastic">
            <p class="tr-intro">${esc(P.intro)}</p>
            <p class="tr-draft">${esc(P.draft)}</p>
            <div class="tr-grid">${(P.featured || []).map(c => card(c, true)).join("")}</div>
            <h3 class="tr-sub">${esc(P.legendTitle || "Draft analysis")}</h3>
            <ul class="tr-legend">
                ${P.legend.map(l => `<li><i style="background:${l.c}"></i>${esc(l.t)}</li>`).join("")}
            </ul>
            <div class="tr-grid">${P.parts.map(c => card(c, false)).join("")}</div>
        </div>

        <div class="tr-panel" id="trSheet" role="tabpanel" aria-labelledby="tabSheet" hidden>
            <p class="tr-intro">${esc(S.intro)}</p>
            <div class="tr-grid">
                ${(S.featured || []).map(c => card(c, true)).join("")}
                ${S.items.map(c => card(c, false)).join("")}
            </div>
        </div>
    `;

    /* ---------- tabs ---------- */
    const tabs = root.querySelectorAll(".tr-tab");
    const panels = { tabPlastic: root.querySelector("#trPlastic"), tabSheet: root.querySelector("#trSheet") };
    tabs.forEach(tab => tab.addEventListener("click", () => {
        tabs.forEach(t => {
            const on = t === tab;
            t.classList.toggle("active", on);
            t.setAttribute("aria-selected", String(on));
            panels[t.id].hidden = !on;
        });
    }));

    /* ---------- actions ---------- */
    root.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-action]");
        if (!btn) return;
        const action = btn.dataset.action;
        if (action === "open-3d") {
            document.dispatchEvent(new CustomEvent("open-project", { detail: Number(btn.dataset.project) }));
        } else if (action === "zoom") {
            openLightbox(btn.dataset.src, btn.dataset.title, btn.dataset.pdf);
        }
    });
}

function card(c, featured) {
    const open3d = c.imageAction === "3d" && c.projectId;
    const imgAttrs = open3d
        ? `data-action="open-3d" data-project="${c.projectId}" aria-label="Open ${esc(c.title)} in the 3D viewer"`
        : `data-action="zoom" data-src="${esc(c.image)}" data-title="${esc(c.title)}" aria-label="Enlarge ${esc(c.title)} image"`;
    return `
        <article class="tr-card${featured ? " featured" : ""}">
            <button class="tr-img${open3d ? " is3d" : ""}" ${imgAttrs}>
                <img src="${esc(c.image)}" alt="${esc(c.title)}" loading="lazy">
                ${open3d ? `<span class="tr-3d">Open 3D model</span>` : ""}
            </button>
            <div class="tr-body">
                ${c.badge ? `<span class="tr-badge">${esc(c.badge)}</span>` : ""}
                <h3>${esc(c.title)} ${c.no ? `<small>${esc(c.no)}</small>` : ""}</h3>
                ${c.specs ? `<div class="tr-chips">${c.specs.map(x => `<span>${esc(x)}</span>`).join("")}</div>` : ""}
                <ul>${c.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
                ${c.parts ? `<div class="tr-partswrap"><p>Parts list</p><div class="tr-parts">${c.parts.map(([n, q]) => `<span>${esc(n)} <b>×${q}</b></span>`).join("")}</div></div>` : ""}
                <div class="tr-actions">
                    ${c.projectId ? `<button class="tr-btn" data-action="open-3d" data-project="${c.projectId}">View 3D model</button>` : ""}
                    ${(c.drawings || []).map(d => `<button class="tr-btn ghost" data-action="zoom" data-src="${esc(d.image)}" data-title="${esc(c.title)}: ${esc(d.label)}" data-pdf="${esc(d.pdf)}">${esc(d.label === "Drawing" ? "View drawing" : d.label)}</button>`).join("")}
                    ${c.deck ? `<a class="tr-btn ghost" href="${esc(c.deck)}" target="_blank" rel="noopener">Presentation</a>` : ""}
                </div>
            </div>
        </article>`;
}

/* ---------- lightbox (tap image to zoom, Esc or X to close) ---------- */
function openLightbox(src, title, pdf) {
    closeLightbox();
    const box = document.createElement("div");
    box.className = "tr-lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", title || "Image");
    box.innerHTML = `
        <div class="tr-lb-bar">
            <span>${esc(title || "")}</span>
            <small>Tap the image to zoom</small>
            ${pdf ? `<a class="tr-lb-pdf" href="${esc(pdf)}" target="_blank" rel="noopener">Open PDF</a>` : ""}
            <button class="tr-lb-close" aria-label="Close">✕</button>
        </div>
        <div class="tr-lb-scroll"><img src="${esc(src)}" alt="${esc(title || "")}"></div>`;
    document.body.appendChild(box);
    document.body.classList.add("tr-noscroll");

    const img = box.querySelector("img");
    img.addEventListener("click", () => box.classList.toggle("zoomed"));
    box.querySelector(".tr-lb-close").addEventListener("click", closeLightbox);
    box.addEventListener("click", (e) => { if (e.target === box || e.target.classList.contains("tr-lb-scroll")) closeLightbox(); });
    document.addEventListener("keydown", onKey);
    box.querySelector(".tr-lb-close").focus();
}

function onKey(e) { if (e.key === "Escape") closeLightbox(); }

function closeLightbox() {
    const box = document.querySelector(".tr-lightbox");
    if (box) box.remove();
    document.body.classList.remove("tr-noscroll");
    document.removeEventListener("keydown", onKey);
}
