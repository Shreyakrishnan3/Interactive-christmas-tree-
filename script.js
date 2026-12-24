
const tree = document.getElementById("tree");
const treeArea = document.getElementById("treeArea");
const decorations = document.getElementById("decorations");

let selectedDecoration = "🔴";
let decorationList = [];
let history = [];
let lightsOn = true;

// Select decoration
function selectDecoration(item) {
    selectedDecoration = item;
    alert("Selected decoration: " + item +
          "\nClick on the tree to place it!");
}

// Add decoration by clicking the tree
treeArea.addEventListener("click", function(event) {

    if (event.target.closest("button")) return;

    const rect = tree.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    if (x < 0 || x > rect.width ||
        y < 20 || y > rect.height - 50) {
        return;
    }

    history.push([...decorationList]);

    const color =
        document.getElementById("decorationColor").value;

    const item = {
        emoji: selectedDecoration,
        x: x,
        y: y,
        color: color
    };

    decorationList.push(item);

    displayDecorations();
});

// Display decorations
function displayDecorations() {

    decorations.innerHTML = "";

    decorationList.forEach(item => {

        const element = document.createElement("span");

        element.className = "decoration";
        element.textContent = item.emoji;

        element.style.left = item.x + "px";
        element.style.top = item.y + "px";

        element.style.filter =
            `drop-shadow(0 0 5px ${item.color})`;

        decorations.appendChild(element);
    });

    document.getElementById("count").textContent =
        "Decorations: " + decorationList.length;
}

// Change tree style
function changeStyle(style) {

    const layers = document.querySelectorAll(".layer");

    const colors = {
        classic: "#16734a",
        snowy: "#b7d6bd",
        pink: "#d66b9c",
        midnight: "#23446f"
    };

    layers.forEach(layer => {
        layer.style.borderBottomColor = colors[style];
    });
}

// Change tree colour
function changeTreeColor() {

    const color =
        document.getElementById("treeColor").value;

    document.querySelectorAll(".layer").forEach(layer => {
        layer.style.borderBottomColor = color;
    });
}

// Toggle lights
function toggleLights() {

    lightsOn = !lightsOn;

    const button =
        document.getElementById("lightButton");

    if (lightsOn) {
        button.textContent = "💡 Lights: ON";
        document.querySelector(".star").style.textShadow =
            "0 0 20px gold";
    } else {
        button.textContent = "💡 Lights: OFF";
        document.querySelector(".star").style.textShadow =
            "none";
    }

    document.querySelectorAll(".decoration").forEach(item => {
        item.style.opacity = lightsOn ? "1" : "0.75";
    });
}

// Random decorations
function randomDecorations() {

    history.push([...decorationList]);

    decorationList = [];

    const items = [
        "🔴", "⭐", "🔔", "🎀", "🍬", "❄️"
    ];

    for (let i = 0; i < 20; i++) {

        decorationList.push({
            emoji: items[Math.floor(Math.random() * items.length)],
            x: 35 + Math.random() * 230,
            y: 35 + Math.random() * 290,
            color: "#ffcc00"
        });
    }

    displayDecorations();
}

// Undo last change
function undo() {

    if (history.length === 0) {
        alert("Nothing to undo!");
        return;
    }

    decorationList = history.pop();

    displayDecorations();
}

// Reset tree
function resetTree() {

    if (decorationList.length > 0) {
        history.push([...decorationList]);
    }

    decorationList = [];

    displayDecorations();
}

// Snow animation
function createSnow() {

    const snow = document.getElementById("snow");

    for (let i = 0; i < 35; i++) {

        const flake = document.createElement("div");

        flake.className = "snowflake";
        flake.textContent = "❄";

        flake.style.left = Math.random() * 100 + "vw";

        flake.style.fontSize =
            (10 + Math.random() * 15) + "px";

        flake.style.animationDuration =
            (5 + Math.random() * 10) + "s";

        flake.style.animationDelay =
            Math.random() * -10 + "s";

        snow.appendChild(flake);
    }
}

// Toggle snow
function toggleSnow() {

    const enabled =
        document.getElementById("snowToggle").checked;

    document.getElementById("snow").style.display =
        enabled ? "block" : "none";
}

// Download tree as image
function downloadTree() {

    const canvas = document.createElement("canvas");

    canvas.width = 600;
    canvas.height = 750;

    const ctx = canvas.getContext("2d");

    const gradient = ctx.createLinearGradient(0, 0, 0, 750);

    gradient.addColorStop(0, "#17452e");
    gradient.addColorStop(1, "#061b12");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 600, 750);

    ctx.textAlign = "center";
    ctx.font = "40px Arial";
    ctx.fillStyle = "gold";

    ctx.fillText("Merry Christmas!", 300, 65);

    // Draw tree layers
    ctx.fillStyle = "#16734a";

    function triangle(top, width, height) {
        ctx.beginPath();
        ctx.moveTo(300, top);
        ctx.lineTo(300 - width / 2, top + height);
        ctx.lineTo(300 + width / 2, top + height);
        ctx.closePath();
        ctx.fill();
    }

    triangle(120, 180, 180);
    triangle(220, 300, 200);
    triangle(350, 420, 220);

    // Draw trunk
    ctx.fillStyle = "#88502b";
    ctx.fillRect(270, 570, 60, 90);

    // Draw star
    ctx.font = "55px Arial";
    ctx.fillStyle = "gold";
    ctx.fillText("⭐", 300, 125);

    // Draw decorations
    decorationList.forEach(item => {

        ctx.font = "30px Arial";

        ctx.fillText(
            item.emoji,
            300 + (item.x - 150),
            120 + item.y
        );
    });

    ctx.font = "22px Arial";
    ctx.fillStyle = "white";
    ctx.fillText("Created with Christmas Tree Studio", 300, 710);

    const link = document.createElement("a");

    link.download = "My_Christmas_Tree.png";
    link.href = canvas.toDataURL("image/png");

    link.click();
}

// Start application
createSnow();
