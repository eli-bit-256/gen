let isOpen = false;

function openLetter() {
    if (!isOpen) {
        const envelope = document.getElementById('envelope');
        const letter = document.getElementById('letter');
        const instructions = document.querySelector('.instructions');
        
        // Ocultar instrucciones
        instructions.classList.add('hidden');
        
        envelope.classList.add('opened');
        
        setTimeout(() => {
            letter.classList.add('show');
            isOpen = true;
        }, 800);
    }
}

function closeLetter() {
    const envelope = document.getElementById('envelope');
    const letter = document.getElementById('letter');
    const instructions = document.querySelector('.instructions');
    
    letter.classList.remove('show');
    
    setTimeout(() => {
        envelope.classList.remove('opened');
        // Mostrar instrucciones de nuevo
        instructions.classList.remove('hidden');
        isOpen = false;
    }, 800);
}

// Crear pétalos flotantes dinámicamente
function createPetal() {
    const petal = document.createElement('div');
    petal.classList.add('petal');
    petal.style.left = Math.random() * 100 + '%';
    petal.style.animationDuration = (Math.random() * 3 + 5) + 's';
    petal.style.animationDelay = Math.random() * 2 + 's';
    
    document.querySelector('.floating-petals').appendChild(petal);
    
    setTimeout(() => {
        petal.remove();
    }, 8000);
}

// Crear pétalos cada segundo
setInterval(createPetal, 1000);

// Efecto de partículas al hacer hover
document.querySelector('.container').addEventListener('mouseenter', function() {
    for (let i = 0; i < 5; i++) {
        setTimeout(() => createPetal(), i * 100);
    }
});