// NAVBAR - AUDIO
document.getElementById('checkboxInput').addEventListener('change', function() {
    var audioPlayer = document.getElementById('audioPlayer');
    if (this.checked) {
        audioPlayer.play();
    } else {
        audioPlayer.pause();
    }
});

// NAVIGATION BAR SECTIONS
function toggleSection(sectionId) {
    let section1 = document.getElementById('home');
    let section2 = document.getElementById('news');
    let section3 = document.getElementById('characters');
    let section4 = document.getElementById('enemies');
    let section5 = document.getElementById('lore');
    let section6 = document.getElementById('regions');
    let section7 = document.getElementById('gameplay');
    let section8 = document.getElementById('about');

    if (sectionId === 'section1') {
        section1.style.display = 'flex';
        section2.style.display = 'none';
        section3.style.display = 'none';
        section4.style.display = 'none';
        section5.style.display = 'none';
        section6.style.display = 'none';
        section7.style.display = 'none';
        section8.style.display = 'none';
    } else if (sectionId === 'section2') {
        section1.style.display = 'none';
        section2.style.display = 'flex';
        section3.style.display = 'none';
        section4.style.display = 'none';
        section5.style.display = 'none';
        section6.style.display = 'none';
        section7.style.display = 'none';
        section8.style.display = 'none';
    } else if (sectionId === 'section3') {
        section1.style.display = 'none';
        section2.style.display = 'none';
        section3.style.display = 'flex';
        section4.style.display = 'none';
        section5.style.display = 'none';
        section6.style.display = 'none';
        section7.style.display = 'none';
        section8.style.display = 'none';
    } else if (sectionId === 'section4') {
        section1.style.display = 'none';
        section2.style.display = 'none';
        section3.style.display = 'none';
        section4.style.display = 'flex';
        section5.style.display = 'none';
        section6.style.display = 'none';
        section7.style.display = 'none';
        section8.style.display = 'none';
    } else if (sectionId === 'section5') {
        section1.style.display = 'none';
        section2.style.display = 'none';
        section3.style.display = 'none';
        section4.style.display = 'none';
        section5.style.display = 'flex';
        section6.style.display = 'none';
        section7.style.display = 'none';
        section8.style.display = 'none';
    } else if (sectionId === 'section6') {
        section1.style.display = 'none';
        section2.style.display = 'none';
        section3.style.display = 'none';
        section4.style.display = 'none';
        section5.style.display = 'none';
        section6.style.display = 'flex';
        section7.style.display = 'none';
        section8.style.display = 'none';
    } else if (sectionId === 'section7') {
        section1.style.display = 'none';
        section2.style.display = 'none';
        section3.style.display = 'none';
        section4.style.display = 'none';
        section5.style.display = 'none';
        section6.style.display = 'none';
        section7.style.display = 'flex';
        section8.style.display = 'none';
    } else if (sectionId === 'section8') {
        section1.style.display = 'none';
        section2.style.display = 'none';
        section3.style.display = 'none';
        section4.style.display = 'none';
        section5.style.display = 'none';
        section6.style.display = 'none';
        section7.style.display = 'none';
        section8.style.display = 'flex';
    }
}

// SECTION - HOME PAGE - ENEMIES - CAROUSEL
// COMMON ENEMIES
let slideIndexA = 0;
showSlidesA();

function showSlidesA() {
    let a;
    let slides = document.getElementsByClassName("carousel");
    for (a = 0; a < slides.length; a++) {
        slides[a].style.display = "none";  
    }
    slideIndexA++;
    if (slideIndexA > slides.length) {slideIndexA = 1}    
    slides[slideIndexA-1].style.display = "block";  
    setTimeout(showSlidesA, 1000); // Change image every 3 seconds
}

// ELITE ENEMIES
let slideIndexB = 0;
showSlidesB();

function showSlidesB() {
    let b;
    let slides = document.getElementsByClassName("carousel1");
    for (b = 0; b < slides.length; b++) {
        slides[b].style.display = "none";  
    }
    slideIndexB++;
    if (slideIndexB > slides.length) {slideIndexB = 1}    
    slides[slideIndexB-1].style.display = "block";  
    setTimeout(showSlidesB, 1500); // Change image every 3 seconds
}

// NORMAL BOSSES
let slideIndexC = 0;
showSlidesC();

function showSlidesC() {
    let c;
    let slides = document.getElementsByClassName("carousel2");
    for (c = 0; c < slides.length; c++) {
        slides[c].style.display = "none";  
    }
    slideIndexC++;
    if (slideIndexC > slides.length) {slideIndexC = 1}    
    slides[slideIndexC-1].style.display = "block";  
    setTimeout(showSlidesC, 2000); // Change image every 3 seconds
}

