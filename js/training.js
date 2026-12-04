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
            <p class="tr-intro">${esc(data.plastic.intro)}</p>
            <p class="tr-draft">${esc(data.plastic.draft)}</p>
            <ul class="tr-legend">
                ${data.plastic.legend.map(l => `<li><i style="background:${l.c}"></i>${esc(l.t)}</li>`).join("")}
            </ul>
            <div class="tr-grid">
                ${data.plastic.parts.map(plasticCard).join("")}
            </div>
        </div>

        <div class="tr-panel" id="trSheet" role="tabpanel" aria-labelledby="tabSheet" hidden>
            <p class="tr-intro">${esc(data.sheet.intro)}</p>
            <div class="tr-grid">
                ${data.sheet.items.map(sheetCard).join("")}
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
            openLightbox(btn.dataset.src, btn.dataset.title);
        }
    });
}

function plasticCard(p) {
    return `
        <article class="tr-card">
            <button class="tr-img" data-action="zoom" data-src="${esc(p.image)}" data-title="${esc(p.title)}" aria-label="Enlarge ${esc(p.title)} image">
                <img src="${esc(p.image)}" alt="${esc(p.title)} draft analysis in CATIA V5" loading="lazy">
            </button>
            <div class="tr-body">
                <h3>${esc(p.title)}</h3>
                <ul>${p.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
                <div class="tr-actions">
                    <button class="tr-btn" data-action="open-3d" data-project="${p.projectId}">View 3D model</button>
                    ${p.deck ? `<a class="tr-btn ghost" href="${esc(p.deck)}" target="_blank" rel="noopener">Presentation</a>` : ""}
                </div>
            </div>
        </article>`;
}

function sheetCard(s) {
    return `
        <article class="tr-card">
            <button class="tr-img" data-action="zoom" data-src="${esc(s.image)}" data-title="${esc(s.title)} (${esc(s.no)})" aria-label="Enlarge ${esc(s.title)} drawing">
                <img src="${esc(s.image)}" alt="${esc(s.title)} engineering drawing" loading="lazy">
            </button>
            <div class="tr-body">
                <h3>${esc(s.title)} <small>${esc(s.no)}</small></h3>
                <div class="tr-chips">${s.specs.map(x => `<span>${esc(x)}</span>`).join("")}</div>
                <ul>${s.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
                <div class="tr-actions">
                    <button class="tr-btn" data-action="zoom" data-src="${esc(s.image)}" data-title="${esc(s.title)} (${esc(s.no)})">View drawing</button>
                    <a class="tr-btn ghost" href="${esc(s.pdf)}" target="_blank" rel="noopener">Open PDF</a>
                </div>
            </div>
        </article>`;
}

/* ---------- lightbox (tap image to zoom, Esc or X to close) ---------- */
function openLightbox(src, title) {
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
