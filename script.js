function clock() {
    const now = new Date();
    const clockElement = document.getElementById('clock');

    if (clockElement) {
        clockElement.textContent = now.toLocaleTimeString('en-US', {
            timeZone: 'America/Toronto',
            hour: '2-digit',
            minute: '2-digit',

        });
    }
}
clock();
setInterval(clock, 1000);



const desktop = document.getElementById("desktop");

let selectedProject = null;
let dragging = false;

let startX = 0;
let startY = 0;
let initialX = 0;
let initialY = 0;

document.querySelectorAll(".project").forEach(project => {

    project.addEventListener("pointerdown", (event) => {
        if (event.button !== 0) return;

        event.preventDefault();

        document.querySelectorAll(".project").forEach(p =>
            p.classList.remove("selected")
        );

        project.classList.add("selected");
        selectedProject = project;

        const rect = project.getBoundingClientRect();

        startX = event.clientX;
        startY = event.clientY;

        initialX = project.offsetLeft;
        initialY = project.offsetTop;

        dragging = false;

        project.setPointerCapture(event.pointerId);
    });

    project.addEventListener("pointermove", (event) => {
        if (selectedProject !== project) return;
        if (!project.hasPointerCapture(event.pointerId)) return;

        const dx = event.clientX - startX;
        const dy = event.clientY - startY;

        if (Math.hypot(dx, dy) > 5) {
            dragging = true;
        }

        if (!dragging) return;

        const maxX = desktop.clientWidth - project.offsetWidth;
        const maxY = desktop.clientHeight - project.offsetHeight;

        const newX = Math.max(0, Math.min(maxX, initialX + dx));
        const newY = Math.max(0, Math.min(maxY, initialY + dy));

        project.style.left = newX + "px";
        project.style.top = newY + "px";
    });

    project.addEventListener("pointerup", () => {
        dragging = false;
    });

    project.addEventListener("pointercancel", () => {
        dragging = false;
    });

});
document.addEventListener("pointerdown", (event) => {
    if (event.target.closest(".project")) return;

    document.querySelectorAll(".project").forEach(p =>
        p.classList.remove("selected")
    );

    selectedProject = null;
});







let selectedFolderContent = null;

document.querySelectorAll(".folderContent").forEach(folderContent => {
    folderContent.addEventListener("pointerdown", (event) => {
        if (event.button !== 0) return;

        document.querySelectorAll(".folderContent").forEach(p =>
            p.classList.remove("selected")
        );

        folderContent.classList.add("selected");
        selectedFolderContent = folderContent;
    });
});

document.addEventListener("pointerdown", (event) => {
    if (event.target.closest(".folderContent")) return;

    document.querySelectorAll(".folderContent").forEach(p =>
        p.classList.remove("selected")
    );

    selectedFolderContent = null;
});





function showHideElement(name) {
    const box = document.getElementById(name);

    if (box.style.display === "grid") {
        box.style.display = "none"
    }
    else {
        box.style.display = "grid";

        box.style.zIndex += 1
    }
}


document.querySelectorAll(".page").forEach(page => {
    page.addEventListener("pointerdown", (event) => {
        document.querySelectorAll(".page").forEach(p => {
            p.style.zIndex = 0;
        });

        page.style.zIndex += 1;

    });
});


document.querySelectorAll(".project").forEach(page => {
    page.addEventListener("pointerdown", (event) => {
        document.querySelectorAll(".page").forEach(p => {
            p.style.zIndex = 0;
        });

        page.style.zIndex += 1;

    });
});