// WEEKLY BOSSES
let slideIndexD = 0;
showSlidesD();

function showSlidesD() {
    let d;
    let slides = document.getElementsByClassName("carousel3");
    for (d = 0; d < slides.length; d++) {
        slides[d].style.display = "none";  
    }
    slideIndexD++;
    if (slideIndexD > slides.length) {slideIndexD = 1}    
    slides[slideIndexD-1].style.display = "block";  
    setTimeout(showSlidesD, 2500); // Change image every 3 seconds
}

// SECTION - CHARACTERS
// CHARACTER SECTIONS
function toggleCharacterSection(characterSectionId) {
    let section1 = document.getElementById('characterSectionUnknown')
    let section2 = document.getElementById('characterSectionMondstadt')
    let section3 = document.getElementById('characterSectionLiyue')
    let section4 = document.getElementById('characterSectionInazuma')
    let section5 = document.getElementById('characterSectionSumeru')
    let section6 = document.getElementById('characterSectionFontaine')
    let section7 = document.getElementById('characterSectionOther')

    if (characterSectionId === 'section1') {
        section1.style.display = 'flex';
        section2.style.display = 'none';
        section3.style.display = 'none';
        section4.style.display = 'none';
        section5.style.display = 'none';
        section6.style.display = 'none';
        section7.style.display = 'none';
    } else if (characterSectionId === 'section2') {
        section1.style.display = 'none';
        section2.style.display = 'flex';
        section3.style.display = 'none';
        section4.style.display = 'none';
        section5.style.display = 'none';
        section6.style.display = 'none';
        section7.style.display = 'none';
    } else if (characterSectionId === 'section3') {
        section1.style.display = 'none';
        section2.style.display = 'none';
        section3.style.display = 'flex';
        section4.style.display = 'none';
        section5.style.display = 'none';
        section6.style.display = 'none';
        section7.style.display = 'none';
    } else if (characterSectionId === 'section4') {
        section1.style.display = 'none';
        section2.style.display = 'none';
        section3.style.display = 'none';
        section4.style.display = 'flex';
        section5.style.display = 'none';
        section6.style.display = 'none';
        section7.style.display = 'none';
    } else if (characterSectionId === 'section5') {
        section1.style.display = 'none';
        section2.style.display = 'none';
        section3.style.display = 'none';
        section4.style.display = 'none';
        section5.style.display = 'flex';
        section6.style.display = 'none';
        section7.style.display = 'none';
    } else if (characterSectionId === 'section6') {
        section1.style.display = 'none';
        section2.style.display = 'none';
        section3.style.display = 'none';
        section4.style.display = 'none';
        section5.style.display = 'none';
        section6.style.display = 'flex';
        section7.style.display = 'none';
    } else if (characterSectionId === 'section7') {
        section1.style.display = 'none';
        section2.style.display = 'none';
        section3.style.display = 'none';
        section4.style.display = 'none';
        section5.style.display = 'none';
        section6.style.display = 'none';
        section7.style.display = 'flex';
    }
}

// SECTION - ENEMIES
// NAVIGATION BAR
function toggleSecEnemies(sectionId) {
    let secCommon = document.getElementById('common');
    let secElite = document.getElementById('elite');
    let secNormal = document.getElementById('normal');
    let secWeekly = document.getElementById('weekly');

    if (sectionId === 'secCommon') {
        secCommon.style.display = 'flex';
        secElite.style.display = 'none';
        secNormal.style.display = 'none';
        secWeekly.style.display = 'none';
    } else if (sectionId === 'secElite') {
        secCommon.style.display = 'none';
        secElite.style.display = 'flex';
        secNormal.style.display = 'none';
        secWeekly.style.display = 'none';
    } else if (sectionId === 'secNormal') {
        secCommon.style.display = 'none';
        secElite.style.display = 'none';
        secNormal.style.display = 'flex';
        secWeekly.style.display = 'none';
    } else if (sectionId === 'secWeekly') {
        secCommon.style.display = 'none';
        secElite.style.display = 'none';
        secNormal.style.display = 'none';
        secWeekly.style.display = 'flex';
    }
}

