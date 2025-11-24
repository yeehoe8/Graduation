// Get references to the key HTML elements
const modal = document.getElementById('graduationModal');
const openLink = document.getElementById('openModalLink');
const closeBtn = document.getElementsByClassName('close-button')[0];

// --- Animation Functions ---

// Function to create and animate a cat (now accepts a delay for staggering)
function createCatAnimation(fromLeft, delay) {
    const cat = document.createElement('img');
    
    // Randomly select one of the three cat images (cat1.png, cat2.png, or cat3.png)
    const catIndex = Math.floor(Math.random() * 3) + 1; 
    cat.src = `cat${catIndex}.png`; 
    
    cat.classList.add('animated-cat');
    
    // Set animation delay
    cat.style.animationDelay = `${delay}s`;
    
    // Randomize initial vertical position across the full height of the viewport (Y-Axis spread)
    cat.style.top = `${Math.random() * (window.innerHeight - 150)}px`; 
    
    if (fromLeft) {
        cat.style.left = '-100px'; 
        cat.style.animationName = 'catEnterLeft';
    } else {
        cat.style.right = '-100px'; 
        cat.style.animationName = 'catEnterRight';
        cat.style.transform = 'scaleX(-1)'; 
    }

    document.body.appendChild(cat);
    // NOTE: We removed the 'animationend' listener to allow the animation to loop infinitely.
}

// Function to create and animate a falling flower
function createFlowerAnimation() {
    const flower = document.createElement('img');
    flower.src = 'small_flower.png'; 
    flower.classList.add('animated-flower');
    flower.style.animationName = 'flowerThrow'; 

    // Randomize starting position
    flower.style.left = `${Math.random() * window.innerWidth}px`;
    flower.style.top = '-50px'; 

    // Randomize animation variables for unique paths using CSS custom properties
    const startX = parseFloat(flower.style.left);
    const startY = -50; 
    const endXInitial = `${(Math.random() * 200 - 100)}px`; 
    const endYInitial = `${(Math.random() * 100 + 50)}px`; 
    const endXFinal = `${(Math.random() * window.innerWidth - startX)}px`; 
    const endYFinal = `${window.innerHeight + 50 - startY}px`; 
    const rotateInitial = `${Math.random() * 360}deg`;
    const rotateFinal = `${Math.random() * 720 + 360}deg`; 

    flower.style.setProperty('--endX-initial', endXInitial);
    flower.style.setProperty('--endY-initial', endYInitial);
    flower.style.setProperty('--endX-final', endXFinal);
    flower.style.setProperty('--endY-final', endYFinal);
    flower.style.setProperty('--rotate-initial', rotateInitial);
    flower.style.setProperty('--rotate-final', rotateFinal);
    
    // Stagger animation start and duration
    flower.style.animationDelay = `${Math.random() * 0.5}s`; 
    flower.style.animationDuration = `${Math.random() * 1 + 2}s`; 

    document.body.appendChild(flower);
    // NOTE: We removed the 'animationend' listener to allow the animation to loop infinitely.
}


// --- Event Listeners for Modal Control and Animation Trigger ---

// 1. SHOW the modal and trigger staggered, looping animations when the link is clicked
openLink.addEventListener('click', function(e) {
    e.preventDefault(); 
    modal.style.display = "block";
    modal.classList.add('show'); 

    // Cat Animation Setup
    const totalCats = 6; 
    const staggerTime = 0.5; // Stagger each cat's start by 0.5 seconds (Time Axis spread)
    
    for (let i = 0; i < totalCats; i++) { 
        const isFromLeft = i % 2 === 0;
        const delay = i * staggerTime;
        
        // Creates 6 cats with alternating starting sides and staggered start times
        createCatAnimation(isFromLeft, delay); 
    }
    
    // Flower Animation Setup
    for (let i = 0; i < 15; i++) { 
        createFlowerAnimation();
    }
});

// 2. HIDE the modal when the 'X' button is clicked
closeBtn.addEventListener('click', function() {
    modal.classList.remove('show');
    modal.classList.add('hide'); 
    modal.addEventListener('animationend', function handler() {
        if (modal.classList.contains('hide')) {
            modal.style.display = "none";
            modal.classList.remove('hide');
            modal.removeEventListener('animationend', handler);
        }
    });
});

// 3. HIDE the modal when the user clicks anywhere outside (on the background)
window.addEventListener('click', function(event) {
    if (event.target === modal) {
        modal.classList.remove('show');
        modal.classList.add('hide'); 
        modal.addEventListener('animationend', function handler() {
            if (modal.classList.contains('hide')) {
                modal.style.display = "none";
                modal.classList.remove('hide');
                modal.removeEventListener('animationend', handler);
            }
        });
    }
});