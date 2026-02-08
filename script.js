/* -------------------------------------------------------
   MINI-JEU: "Le bon cadrage"
   - Place tes images: image1.png, image2.png, ...
   - (optionnel) ton logo: logo.png
------------------------------------------------------- */

const $ = (sel) => document.querySelector(sel);

const sceneImg = $("#sceneImg");
const frameArea = $("#frameArea");
const briefText = $("#briefText");
const hintText = $("#hintText");
const feedbackEl = $("#feedback");
const btnNext = $("#btnNext");
const btnReset = $("#btnReset");

const scoreEl = $("#score");
const streakEl = $("#streak");
const levelLabel = $("#levelLabel");
const timerEl = $("#timer");
const contextTag = $("#contextTag");

let score = 0;
let streak = 0;
let currentIndex = 0;
let locked = false;

let timer = null;
let timeLeft = 0;

// ⚙️ Réglages
const SETTINGS = {
    secondsPerRound: 30, // mets 0 pour désactiver le timer
    pointsGood: 10,
    pointsStreakBonus: 2,
    pointsTimeBonusMax: 8
};

/**
 * TYPES de cadrage:
 * wide   = plan large (contexte)
 * medium = plan moyen (action / interaction)
 * close  = gros plan (émotion)
 * detail = détail (objet / geste)
 */