// COMMON ENEMIES - CAROUSEL
document.addEventListener("DOMContentLoaded", function() {
    const cards = document.querySelectorAll(".cardCommon");
    const prevBtn = document.getElementById("prevBtnCommon");
    const nextBtn = document.getElementById("nextBtnCommon");
    const counter = document.getElementById("counterCommon");
    const cardsPerPage = 3;
    let currentPage = 1;
    const totalPages = Math.ceil(cards.length / cardsPerPage);

    function updateDisplay() {
        cards.forEach((card, index) => {
            if (index >= (currentPage - 1) * cardsPerPage && index < currentPage * cardsPerPage) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });

        counter.textContent = `${currentPage}/${totalPages}`;

        // Show or hide the prev button based on the current page
        if (currentPage === 1) {
            prevBtn.style.visibility = "hidden";
        } else {
            prevBtn.style.visibility = "visible";
        }

        // Show or hide the next button based on the current page
        if (currentPage === totalPages) {
            nextBtn.style.visibility = "hidden";
        } else {
            nextBtn.style.visibility = "visible";
        }
    }

        prevBtn.addEventListener("click", function() {
            if (currentPage > 1) {
                currentPage--;
                updateDisplay();
            }
        });

        nextBtn.addEventListener("click", function() {
            if (currentPage < totalPages) {
                currentPage++;
                updateDisplay();
            }
        });

        updateDisplay();
    });

// ELITE ENEMIES - CAROUSEL
document.addEventListener("DOMContentLoaded", function() {
    const cards = document.querySelectorAll(".cardElite");
    const prevBtn = document.getElementById("prevBtnElite");
    const nextBtn = document.getElementById("nextBtnElite");
    const counter = document.getElementById("counterElite");
    const cardsPerPage = 3;
    let currentPage = 1;
    const totalPages = Math.ceil(cards.length / cardsPerPage);

    function updateDisplay() {
        cards.forEach((card, index) => {
            if (index >= (currentPage - 1) * cardsPerPage && index < currentPage * cardsPerPage) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });

        counter.textContent = `${currentPage}/${totalPages}`;

        // Show or hide the prev button based on the current page
        if (currentPage === 1) {
            prevBtn.style.visibility = "hidden";
        } else {
            prevBtn.style.visibility = "visible";
        }

        // Show or hide the next button based on the current page
        if (currentPage === totalPages) {
            nextBtn.style.visibility = "hidden";
        } else {
            nextBtn.style.visibility = "visible";
        }
    }

        prevBtn.addEventListener("click", function() {
            if (currentPage > 1) {
                currentPage--;
                updateDisplay();
            }
        });

        nextBtn.addEventListener("click", function() {
            if (currentPage < totalPages) {
                currentPage++;
                updateDisplay();
            }
        });

        updateDisplay();
    });

// NORMAL BOSS - CAROUSEL
document.addEventListener("DOMContentLoaded", function() {
    const cards = document.querySelectorAll(".cardNormal");
    const prevBtn = document.getElementById("prevBtnNormal");
    const nextBtn = document.getElementById("nextBtnNormal");
    const counter = document.getElementById("counterNormal");
    const cardsPerPage = 3;
    let currentPage = 1;
    const totalPages = Math.ceil(cards.length / cardsPerPage);

    function updateDisplay() {
        cards.forEach((card, index) => {
            if (index >= (currentPage - 1) * cardsPerPage && index < currentPage * cardsPerPage) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });

        counter.textContent = `${currentPage}/${totalPages}`;

        // Show or hide the prev button based on the current page
        if (currentPage === 1) {
            prevBtn.style.visibility = "hidden";
        } else {
            prevBtn.style.visibility = "visible";
        }

        // Show or hide the next button based on the current page
        if (currentPage === totalPages) {
            nextBtn.style.visibility = "hidden";
        } else {
            nextBtn.style.visibility = "visible";
        }
    }

        prevBtn.addEventListener("click", function() {
            if (currentPage > 1) {
                currentPage--;
                updateDisplay();
            }
        });

        nextBtn.addEventListener("click", function() {
            if (currentPage < totalPages) {
                currentPage++;
                updateDisplay();
            }
        });

        updateDisplay();
    });

