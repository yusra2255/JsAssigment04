const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');
const carousel = document.getElementsByClassName('carousel')[0];
const list = document.getElementsByClassName('list')[0];
const runningTime = document.getElementsByClassName('timeRunning')[0];

let timeRunning = 3000; 
let timeAutoNext = 7000;

nextBtn.onclick = function () {
    showSlider('next');
};

prevBtn.onclick = function () {
    showSlider('prev');
};

let runTimeOut;
let runNextAuto = setTimeout(() => {
    nextBtn.click();
}, timeAutoNext);

function resetTimeAnimation() {
    runningTime.style.animation = 'none';
    runningTime.offsetHeight; // force reflow
    runningTime.style.animation = 'runningTime 7s linear 1 forwards';
}

function showSlider(type) {
    let sliderItemsDom = list.getElementsByClassName('item');

    if (type === 'next') {
        list.appendChild(sliderItemsDom[0]);
        carousel.classList.add('next');
    } else {
        list.prepend(sliderItemsDom[sliderItemsDom.length - 1]);
        carousel.classList.add('prev');
    }

    clearTimeout(runTimeOut);
    runTimeOut = setTimeout(() => {
        carousel.classList.remove('next');
        carousel.classList.remove('prev');
    }, timeRunning);

    clearTimeout(runNextAuto);
    runNextAuto = setTimeout(() => {
        nextBtn.click();
    }, timeAutoNext);

    resetTimeAnimation();
}

// Start first animation
resetTimeAnimation();