const LEVELS = [
    {
        levelName: "Niveau 1",
        image: "image1.png",
        context: "📍 Présenter le lieu",
        brief: "On veut comprendre où se passe la scène.",
        hint: "Qu’est-ce qui doit être compris en premier : l’endroit ou la personne ?",
        frames: [
            { id: "A", type: "wide", label: "Plan large", x: 6, y: 6, w: 88, h: 80, correct: true, why: "Le plan large montre le décor." },
            { id: "B", type: "medium", label: "Plan moyen", x: 18, y: 10, w: 64, h: 76, correct: false, why: "Moins de contexte." },
            { id: "C", type: "close", label: "Gros plan", x: 32, y: 24, w: 36, h: 52, correct: false, why: "Trop serré pour un lieu." }
        ]
    },
    {
        levelName: "Niveau 2",
        image: "image2.png",
        context: "🎬 Montrer une action",
        brief: "Le spectateur doit comprendre ce que fait la personne.",
        hint: "Si tu devais décrire la scène en 1 phrase, tu parlerais surtout d’un geste ou d’un décor ?",
        frames: [
            { id: "A", type: "wide", label: "Plan large", x: 8, y: 6, w: 84, h: 82, correct: false, why: "Action peu lisible." },
            { id: "B", type: "medium", label: "Plan moyen", x: 18, y: 10, w: 64, h: 76, correct: true, why: "Action claire et lisible." },
            { id: "C", type: "close", label: "Gros plan", x: 36, y: 22, w: 30, h: 56, correct: false, why: "Action coupée." }
        ]
    },
    {
        levelName: "Niveau 3",
        image: "image3.png",
        context: "🙂 Faire passer une émotion",
        brief: "On veut ressentir l’émotion du personnage.",
        hint: "Où se lit le mieux ce que la personne ressent (sans que le décor prenne le dessus) ?",
        frames: [
            { id: "A", type: "medium", label: "Plan moyen", x: 20, y: 8, w: 60, h: 80, correct: false, why: "Émotion atténuée." },
            { id: "B", type: "close", label: "Gros plan", x: 34, y: 22, w: 32, h: 56, correct: true, why: "L’émotion est renforcée." },
            { id: "C", type: "wide", label: "Plan large", x: 6, y: 6, w: 88, h: 82, correct: false, why: "Trop distant." }
        ]
    },
    {
        levelName: "Niveau 4",
        image: "image4.png",
        context: "🔎 Mettre en valeur un détail",
        brief: "Un objet est l’élément clé.",
        hint: "Quel cadrage rend l’info principale la plus lisible, sans que le reste distrait ?",
        frames: [
            { id: "A", type: "detail", label: "Détail", x: 46, y: 24, w: 22, h: 30, correct: true, why: "Le détail est isolé." },
            { id: "B", type: "medium", label: "Plan moyen", x: 18, y: 10, w: 64, h: 76, correct: false, why: "Le détail se perd." },
            { id: "C", type: "wide", label: "Plan large", x: 6, y: 6, w: 88, h: 82, correct: false, why: "Le détail devient invisible." }
        ]
    },
    {
        levelName: "Niveau 5",
        image: "image5.png",
        context: "🎤 Interview",
        brief: "On veut se concentrer sur la personne qui parle.",
        hint: "En interview, qu’est-ce qui compte le plus pour capter l’attention : le regard, les mains, ou le lieu ?",
        frames: [
            { id: "A", type: "close", label: "Gros plan", x: 34, y: 20, w: 32, h: 58, correct: true, why: "Parfait pour une interview." },
            { id: "B", type: "medium", label: "Plan moyen", x: 20, y: 10, w: 60, h: 76, correct: false, why: "Moins d’impact émotionnel." },
            { id: "C", type: "wide", label: "Plan large", x: 6, y: 6, w: 88, h: 82, correct: false, why: "Trop de décor." }
        ]
    },
    {
        levelName: "Niveau 6",
        image: "image6.png",
        context: "🎬 Introduction de scène",
        brief: "Il faut poser l’ambiance.",
        hint: "Pour installer une ambiance, as-tu besoin de voir beaucoup d’éléments ou seulement l’essentiel ?",
        frames: [
            { id: "A", type: "wide", label: "Plan large", x: 6, y: 6, w: 88, h: 82, correct: true, why: "Pose le contexte." },
            { id: "B", type: "medium", label: "Plan moyen", x: 18, y: 10, w: 64, h: 76, correct: false, why: "Moins immersif." },
            { id: "C", type: "close", label: "Gros plan", x: 34, y: 22, w: 32, h: 56, correct: false, why: "Trop abrupt." }
        ]
    },
    {
        levelName: "Niveau 7",
        image: "image7.png",
        context: "💻 Travail sur ordinateur",
        brief: "On veut voir la personne et son activité.",
        hint: "Le spectateur doit comprendre : qui est là, ou ce qui est en train de se passer ?",
        frames: [
            { id: "A", type: "medium", label: "Plan moyen", x: 18, y: 10, w: 64, h: 76, correct: true, why: "On comprend l’action." },
            { id: "B", type: "close", label: "Gros plan", x: 36, y: 22, w: 30, h: 56, correct: false, why: "Action incomplète." },
            { id: "C", type: "wide", label: "Plan large", x: 6, y: 6, w: 88, h: 82, correct: false, why: "Sujet trop petit." }
        ]
    },
    {
        levelName: "Niveau 8",
        image: "image8.png",
        context: "📦 Montrer un objet",
        brief: "L’objet doit être clairement identifiable.",
        hint: "Imagine que l’image doit être comprise en 2 secondes : qu’est-ce qui doit sauter aux yeux ?",
        frames: [
            { id: "A", type: "detail", label: "Détail", x: 50, y: 33, w: 25, h: 25, correct: true, why: "L’objet est mis en valeur." },
            { id: "B", type: "medium", label: "Plan moyen", x: 18, y: 10, w: 64, h: 76, correct: false, why: "L’objet n’est pas central." },
            { id: "C", type: "wide", label: "Plan large", x: 6, y: 6, w: 88, h: 82, correct: false, why: "L’objet est trop petit." }
        ]
    },
    {
        levelName: "Niveau 9",
        image: "image9.png",
        context: "😮 Réaction",
        brief: "On veut capturer une réaction spontanée.",
        hint: "Une réaction, ça se capte où en premier : dans le corps ou dans l’expression ?",
        frames: [
            { id: "A", type: "close", label: "Gros plan", x: 34, y: 20, w: 32, h: 58, correct: true, why: "La réaction est claire." },
            { id: "B", type: "medium", label: "Plan moyen", x: 18, y: 10, w: 64, h: 76, correct: false, why: "Moins intense." },
            { id: "C", type: "wide", label: "Plan large", x: 6, y: 6, w: 88, h: 82, correct: false, why: "Trop éloigné." }
        ]
    },
    {
        levelName: "Niveau 10",
        image: "image10.png",
        context: "🎓 Conclusion vidéo",
        brief: "On termine en mettant l’humain au centre.",
        hint: "Pour une fin marquante, tu veux laisser une impression de proximité… ou de distance ?", frames: [
            { id: "A", type: "close", label: "Gros plan", x: 34, y: 20, w: 32, h: 58, correct: true, why: "Clôture émotionnelle forte." },
            { id: "B", type: "medium", label: "Plan moyen", x: 18, y: 10, w: 64, h: 76, correct: false, why: "Moins marquant." },
            { id: "C", type: "wide", label: "Plan large", x: 6, y: 6, w: 88, h: 82, correct: false, why: "Trop distant pour une fin." }
        ]
    }
];

// ----------- UI Helpers -----------

function setFeedback(html, tone = "neutral") {
    feedbackEl.innerHTML = html;
    feedbackEl.style.borderColor =
        tone === "good" ? "rgba(55,255,179,.35)" :
            tone === "bad" ? "rgba(255,77,109,.35)" :
                "rgba(255,255,255,.10)";
}

function clearFrames() {
    frameArea.querySelectorAll(".frame").forEach(el => el.remove());
}

function pct(n) { return `${n}%`; }

function createFrame(frame) {
    const el = document.createElement("button");
    el.type = "button";
    el.className = "frame";
    el.dataset.id = frame.id;
    el.dataset.type = frame.type;

    el.style.left = pct(frame.x);
    el.style.top = pct(frame.y);
    el.style.width = pct(frame.w);
    el.style.height = pct(frame.h);

    const area = frame.w * frame.h;             // aire en "%²"
    el.style.zIndex = String(100000 - area);    // petit => grand z-index

    const label = document.createElement("div");
    label.className = "frame__label";
    label.textContent = `${frame.label}`;
    el.appendChild(label);

    el.addEventListener("click", () => onPick(frame, el));
    frameArea.appendChild(el);
    return el;
}

