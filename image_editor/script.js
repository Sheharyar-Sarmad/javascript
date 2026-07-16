// ==== DOM Elements ====
const imageInput = document.getElementById('image-input');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

const resetBtn = document.getElementById('reset-btn');
const downloadBtn = document.getElementById('download-btn');
const rotateLeftBtn = document.getElementById('rotate-left');
const rotateRightBtn = document.getElementById('rotate-right');
const flipHBtn = document.getElementById('flip-horizontal');
const flipVBtn = document.getElementById('flip-vertical');

const brushColorInput = document.getElementById('brush-color');
const brushSizeInput = document.getElementById('brush-size');
const clearBrushBtn = document.getElementById('clear-brush');

// ==== State Variables ====
let img = new Image();
let defaultFilters = {
    brightness: 100,
    contrast: 100,
    saturation: 100,
    grayscale: 0,
    invert: 0,
    sepia: 0
};
let transform = { rotate: 0, flipH: 1, flipV: 1 };
let zoom = 1;
let offsetX = 0, offsetY = 0;

// Brush / Drawing
let brush = { drawing: false, color: '#ff0000', size: 5, opacity: 1, shape: 'round', paths: [] };

// Crop Tool
let crop = { active: false, startX: 0, startY: 0, endX: 0, endY: 0 };

// Text Overlay
let texts = []; // {text, x, y, color, size, font}

// Undo / Redo Stack
let history = [], redoStack = [];

// ==== Load Image ====
imageInput.addEventListener('change', () => {
    const file = imageInput.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => { img.src = reader.result; }
    reader.readAsDataURL(file);
});

img.onload = () => {
    canvas.width = img.width > 1000 ? 1000 : img.width;
    canvas.height = img.height > 700 ? 700 : img.height;
    saveHistory();
    drawCanvas();
};

// ==== Apply Filters & Transformations ====
function drawCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    // Zoom + Pan
    ctx.translate(offsetX + canvas.width / 2, offsetY + canvas.height / 2);
    ctx.scale(zoom, zoom);

    // Rotate & Flip
    ctx.rotate(transform.rotate * Math.PI / 180);
    ctx.scale(transform.flipH, transform.flipV);

    // Filters
    ctx.filter = `
        brightness(${defaultFilters.brightness}%)
        contrast(${defaultFilters.contrast}%)
        saturate(${defaultFilters.saturation}%)
        grayscale(${defaultFilters.grayscale}%)
        invert(${defaultFilters.invert}%)
        sepia(${defaultFilters.sepia}%)
    `;

    ctx.drawImage(img, -img.width / 2, -img.height / 2);
    ctx.restore();

    drawBrushPaths();
    drawTexts();
    drawCropBox();
}

// ==== Filters ====
document.querySelectorAll('.filters input[type=range]').forEach(input => {
    input.addEventListener('input', () => {
        defaultFilters[input.id] = input.value;
        drawCanvas();
    });
});

// ==== Transform Buttons ====
rotateLeftBtn.addEventListener('click', () => { transform.rotate -= 90; saveHistory(); drawCanvas(); });
rotateRightBtn.addEventListener('click', () => { transform.rotate += 90; saveHistory(); drawCanvas(); });
flipHBtn.addEventListener('click', () => { transform.flipH *= -1; saveHistory(); drawCanvas(); });
flipVBtn.addEventListener('click', () => { transform.flipV *= -1; saveHistory(); drawCanvas(); });

// ==== Reset ====
resetBtn.addEventListener('click', () => {
    defaultFilters = { brightness: 100, contrast: 100, saturation: 100, grayscale: 0, invert: 0, sepia: 0 };
    transform = { rotate: 0, flipH: 1, flipV: 1 };
    brush.paths = [];
    texts = [];
    zoom = 1; offsetX = 0; offsetY = 0;
    saveHistory();
    drawCanvas();
});

// ==== Download ====
downloadBtn.addEventListener('click', () => {
    const link = document.createElement('a');
    link.download = 'edited-image.png';
    link.href = canvas.toDataURL();
    link.click();
});

