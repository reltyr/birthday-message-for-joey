const message = document.getElementById('message');
const heartfelt = document.getElementById('heartfelt');
const button = document.getElementById('surpriseBtn');
const card = document.querySelector('.card');
const canvas = document.getElementById('confetti');
const sfx = new Audio('sfx.mp3');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confettiPieces = [];

function random(min, max) {
    return Math.random() * (max - min) + min;
}

function ConfettiPiece() {
    this.x = random(0, canvas.width);
    this.y = random(-canvas.height, 0);
    this.size = random(5, 15);
    this.speed = random(2, 5);
    this.angle = random(0, 2 * Math.PI);
    this.color = `hsl(${random(0, 360)}, 70%, 60%)`;
}

ConfettiPiece.prototype.update = function() {
    this.y += this.speed;
    this.x += Math.sin(this.angle) * 2;
    this.angle += 0.05;

    if(this.y > canvas.height) {
        this.y = -this.size;
        this.x = random(0, canvas.width);
    }
}

ConfettiPiece.prototype.draw = function() {
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y, this.size, this.size);
}

function initConfetti(count = 100) {
    confettiPieces = [];
    for(let i = 0; i < count; i++) {
        confettiPieces.push(new ConfettiPiece());
    }
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettiPieces.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateConfetti);
}

button.addEventListener('click', () => {
    sfx.play();

    message.textContent = "🎉 Happy Birthday, Joey! 🎂";
    heartfelt.textContent = "I hope your special day is filled with joy, laughter, and unforgettable moments. You deserve all the happiness in the world!\nWishing you all the best for the next year ahead from your friend, Henry. (aka me lol)";
    message.style.color = "#ff6b81";
    card.classList.add('opened');
    button.style.display = "none";

    initConfetti(150);
    animateConfetti();
});

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