function lockAllFrames() {
    locked = true;
    frameArea.querySelectorAll(".frame").forEach(el => el.classList.add("is-locked"));
    btnNext.disabled = false;
}

function startTimer() {
    stopTimer();
    if (!SETTINGS.secondsPerRound || SETTINGS.secondsPerRound <= 0) {
        timerEl.textContent = "∞";
        return;
    }
    timeLeft = SETTINGS.secondsPerRound;
    timerEl.textContent = `${timeLeft}s`;

    timer = setInterval(() => {
        timeLeft -= 1;
        timerEl.textContent = `${timeLeft}s`;
        if (timeLeft <= 0) {
            stopTimer();
            // Si pas encore choisi, on verrouille et révèle la bonne réponse
            if (!locked) {
                revealCorrectOnTimeout();
            }
        }
    }, 1000);
}

function stopTimer() {
    if (timer) clearInterval(timer);
    timer = null;
}

function timeBonus() {
    if (!SETTINGS.secondsPerRound || SETTINGS.secondsPerRound <= 0) return 0;
    // Bonus max si réponse rapide, 0 si fin de timer
    const ratio = Math.max(0, Math.min(1, timeLeft / SETTINGS.secondsPerRound));
    return Math.round(ratio * SETTINGS.pointsTimeBonusMax);
}

// ----------- Game flow -----------

function loadLevel(i) {
    currentIndex = i;
    locked = false;
    btnNext.disabled = true;
    clearFrames();
    stopTimer();

    const lvl = LEVELS[i];
    levelLabel.textContent = lvl.levelName;

    sceneImg.src = lvl.image;
    briefText.textContent = lvl.brief;
    hintText.textContent = lvl.hint;
    contextTag.textContent = lvl.context;

    setFeedback("Choisis un cadre 👇");

    // Inject frames
    lvl.frames.forEach(createFrame);

    startTimer();
}

function onPick(frame, el) {

    if (locked) return;

    const lvl = LEVELS[currentIndex];
    const correctFrame = lvl.frames.find(f => f.correct);

    // Visual feedback for chosen
    if (frame.correct) {
        el.classList.add("is-correct");
    } else {
        el.classList.add("is-wrong");
    }

    // Reveal correct as well
    frameArea.querySelectorAll(".frame").forEach(btn => {
        const id = btn.dataset.id;
        const f = lvl.frames.find(x => x.id === id);
        if (f && f.correct) btn.classList.add("is-correct");
    });

    stopTimer();
    lockAllFrames();

    if (frame.correct) {
        streak += 1;
        const gained = SETTINGS.pointsGood + (streak * SETTINGS.pointsStreakBonus) + timeBonus();
        score += gained;

        setFeedback(
            `<strong>✅ Bon cadrage !</strong><br>
       +${gained} points (base ${SETTINGS.pointsGood} + bonus série + bonus temps)<br>
       <span style="color:var(--muted)">${correctFrame.why}</span>`,
            "good"
        );
    } else {
        streak = 0;
        setFeedback(
            `<strong>❌ Pas idéal.</strong><br>
       <span style="color:var(--muted)">Meilleur choix : <b>${correctFrame.label}</b>. ${correctFrame.why}</span><br>
       <span style="color:var(--muted)">${frame.why}</span>`,
            "bad"
        );
    }

    updateHUD();
}

function revealCorrectOnTimeout() {
    const lvl = LEVELS[currentIndex];
    const correctFrame = lvl.frames.find(f => f.correct);

    frameArea.querySelectorAll(".frame").forEach(btn => {
        const id = btn.dataset.id;
        const f = lvl.frames.find(x => x.id === id);
        if (f && f.correct) btn.classList.add("is-correct");
    });

    streak = 0;
    lockAllFrames();
    setFeedback(
        `<strong>⏱️ Temps écoulé !</strong><br>
     <span style="color:var(--muted)">Le meilleur cadrage était : <b>${correctFrame.label}</b>. ${correctFrame.why}</span>`,
        "bad"
    );
    updateHUD();
}

function updateHUD() {
    scoreEl.textContent = String(score);
    streakEl.textContent = String(streak);
}

function nextLevel() {
    const next = currentIndex + 1;
    if (next >= LEVELS.length) {
        // Fin
        clearFrames();
        stopTimer();
        btnNext.disabled = true;
        setFeedback(
            `<strong>🏁 Terminé !</strong><br>
       Score final : <b>${score}</b><br>Bien Joué pour avoir maîtrisé le bon cadrage !<br>
       <span style="color:var(--muted)"></span>`,
            "good"
        );
        briefText.textContent = "Bien joué ! Tu as terminé tous les niveaux.";
        hintText.textContent = "En MMI, le cadrage sert toujours une intention (contexte, action, émotion, détail).";
        contextTag.textContent = "🎓 MMI Toulon";
        timerEl.textContent = "—";
        return;
    }
    loadLevel(next);
}

function resetGame() {
    score = 0;
    streak = 0;
    updateHUD();
    loadLevel(0);
}

// Events
btnNext.addEventListener("click", nextLevel);
btnReset.addEventListener("click", resetGame);

// Init
resetGame();