// ==== Brush Drawing ====
canvas.addEventListener('mousedown', e => {
    if (crop.active) return;
    brush.drawing = true;
    brush.paths.push({ x: [e.offsetX], y: [e.offsetY], color: brush.color, size: brush.size, opacity: brush.opacity, shape: brush.shape });
});
canvas.addEventListener('mousemove', e => {
    if (brush.drawing) {
        let path = brush.paths[brush.paths.length - 1];
        path.x.push(e.offsetX);
        path.y.push(e.offsetY);
        drawCanvas();
    }
});
canvas.addEventListener('mouseup', () => { if (brush.drawing) { brush.drawing = false; saveHistory(); } });
canvas.addEventListener('mouseleave', () => brush.drawing = false);

function drawBrushPaths() {
    brush.paths.forEach(path => {
        ctx.strokeStyle = path.color;
        ctx.globalAlpha = path.opacity;
        ctx.lineWidth = path.size;
        ctx.lineJoin = 'round';
        ctx.lineCap = path.shape;
        ctx.beginPath();
        ctx.moveTo(path.x[0], path.y[0]);
        for (let i = 1; i < path.x.length; i++) ctx.lineTo(path.x[i], path.y[i]);
        ctx.stroke();
        ctx.globalAlpha = 1;
    });
}

// Brush controls
brushColorInput.addEventListener('input', e => brush.color = e.target.value);
brushSizeInput.addEventListener('input', e => brush.size = e.target.value);
clearBrushBtn.addEventListener('click', () => { brush.paths = []; saveHistory(); drawCanvas(); });

// ==== Text Overlay ====
function drawTexts() {
    texts.forEach(txt => {
        ctx.fillStyle = txt.color;
        ctx.font = `${txt.size}px ${txt.font || 'Arial'}`;
        ctx.fillText(txt.text, txt.x, txt.y);
    });
}

// Add Text Example (you can create a UI for input)
function addText(text, x, y, color = '#fff', size = 30, font = 'Arial') {
    texts.push({ text, x, y, color, size, font });
    saveHistory();
    drawCanvas();
}

// ==== Crop Tool ====
function drawCropBox() {
    if (crop.active) {
        ctx.strokeStyle = '#0f0';
        ctx.lineWidth = 2;
        ctx.strokeRect(crop.startX, crop.startY, crop.endX - crop.startX, crop.endY - crop.startY);
    }
}

// ==== Undo / Redo ====
function saveHistory() {
    history.push(JSON.stringify({ filters: defaultFilters, transform, brush, texts, zoom, offsetX, offsetY }));
    if (history.length > 50) history.shift();
}

function undo() {
    if (history.length < 2) return;
    redoStack.push(history.pop());
    restoreState(JSON.parse(history[history.length - 1]));
}

function redo() {
    if (redoStack.length === 0) return;
    const state = redoStack.pop();
    restoreState(JSON.parse(state));
}

function restoreState(state) {
    defaultFilters = state.filters;
    transform = state.transform;
    brush = state.brush;
    texts = state.texts;
    zoom = state.zoom;
    offsetX = state.offsetX;
    offsetY = state.offsetY;
    drawCanvas();
}

// ==== Zoom & Pan ====
canvas.addEventListener('wheel', e => {
    e.preventDefault();
    zoom += e.deltaY * -0.001;
    zoom = Math.min(Math.max(0.1, zoom), 5);
    drawCanvas();
});

let isPanning = false, panStartX = 0, panStartY = 0;
canvas.addEventListener('mousedown', e => {
    if (e.altKey) { isPanning = true; panStartX = e.offsetX - offsetX; panStartY = e.offsetY - offsetY; }
});
canvas.addEventListener('mousemove', e => { if (isPanning) { offsetX = e.offsetX - panStartX; offsetY = e.offsetY - panStartY; drawCanvas(); } });
canvas.addEventListener('mouseup', () => { if (isPanning) { isPanning = false; saveHistory(); } });