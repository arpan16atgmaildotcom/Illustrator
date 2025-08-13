const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

// Set canvas dimensions
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let isDrawing = false;
let startX, startY;
const rectangles = [];

// Resize canvas when window is resized
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    drawRectangles();
});

// Mouse down event
canvas.addEventListener('mousedown', (e) => {
    isDrawing = true;
    startX = e.clientX;
    startY = e.clientY;
});

// Mouse move event
canvas.addEventListener('mousemove', (e) => {
    if (!isDrawing) return;

    const currentX = e.clientX;
    const currentY = e.clientY;
    const width = currentX - startX;
    const height = currentY - startY;

    // Clear canvas and redraw all rectangles
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawRectangles();

    // Draw the new rectangle
    ctx.strokeRect(startX, startY, width, height);
});

// Mouse up event
canvas.addEventListener('mouseup', (e) => {
    if (!isDrawing) return;
    isDrawing = false;

    const currentX = e.clientX;
    const currentY = e.clientY;
    const width = currentX - startX;
    const height = currentY - startY;

    // Add the new rectangle to the array
    rectangles.push({ x: startX, y: startY, width, height });
});

// Function to draw all rectangles
function drawRectangles() {
    rectangles.forEach(rect => {
        ctx.strokeRect(rect.x, rect.y, rect.width, rect.height);
    });
}
