/* ==========================================================
   projectLoader.js
========================================================== */

export class ProjectLoader {

    constructor(viewer) {

        this.viewer = viewer;

        this.projects = [];

        this.currentProject = null;

        this.projectGrid =
            document.getElementById("projectGrid");

    }

    get gridProjects() {
        return this.projects.filter(p => p.inGrid !== false);
    }

    /* ==========================================
        LOAD PROJECTS
    ========================================== */

    async loadProjects() {

        try {

            const response = await fetch("projects/projects.json");

            this.projects = await response.json();

            this.renderProjects();

        }

        catch (error) {

            console.error(
                "Unable to load projects.",
                error
            );

        }

    }

    /* ==========================================
        RENDER PROJECTS
    ========================================== */

    renderProjects() {

        this.projectGrid.innerHTML = "";

        this.gridProjects.forEach(project => {

            const card =
                this.createCard(project);

            this.projectGrid.appendChild(card);

        });

    }

    /* ==========================================
        CREATE CARD
    ========================================== */

    createCard(project) {

        const card = document.createElement("div");
   
        card.className = "project-card";
   
        card.innerHTML = `
   
            <div class="project-thumb">

                ${
                    project.thumbnail
                    ? `<img src="${project.thumbnail}"
                           alt="${project.title}"
                           loading="lazy">`
                    : `<div class="placeholder">⚙️</div>`
                }
            
            </div>
   
            <div class="project-content">
   
                <h3 class="project-title">${project.title}</h3>
   
                <p class="project-description">${project.description}</p>
   
                <div class="project-footer">
    
                    <span class="software-badge">
   
                        ${project.software}
   
                    </span>
   
                    <button class="view-project-btn">
   
                        View Project
   
                    </button>
   
                </div>
   
            </div>
   
        `;
   
        card.addEventListener("click", () => this.openProject(project));
   
        return card;
   
    }

    /* ==========================================
        OPEN PROJECT
    ========================================== */

    async openProject(project, opts = {}) {
        this.currentProject = project;
        document.querySelectorAll("#modelViewer .viewer-image").forEach(n => n.remove());

        document.getElementById(

            "projectTitle"

        ).textContent = project.title;

        document.getElementById(

            "projectDescription"

        ).textContent = project.description;

        document.getElementById(

            "software"

        ).textContent = project.software;

        document.getElementById(

            "category"

        ).textContent = project.category;

        document.getElementById(

            "material"

        ).textContent = project.material;

        document.getElementById(

            "manufacturing"

        ).textContent = project.manufacturing;

        if (project.model) {
            try {
await this.viewer.load(`models/${project.model}`, { rotation: project.rotation, color: project.color });
            }
            catch (error) {
                console.error("Unable to load model.", error);
            }
        }
        else if (project.image) {
            this.viewer.clearModel();
            const wrap = document.createElement("div");
            wrap.className = "viewer-image";
            wrap.innerHTML = `<img src="${project.image}" alt="${project.title}">`;
            document.getElementById("modelViewer").appendChild(wrap);
        }

        const pdfViewer = document.getElementById(

            "pdfViewer"

        );

        if (project.drawing) {

            pdfViewer.innerHTML = `
      
                <iframe
                    src="drawings/${project.drawing}"
                    width="100%"
                    height="700"
                    frameborder="0"
                ></iframe>
      
            `;
      
        }
      
        else {
      
            pdfViewer.innerHTML = `
      
                <div class="no-drawing">
      
                    <h2>No Engineering Drawing Available</h2>
      
                    <p>
This project currently has no drawing attached.
                    </p>
        
                </div>
      
            `;
      
        }
       
        if (opts.scroll !== false) {
            window.scrollTo({

                top:

                    document.getElementById(

                        "projectViewer"

                    ).offsetTop - 80,

                behavior: "smooth"

            });
        }

    }

    /* ==========================================
        SEARCH
    ========================================== */

    search(keyword) {

        keyword =
            keyword.toLowerCase();

        const filtered =

            this.gridProjects.filter(project =>

                project.title
                    .toLowerCase()
                    .includes(keyword)

            );

        this.projectGrid.innerHTML = "";

        filtered.forEach(project => {

            this.projectGrid.appendChild(

                this.createCard(project)

            );

        });

    }

    /* ==========================================
        FILTER
    ========================================== */

    filter(category) {

        if (category === "all") {

            this.renderProjects();

            return;

        }

        const filtered =

            this.gridProjects.filter(project =>

                project.category === category

            );

        this.projectGrid.innerHTML = "";

        filtered.forEach(project => {

            this.projectGrid.appendChild(

                this.createCard(project)

            );

        });

    }

}
