const canvas = document.getElementById('cakeCanvas');
const ctx = canvas.getContext('2d');

// Cake Draw karein
function drawCake(isCut = false) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ffcc99"; // Cake color
    ctx.fillRect(50, 150, 200, 100); 
    
    if (isCut) {
        ctx.strokeStyle = "red";
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(150, 150); // Knife path
        ctx.lineTo(150, 250);
        ctx.stroke();
    }
}

drawCake();

// Knife movement logic (Simple drag simulation)
canvas.addEventListener('click', () => {
    drawCake(true); // Cake cut ho gaya
    alert("Poetry: Tumhari salgirah mubarak ho!");
    // Yahan confetti ki library call karein
});