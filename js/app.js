/* ==========================================================
   app.js
========================================================== */

import { PortfolioViewer } from "./viewer.js";
import { ProjectLoader } from "./projectLoader.js";
import { PDFViewer } from "./pdfviewer.js";
import { UI } from "./ui.js";
import { initTraining } from "./training.js";

document.addEventListener("DOMContentLoaded", async () => {

    try {

        /* ==========================================
            VIEWERS
        ========================================== */

        const modelViewer = new PortfolioViewer("modelViewer");

        const pdfViewer = new PDFViewer("pdfViewer");

        pdfViewer.init();

        /* ==========================================
            PROJECT LOADER
        ========================================== */

        const projectLoader = new ProjectLoader(modelViewer);

        await projectLoader.loadProjects();

        /* ==========================================
            UI
        ========================================== */

        const ui = new UI(projectLoader);

        ui.init();

        document.addEventListener("open-project", (e) => {
            const project = projectLoader.projects.find(p => p.id === e.detail);
            if (project) projectLoader.openProject(project);
        });
        try { await initTraining(); } catch (err) { console.error("Training section failed.", err); }

        const first = projectLoader.projects.find(p => p.id === 101) || projectLoader.projects[0];
        if (first) projectLoader.openProject(first, { scroll: false });

        console.log(

            "Mechanical Design Portfolio Loaded Successfully."

        );

    }

    catch (error) {

        console.error(

            "Application failed to start.",

            error

        );

    }

});
