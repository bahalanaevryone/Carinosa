const figures = [
    {
        title: "Figure 1: Saludo",
        description: "The dancers face each other and begin with a respectful bow. This sets a graceful and polite tone before the main dance figures begin.",
        purpose: "Shows respect to the audience and dance partner.",
        video: "videos/clips/figure-1.mp4"
    },
    {
        title: "Figure 2: Three Steps and Point",
        description: "The dancers move with light three-step patterns and a pointed foot action, keeping the body upright and the movement controlled.",
        purpose: "Builds rhythm and introduces the gentle character of Cari\u00f1osa.",
        video: "videos/clips/figure-2.mp4"
    },
    {
        title: "Figure 3: Back-to-Back Turn",
        description: "Partners move around each other and return to position while maintaining awareness of spacing and timing.",
        purpose: "Creates partner interaction and smooth transitions.",
        video: "videos/clips/figure-3.mp4"
    },
    {
        title: "Figure 4: Hide and Seek with Fan",
        description: "The female dancer uses the fan to partly hide the face while moving playfully with the partner.",
        purpose: "Shows shyness, modesty, and romantic courtship.",
        video: "videos/clips/figure-4.mp4"
    },
    {
        title: "Figure 5: Kneeling and Fanning",
        description: "The dancer performs a graceful kneeling movement while the fan is used to frame the gesture.",
        purpose: "Highlights elegance, control, and expressive presentation.",
        video: "videos/clips/figure-5.mp4"
    },
    {
        title: "Figure 6: Handkerchief Play",
        description: "The handkerchief is used to mirror the fan movement and add polite courtship expression between partners.",
        purpose: "Connects the male and female gestures in the dance.",
        video: "videos/clips/figure-6.mp4"
    },
    {
        title: "Figure 7: Waltz and Change Position",
        description: "Partners use waltz steps to travel and change places while keeping the movement soft and coordinated.",
        purpose: "Practices timing, spacing, and smooth partner movement.",
        video: "videos/clips/figure-7.mp4"
    },
    {
        title: "Figure 8: Final Saludo",
        description: "The dancers return to their final positions and close the dance with a respectful bow.",
        purpose: "Completes the performance with respect and formality.",
        video: "videos/clips/figure-8.mp4"
    },
    {
        title: "Full Performance",
        description: "A complete Cari\u00f1osa performance showing all figures connected from beginning to end.",
        purpose: "Helps learners review the whole dance after practicing each figure.",
        video: "videos/clips/performance.mp4"
    }
];

const pages = document.querySelectorAll(".page");
const startButton = document.getElementById("startButton");
const backButton = document.getElementById("backButton");
const menuButton = document.getElementById("menuButton");
const figureTotal = document.getElementById("figureTotal");
const stepList = document.getElementById("stepList");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const videoStage = document.getElementById("videoStage");
const figureCounter = document.getElementById("figureCounter");
const figureTitle = document.getElementById("figureTitle");
const figureDescription = document.getElementById("figureDescription");
const figurePurpose = document.getElementById("figurePurpose");
const previousFigure = document.getElementById("previousFigure");
const nextFigure = document.getElementById("nextFigure");
const completeFigure = document.getElementById("completeFigure");

let currentFigure = 0;
let completed = new Set();

figureTotal.textContent = figures.length;

function showPage(pageName) {
    pages.forEach((page) => {
        page.classList.toggle("is-active", page.dataset.page === pageName);
    });

    if (pageName === "figures") {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
}

function getUnlockedIndex() {
    return Math.min(completed.size, figures.length - 1);
}

function updateProgress() {
    const percent = Math.round((completed.size / figures.length) * 100);
    progressText.textContent = `${percent}%`;
    progressFill.style.width = `${percent}%`;
}

function renderVideoPlaceholder(figure) {
    const placeholder = document.createElement("div");
    placeholder.className = "video-placeholder";
    placeholder.innerHTML = `
        <img src="icon/image (1).png" alt="">
        <h3>Insert Video Here</h3>
        <p>Add or trim the video file for "${figure.title}". Expected path: <code>${figure.video || "videos/figure-1.mp4"}</code></p>
    `;
    videoStage.appendChild(placeholder);
}

function renderVideo(figure) {
    videoStage.innerHTML = "";

    if (figure.video) {
        const video = document.createElement("video");
        video.classList.add("responsive-video");
        video.style.width = "100%";
        video.controls = true;
        video.playsInline = true;
        video.src = figure.video;
        // video.addEventListener("ended", () => completeCurrentFigure()); // Removed automatic progression
        video.addEventListener("error", () => {
            videoStage.innerHTML = "";
            renderVideoPlaceholder(figure);
        });
        videoStage.appendChild(video);
        return;
    }

    renderVideoPlaceholder(figure);
}

function renderSteps() {
    stepList.innerHTML = "";

    figures.forEach((figure, index) => {
        const item = document.createElement("li");
        const button = document.createElement("button");
        const isDone = completed.has(index);
        const isUnlocked = index <= getUnlockedIndex();

        button.type = "button";
        button.disabled = !isUnlocked;
        button.classList.toggle("is-active", index === currentFigure);
        button.innerHTML = `
            <span class="step-number">${index + 1}</span>
            <span>${figure.title}</span>
            <span class="step-status ${isDone ? "is-done" : ""}">${isDone ? "OK" : ""}</span>
        `;
        button.addEventListener("click", () => {
            currentFigure = index;
            renderCurrentFigure();
        });

        item.appendChild(button);
        stepList.appendChild(item);
    });
}

function renderCurrentFigure() {
    const figure = figures[currentFigure];
    const isComplete = completed.has(currentFigure);

    figureCounter.textContent = `Figure ${currentFigure + 1} of ${figures.length}`;
    figureTitle.textContent = figure.title;
    figureDescription.textContent = figure.description;
    figurePurpose.textContent = figure.purpose;
    completeFigure.textContent = isComplete ? "Completed" : "Mark Complete";
    completeFigure.disabled = isComplete;
    previousFigure.disabled = currentFigure === 0;
    nextFigure.disabled = currentFigure >= getUnlockedIndex();

    renderVideo(figure);
    renderSteps();
    updateProgress();
}

function completeCurrentFigure() {
    completed.add(currentFigure);

    if (currentFigure < figures.length - 1) {
        currentFigure += 1;
    }

    renderCurrentFigure();
}

startButton.addEventListener("click", () => showPage("figures"));
backButton.addEventListener("click", () => showPage("home"));
menuButton.addEventListener("click", () => {
    if (document.querySelector(".page-figures").classList.contains("is-active")) {
        showPage("home");
        return;
    }

    document.getElementById("about").scrollIntoView({ behavior: "smooth" });
});

previousFigure.addEventListener("click", () => {
    currentFigure = Math.max(0, currentFigure - 1);
    renderCurrentFigure();
});

nextFigure.addEventListener("click", () => {
    currentFigure = Math.min(getUnlockedIndex(), currentFigure + 1);
    renderCurrentFigure();
});

completeFigure.addEventListener("click", completeCurrentFigure);

document.querySelectorAll(".costume-card img").forEach((image) => {
    image.addEventListener("error", () => {
        image.src = "icon/image (1).png";
        image.classList.add("image-missing");
    });
});

renderCurrentFigure();
