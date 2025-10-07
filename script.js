const background = document.querySelector('.mapa');
const backgrounds = ["./maps/mapa1.gif","./maps/mapa2.gif","./maps/mapa3.gif"];

const random = Math.floor(Math.random() * backgrounds.length);
background.src = backgrounds[random]

const hero = document.querySelector('.hero');


const positions = {
    left: 0
};

function Move(top, left) {
    hero.style.top = top + 'px';
    hero.style.left = left + 'px';
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
        positions.left -= 10;
    }
    else if (event.key === 'ArrowRight') {  
        positions.left += 10;
    }
    Move(positions.top, positions.left);
});