// WEEKLY BOSS - CAROUSEL
document.addEventListener("DOMContentLoaded", function() {
    const cards = document.querySelectorAll(".cardWeekly");
    const prevBtn = document.getElementById("prevBtnWeekly");
    const nextBtn = document.getElementById("nextBtnWeekly");
    const counter = document.getElementById("counterWeekly");
    const cardsPerPage = 3;
    let currentPage = 1;
    const totalPages = Math.ceil(cards.length / cardsPerPage);

    function updateDisplay() {
        cards.forEach((card, index) => {
            if (index >= (currentPage - 1) * cardsPerPage && index < currentPage * cardsPerPage) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });

        counter.textContent = `${currentPage}/${totalPages}`;

        // Show or hide the prev button based on the current page
        if (currentPage === 1) {
            prevBtn.style.visibility = "hidden";
        } else {
            prevBtn.style.visibility = "visible";
        }

        // Show or hide the next button based on the current page
        if (currentPage === totalPages) {
            nextBtn.style.visibility = "hidden";
        } else {
            nextBtn.style.visibility = "visible";
        }
    }

        prevBtn.addEventListener("click", function() {
            if (currentPage > 1) {
                currentPage--;
                updateDisplay();
            }
        });

        nextBtn.addEventListener("click", function() {
            if (currentPage < totalPages) {
                currentPage++;
                updateDisplay();
            }
        });

        updateDisplay();
    });

// SECTION - REGIONS
// NATIONS CAROUSEL
document.getElementById('regNextBtn').addEventListener('click', function() {
    const cards = document.querySelectorAll('.regCard');
    let currentIndex = 0;

    // Find the currently active card
    for (let i = 0; i < cards.length; i++) {
        if (cards[i].classList.contains('active')) {
            currentIndex = i;
            break;
        }
    }

    // Remove the active class from the current card
    cards[currentIndex].classList.remove('active');

    // Calculate the index of the next card
    const nextIndex = (currentIndex + 1) % cards.length;

    // Add the active class to the next card
    cards[nextIndex].classList.add('active');
});

// REGIONS POPUP
// MONDSTADT
let openMondstadt = document.querySelector('.regMondstadt');
let closeMondstadt = document.querySelector('.hideBtn1');
let popupMondstadt = document.querySelector('.popupMondstadt');
let blurMondstadt = document.getElementById('regions');
let blur1 = document.getElementById('footer');
openMondstadt.onclick = function() {
    popupMondstadt.classList.add('active')
    blurMondstadt.classList.add('active')
    blur1.classList.add('active')
}
closeMondstadt.onclick = function() {
    popupMondstadt.classList.remove('active')
    blurMondstadt.classList.remove('active')
    blur1.classList.remove('active')
}

// LIYUE
let openLiyue = document.querySelector('.regLiyue');
let closeLiyue = document.querySelector('.hideBtn2');
let popupLiyue = document.querySelector('.popupLiyue');
let blurLiyue = document.getElementById('regions');
let blur2 = document.getElementById('footer');
openLiyue.onclick = function() {
    popupLiyue.classList.add('active')
    blurLiyue.classList.add('active')
    blur2.classList.add('active')
}
closeLiyue.onclick = function() {
    popupLiyue.classList.remove('active')
    blurLiyue.classList.remove('active')
    blur2.classList.remove('active')
}

// INAZUMA
let openInazuma = document.querySelector('.regInazuma');
let closeInazuma = document.querySelector('.hideBtn3');
let popupInazuma = document.querySelector('.popupInazuma');
let blurInazuma = document.getElementById('regions');
let blur3 = document.getElementById('footer');
openInazuma.onclick = function() {
    popupInazuma.classList.add('active')
    blurInazuma.classList.add('active')
    blur3.classList.add('active')
}
closeInazuma.onclick = function() {
    popupInazuma.classList.remove('active')
    blurInazuma.classList.remove('active')
    blur3.classList.remove('active')
}

// SUMERU
let openSumeru = document.querySelector('.regSumeru');
let closeSumeru = document.querySelector('.hideBtn4');
let popupSumeru = document.querySelector('.popupSumeru');
let blurSumeru = document.getElementById('regions');
let blur4 = document.getElementById('footer');
openSumeru.onclick = function() {
    popupSumeru.classList.add('active')
    blurSumeru.classList.add('active')
    blur4.classList.add('active')
}
closeSumeru.onclick = function() {
    popupSumeru.classList.remove('active')
    blurSumeru.classList.remove('active')
    blur4.classList.remove('active')
}

// FONTAINE
let openFontaine = document.querySelector('.regFontaine');
let closeFontaine = document.querySelector('.hideBtn5');
let popupFontaine = document.querySelector('.popupFontaine');
let blurFontaine = document.getElementById('regions');
let blur5 = document.getElementById('footer');
openFontaine.onclick = function() {
    popupFontaine.classList.add('active')
    blurFontaine.classList.add('active')
    blur5.classList.add('active')
}
closeFontaine.onclick = function() {
    popupFontaine.classList.remove('active')
    blurFontaine.classList.remove('active')
    blur5.classList.remove('active')
}