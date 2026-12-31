// NAVBAR - AUDIO
const imageElement = document.getElementById('toggleImage');
const audioElement = document.getElementById('audioPlayer');

let isImage1 = true;

imageElement.addEventListener('click', () => {
    if (isImage1) {
        imageElement.src = 'logo/play.png';
        audioElement.pause();
    } else {
        imageElement.src = 'logo/pause.png';
        audioElement.play();
        // audioElement.currentTime = 0;
    }
    isImage1 = !isImage1;
});

// TYPING ANIMATION
let loreText  = new Typed('.genshinTitle', {
    strings :[
        'STEP INTO A VAST MAGICAL WORLD OF ADVENTURE!'
    ],
    typeSpeed : 200,
    backSpeed : 20,
    fadeOut : true,
    loop : true
})

// NAVIGATION BAR SECTIONS
function toggleSection(sectionId) {
    let section1 = document.getElementById('home');
    let section2 = document.getElementById('news');
    let section3 = document.getElementById('characters');
    let section4 = document.getElementById('enemies');
    let section5 = document.getElementById('lore');
    let section6 = document.getElementById('regions');
    let section7 = document.getElementById('gameplay');

    if (sectionId === 'section1') {
        let video = document.getElementById('homeVid');
        video.play();

        let audio = document.getElementById('audioPlayer');
        audio.play()

        section1.style.display = 'flex';
        section2.style.display = 'none';
        section3.style.display = 'none';
        section4.style.display = 'none';
        section5.style.display = 'none';
        section6.style.display = 'none';
        section7.style.display = 'none';
    } else if (sectionId === 'section2') {
        section1.style.display = 'none';
        section2.style.display = 'flex';
        section3.style.display = 'none';
        section4.style.display = 'none';
        section5.style.display = 'none';
        section6.style.display = 'none';
        section7.style.display = 'none';
    } else if (sectionId === 'section3') {
        section1.style.display = 'none';
        section2.style.display = 'none';
        section3.style.display = 'flex';
        section4.style.display = 'none';
        section5.style.display = 'none';
        section6.style.display = 'none';
        section7.style.display = 'none';
    } else if (sectionId === 'section4') {
        section1.style.display = 'none';
        section2.style.display = 'none';
        section3.style.display = 'none';
        section4.style.display = 'flex';
        section5.style.display = 'none';
        section6.style.display = 'none';
        section7.style.display = 'none';
    } else if (sectionId === 'section5') {
        section1.style.display = 'none';
        section2.style.display = 'none';
        section3.style.display = 'none';
        section4.style.display = 'none';
        section5.style.display = 'flex';
        section6.style.display = 'none';
        section7.style.display = 'none';
    } else if (sectionId === 'section6') {
        let video = document.getElementById('regionVid');
        video.currentTime = 0;
        video.play();

        section1.style.display = 'none';
        section2.style.display = 'none';
        section3.style.display = 'none';
        section4.style.display = 'none';
        section5.style.display = 'none';
        section6.style.display = 'flex';
        section7.style.display = 'none';
    } else if (sectionId === 'section7') {
        section1.style.display = 'none';
        section2.style.display = 'none';
        section3.style.display = 'none';
        section4.style.display = 'none';
        section5.style.display = 'none';
        section6.style.display = 'none';
        section7.style.display = 'flex';
    }
}

// SECTION - HOME

// HOME PAGE - VIDEO POPUP
document.getElementById('homePlayBtn').addEventListener('click', function() {
    document.getElementById('homeVideoPopup').style.display = 'block';
    document.getElementById('overlay').style.display = 'block';
    document.body.classList.add('no-scroll');
    document.getElementById('homeVideo').play();

    let audio = document.getElementById('audioPlayer');
    audio.pause()
});

document.getElementById('homeCloseBtn').addEventListener('click', function() {
    let video = document.getElementById('homeVideo');
    video.pause();
    video.currentTime = 0;
    document.getElementById('homeVideoPopup').style.display = 'none';
    document.getElementById('overlay').style.display = 'none';
    document.body.classList.remove('no-scroll');

    let audio = document.getElementById('audioPlayer');
    audio.play()
});

// HOME PAGE - NEWS CAROUSEL
document.addEventListener("DOMContentLoaded", function() {
    const cards = document.querySelectorAll(".cardNews");
    const prevBtn = document.getElementById("prevBtnNews");
    const nextBtn = document.getElementById("nextBtnNews");
    const counter = document.getElementById("counterNews");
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

// HOME PAGE - ENEMIES CAROUSEL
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
    setTimeout(showSlidesA, 3000); // Change image every 3 seconds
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
    setTimeout(showSlidesB, 4000); // Change image every 3 seconds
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
    setTimeout(showSlidesC, 5000); // Change image every 3 seconds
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
    setTimeout(showSlidesD, 4500); // Change image every 3 seconds
}

// SECTION - NEWS
// NEWS CAROUSEL
let slideIndex = 0;
showSlides();

function plusSlides(n) {
    showSlides(slideIndex += n);
}

function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides() {
    let slides = document.getElementsByClassName("mySlides");
    let dots = document.getElementsByClassName("dot");
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";  
    }
    slideIndex++;
    if (slideIndex > slides.length) {slideIndex = 1}
    for (let i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }
    slides[slideIndex-1].style.display = "block";  
    dots[slideIndex-1].className += " active";
    setTimeout(showSlides, 3000); // Change image every 3 seconds
}

// NEWS SECTIONS
function toggleNewsSection(newsSectionId) {
    let section1 = document.getElementById('newsLatest')
    let section2 = document.getElementById('newsNotice')
    let section3 = document.getElementById('newsUpdate')

    if (newsSectionId === 'section1') {
        section1.style.display = 'flex';
        section2.style.display = 'none';
        section3.style.display = 'none';
    } else if (newsSectionId === 'section2') {
        section1.style.display = 'none';
        section2.style.display = 'flex';
        section3.style.display = 'none';
    } else if (newsSectionId === 'section3') {
        section1.style.display = 'none';
        section2.style.display = 'none';
        section3.style.display = 'flex';
    }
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

// CHARACTER SLIDER
const wrapperUnknown = document.getElementById('wrapperUnknown');
const wrapperMondstadt = document.getElementById('wrapperMondstadt');
const wrapperLiyue = document.getElementById('wrapperLiyue');
const wrapperInazuma = document.getElementById('wrapperInazuma');
const wrapperSumeru = document.getElementById('wrapperSumeru');
const wrapperFontaine = document.getElementById('wrapperFontaine');
const wrapperOther = document.getElementById('wrapperOther');


let pressed = false;
let startX = 0;

// UNKNOWN TAB
wrapperUnknown.addEventListener('mousedown', function (e) {
  pressed = true
  startX = e.clientX
  this.style.cursor = 'grabbing'
})

wrapperUnknown.addEventListener('mouseleave', function (e) {
  pressed = false
})

window.addEventListener('mouseup', function (e) {
  pressed = false
  wrapperUnknown.style.cursor = 'grab'
})

wrapperUnknown.addEventListener('mousemove', function (e) {
  if(!pressed) {
    return
  }

  this.scrollLeft += startX - e.clientX
})

// MONDSTADT TAB
wrapperMondstadt.addEventListener('mousedown', function (e) {
    pressed = true
    startX = e.clientX
    this.style.cursor = 'grabbing'
})
  
  wrapperMondstadt.addEventListener('mouseleave', function (e) {
    pressed = false
})
  
  window.addEventListener('mouseup', function (e) {
    pressed = false
    wrapperMondstadt.style.cursor = 'grab'
})
  
  wrapperMondstadt.addEventListener('mousemove', function (e) {
    if(!pressed) {
      return
    }
  
    this.scrollLeft += startX - e.clientX
})

// LIYUE TAB
wrapperLiyue.addEventListener('mousedown', function (e) {
    pressed = true
    startX = e.clientX
    this.style.cursor = 'grabbing'
})
  
wrapperLiyue.addEventListener('mouseleave', function (e) {
    pressed = false
})
  
window.addEventListener('mouseup', function (e) {
    pressed = false
    wrapperLiyue.style.cursor = 'grab'
})
  
wrapperLiyue.addEventListener('mousemove', function (e) {
    if(!pressed) {
      return
    }
  
    this.scrollLeft += startX - e.clientX
})

// INAZUMA TAB
wrapperInazuma.addEventListener('mousedown', function (e) {
    pressed = true
    startX = e.clientX
    this.style.cursor = 'grabbing'
})
  
wrapperInazuma.addEventListener('mouseleave', function (e) {
    pressed = false
})
  
window.addEventListener('mouseup', function (e) {
    pressed = false
    wrapperInazuma.style.cursor = 'grab'
})
  
wrapperInazuma.addEventListener('mousemove', function (e) {
    if(!pressed) {
      return
    }
  
    this.scrollLeft += startX - e.clientX
})

// SUMERU TAB
wrapperSumeru.addEventListener('mousedown', function (e) {
    pressed = true
    startX = e.clientX
    this.style.cursor = 'grabbing'
})
  
wrapperSumeru.addEventListener('mouseleave', function (e) {
    pressed = false
})
  
window.addEventListener('mouseup', function (e) {
    pressed = false
    wrapperSumeru.style.cursor = 'grab'
})
  
wrapperSumeru.addEventListener('mousemove', function (e) {
    if(!pressed) {
      return
    }
  
    this.scrollLeft += startX - e.clientX
})

// FONTAINE TAB
wrapperFontaine.addEventListener('mousedown', function (e) {
    pressed = true
    startX = e.clientX
    this.style.cursor = 'grabbing'
})
  
wrapperFontaine.addEventListener('mouseleave', function (e) {
    pressed = false
})
  
window.addEventListener('mouseup', function (e) {
    pressed = false
    wrapperFontaine.style.cursor = 'grab'
})
  
wrapperFontaine.addEventListener('mousemove', function (e) {
    if(!pressed) {
      return
    }
  
    this.scrollLeft += startX - e.clientX
})

// OTHER TAB
wrapperOther.addEventListener('mousedown', function (e) {
    pressed = true
    startX = e.clientX
    this.style.cursor = 'grabbing'
})
  
wrapperOther.addEventListener('mouseleave', function (e) {
    pressed = false
})
  
window.addEventListener('mouseup', function (e) {
    pressed = false
    wrapperOther.style.cursor = 'grab'
})
  
wrapperOther.addEventListener('mousemove', function (e) {
    if(!pressed) {
      return
    }
  
    this.scrollLeft += startX - e.clientX
})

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
    const cardsPerPage = 4;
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
    const cardsPerPage = 4;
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

// SECTION - LORE
// LORE SECTIONS
function toggleLoreSection(loreSectionId) {
    let section1 = document.getElementById('loreMondstadt')
    let section2 = document.getElementById('loreLiyue')
    let section3 = document.getElementById('loreInazuma')
    let section4 = document.getElementById('loreSumeru')
    let section5 = document.getElementById('loreFontaine')
    let section6 = document.getElementById('loreSnezhnaya')
    let section7 = document.getElementById('loreOther')

    if (loreSectionId === 'section1') {
        section1.style.display = 'block';
        section2.style.display = 'none';
        section3.style.display = 'none';
        section4.style.display = 'none';
        section5.style.display = 'none';
        section6.style.display = 'none';
        section7.style.display = 'none';
    } else if (loreSectionId === 'section2') {
        section1.style.display = 'none';
        section2.style.display = 'block';
        section3.style.display = 'none';
        section4.style.display = 'none';
        section5.style.display = 'none';
        section6.style.display = 'none';
        section7.style.display = 'none';
    } else if (loreSectionId === 'section3') {
        section1.style.display = 'none';
        section2.style.display = 'none';
        section3.style.display = 'block';
        section4.style.display = 'none';
        section5.style.display = 'none';
        section6.style.display = 'none';
        section7.style.display = 'none';
    } else if (loreSectionId === 'section4') {
        section1.style.display = 'none';
        section2.style.display = 'none';
        section3.style.display = 'none';
        section4.style.display = 'block';
        section5.style.display = 'none';
        section6.style.display = 'none';
        section7.style.display = 'none';
    } else if (loreSectionId === 'section5') {
        section1.style.display = 'none';
        section2.style.display = 'none';
        section3.style.display = 'none';
        section4.style.display = 'none';
        section5.style.display = 'block';
        section6.style.display = 'none';
        section7.style.display = 'none';
    } else if (loreSectionId === 'section6') {
        section1.style.display = 'none';
        section2.style.display = 'none';
        section3.style.display = 'none';
        section4.style.display = 'none';
        section5.style.display = 'none';
        section6.style.display = 'block';
        section7.style.display = 'none';
    } else if (loreSectionId === 'section7') {
        section1.style.display = 'none';
        section2.style.display = 'none';
        section3.style.display = 'none';
        section4.style.display = 'none';
        section5.style.display = 'none';
        section6.style.display = 'none';
        section7.style.display = 'block';
    }
}

// LORE SLIDES
// MONDSTADT
let loreCurrentSlideMond = 0;

function showSlideLoreMond(indexMond) {
    const loreSlidesMond = document.querySelectorAll('.loreSlideMond');
    if (indexMond >= loreSlidesMond.length) {
        loreCurrentSlideMond = 0;
    } else if (indexMond < 0) {
        loreCurrentSlideMond = loreSlidesMond.length - 1;
    } else {
        loreCurrentSlideMond = indexMond;
    }

    const offsetMond = -loreCurrentSlideMond * 100;
    document.querySelector('.loreSlidesMond').style.transform = `translateX(${offsetMond}%)`;
}

function nextSlideMond() {
    showSlideLoreMond(loreCurrentSlideMond + 1);
}

function prevSlideMond() {
    showSlideLoreMond(loreCurrentSlideMond - 1);
}

showSlideLoreMond(loreCurrentSlideMond);

// LIYUE
let loreCurrentSlideLiyue = 0;

function showSlideLoreLiyue(indexLiyue) {
    const loreSlidesLiyue = document.querySelectorAll('.loreSlideLiyue');
    if (indexLiyue >= loreSlidesLiyue.length) {
        loreCurrentSlideLiyue = 0;
    } else if (indexLiyue < 0) {
        loreCurrentSlideLiyue = loreSlidesLiyue.length - 1;
    } else {
        loreCurrentSlideLiyue = indexLiyue;
    }

    const offsetLiyue = -loreCurrentSlideLiyue * 100;
    document.querySelector('.loreSlidesLiyue').style.transform = `translateX(${offsetLiyue}%)`;
}

function nextSlideLiyue() {
    showSlideLoreLiyue(loreCurrentSlideLiyue + 1);
}

function prevSlideLiyue() {
    showSlideLoreLiyue(loreCurrentSlideLiyue - 1);
}

showSlideLoreLiyue(loreCurrentSlideLiyue);

// INAZUMA
let loreCurrentSlideIna = 0;

function showSlideLoreIna(indexIna) {
    const loreSlidesIna = document.querySelectorAll('.loreSlideIna');
    if (indexIna >= loreSlidesIna.length) {
        loreCurrentSlideIna = 0;
    } else if (indexIna < 0) {
        loreCurrentSlideIna = loreSlidesIna.length - 1;
    } else {
        loreCurrentSlideIna = indexIna;
    }

    const offsetIna = -loreCurrentSlideIna * 100;
    document.querySelector('.loreSlidesIna').style.transform = `translateX(${offsetIna}%)`;
}

function nextSlideIna() {
    showSlideLoreIna(loreCurrentSlideIna + 1);
}

function prevSlideIna() {
    showSlideLoreIna(loreCurrentSlideIna - 1);
}

showSlideLoreIna(loreCurrentSlideIna);

// SUMERU
let loreCurrentSlideSum = 0;

function showSlideLoreSum(indexSum) {
    const loreSlidesSum = document.querySelectorAll('.loreSlideSum');
    if (indexSum >= loreSlidesSum.length) {
        loreCurrentSlideSum = 0;
    } else if (indexSum < 0) {
        loreCurrentSlideSum = loreSlidesSum.length - 1;
    } else {
        loreCurrentSlideSum = indexSum;
    }

    const offsetSum = -loreCurrentSlideSum * 100;
    document.querySelector('.loreSlidesSum').style.transform = `translateX(${offsetSum}%)`;
}

function nextSlideSum() {
    showSlideLoreSum(loreCurrentSlideSum + 1);
}

function prevSlideSum() {
    showSlideLoreSum(loreCurrentSlideSum - 1);
}

showSlideLoreSum(loreCurrentSlideSum);

// OTHER
let loreCurrentSlideOther = 0;

function showSlideLoreOther(indexOther) {
    const loreSlidesOther = document.querySelectorAll('.loreSlideOther');
    if (indexOther >= loreSlidesOther.length) {
        loreCurrentSlideOther = 0;
    } else if (indexOther < 0) {
        loreCurrentSlideOther = loreSlidesOther.length - 1;
    } else {
        loreCurrentSlideOther = indexOther;
    }

    const offsetOther = -loreCurrentSlideOther * 100;
    document.querySelector('.loreSlidesOther').style.transform = `translateX(${offsetOther}%)`;
}

function nextSlideOther() {
    showSlideLoreOther(loreCurrentSlideOther + 1);
}

function prevSlideOther() {
    showSlideLoreOther(loreCurrentSlideOther - 1);
}

showSlideLoreOther(loreCurrentSlideOther);

// SECTION - REGIONS
const trackReg = document.getElementById("regionsGallery");

window.onmousedown = (e) => {
    trackReg.dataset.mouseDownAt = e.clientX;
};

window.onmouseup = () => {
    trackReg.dataset.mouseDownAt = "0";  
    trackReg.dataset.prevPercentage = trackReg.dataset.percentage || "0";
};

window.onmousemove = (e) => {
    if (trackReg.dataset.mouseDownAt === "0") return;
    
    const mouseDelta = parseFloat(trackReg.dataset.mouseDownAt) - e.clientX,
        maxDelta = window.innerWidth / 2;
    
    const percentage = (mouseDelta / maxDelta) * -100,
        nextPercentageUnconstrained = parseFloat(trackReg.dataset.prevPercentage) + percentage,
        nextPercentage = Math.min(Math.max(nextPercentageUnconstrained, -100), 0);
    
    trackReg.dataset.percentage = nextPercentage;
    
    trackReg.animate({
        transform: `translate(${nextPercentage}%, -50%)`
    }, { duration: 1200, fill: "forwards" });
    
    for (const image of trackReg.getElementsByClassName("image")) {
        image.animate({
        objectPosition: `${100 + nextPercentage}% center`
        }, { duration: 1200, fill: "forwards" });
    }
};

// SECTION - REGIONS - POPUP
// MONDSTADT
let openMondstadt = document.querySelector('.regMondstadt');
let closeMondstadt = document.querySelector('.hideBtn1');
let popupMondstadt = document.querySelector('.popupMondstadt');
let blurMondstadt = document.getElementById('regions');
let blur1 = document.getElementById('footer');
openMondstadt.onclick = function() {
    popupMondstadt.classList.add('active');
    blurMondstadt.classList.add('active');
    blur1.classList.add('active');
    document.body.classList.add('no-scroll');
}
closeMondstadt.onclick = function() {
    popupMondstadt.classList.remove('active');
    blurMondstadt.classList.remove('active');
    blur1.classList.remove('active');
    document.body.classList.remove('no-scroll');
}

// LIYUE
let openLiyue = document.querySelector('.regLiyue');
let closeLiyue = document.querySelector('.hideBtn2');
let popupLiyue = document.querySelector('.popupLiyue');
let blurLiyue = document.getElementById('regions');
let blur2 = document.getElementById('footer');
openLiyue.onclick = function() {
    popupLiyue.classList.add('active');
    blurLiyue.classList.add('active');
    blur2.classList.add('active');
    document.body.classList.add('no-scroll');
}
closeLiyue.onclick = function() {
    popupLiyue.classList.remove('active');
    blurLiyue.classList.remove('active');
    blur2.classList.remove('active');
    document.body.classList.remove('no-scroll');
}

// INAZUMA
let openInazuma = document.querySelector('.regInazuma');
let closeInazuma = document.querySelector('.hideBtn3');
let popupInazuma = document.querySelector('.popupInazuma');
let blurInazuma = document.getElementById('regions');
let blur3 = document.getElementById('footer');
openInazuma.onclick = function() {
    popupInazuma.classList.add('active');
    blurInazuma.classList.add('active');
    blur3.classList.add('active');
    document.body.classList.add('no-scroll');
}
closeInazuma.onclick = function() {
    popupInazuma.classList.remove('active');
    blurInazuma.classList.remove('active');
    blur3.classList.remove('active');
    document.body.classList.remove('no-scroll');
}

// SUMERU
let openSumeru = document.querySelector('.regSumeru');
let closeSumeru = document.querySelector('.hideBtn4');
let popupSumeru = document.querySelector('.popupSumeru');
let blurSumeru = document.getElementById('regions');
let blur4 = document.getElementById('footer');
openSumeru.onclick = function() {
    popupSumeru.classList.add('active');
    blurSumeru.classList.add('active');
    blur4.classList.add('active');
    document.body.classList.add('no-scroll');
}
closeSumeru.onclick = function() {
    popupSumeru.classList.remove('active');
    blurSumeru.classList.remove('active');
    blur4.classList.remove('active');
    document.body.classList.remove('no-scroll');
}

// FONTAINE
let openFontaine = document.querySelector('.regFontaine');
let closeFontaine = document.querySelector('.hideBtn5');
let popupFontaine = document.querySelector('.popupFontaine');
let blurFontaine = document.getElementById('regions');
let blur5 = document.getElementById('footer');
openFontaine.onclick = function() {
    popupFontaine.classList.add('active');
    blurFontaine.classList.add('active');
    blur5.classList.add('active');
}
closeFontaine.onclick = function() {
    popupFontaine.classList.remove('active');
    blurFontaine.classList.remove('active');
    blur5.classList.remove('active');
    document.body.classList.remove('no-scroll');
}

// REGION - BACK TO TOP
document.getElementById('backToTopBtn1').addEventListener('click', function(event) {
    event.preventDefault();
    document.querySelector('.popupMondstadt .content').scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

document.getElementById('backToTopBtn2').addEventListener('click', function(event) {
    event.preventDefault();
    document.querySelector('.popupLiyue .content').scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

document.getElementById('backToTopBtn3').addEventListener('click', function(event) {
    event.preventDefault();
    document.querySelector('.popupInazuma .content').scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

document.getElementById('backToTopBtn4').addEventListener('click', function(event) {
    event.preventDefault();
    document.querySelector('.popupSumeru .content').scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

document.getElementById('backToTopBtn5').addEventListener('click', function(event) {
    event.preventDefault();
    document.querySelector('.popupFontaine .content').scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// SECTION - GAMEPLAY
document.addEventListener("DOMContentLoaded", function() {
    const boxes = document.querySelectorAll('.cardBox');
    let currentBoxIndex = 0;

    document.getElementById('gameNextBtn').addEventListener('click', function() {
        boxes[currentBoxIndex].classList.remove('visible');
        currentBoxIndex = (currentBoxIndex + 1) % boxes.length;
        boxes[currentBoxIndex].classList.add('visible');
    });

    document.getElementById('gamePrevBtn').addEventListener('click', function() {
        boxes[currentBoxIndex].classList.remove('visible');
        currentBoxIndex = (currentBoxIndex - 1 + boxes.length) % boxes.length;
        boxes[currentBoxIndex].classList.add('visible');
    });
});

let items = document.querySelectorAll('.item');
console.log(items);
items.forEach(item => {
    item.addEventListener('mousemove', (e) => {
        let positionPx = e.x - item.getBoundingClientRect().left;
        let positionX = (positionPx / item.offsetWidth) * 100;
        console.log(positionX, positionPx);

        let positionPy = e.y - item.getBoundingClientRect().top;
        let positionY = (positionPy / item.offsetHeight) * 100;

        // Reduce the rotation degree by decreasing the multipliers
        item.style.setProperty('--rX', (0.2) * (50 - positionY) + 'deg'); // Adjusted multiplier
        item.style.setProperty('--rY', -(0.2) * (50 - positionX) + 'deg'); // Adjusted multiplier
    })
    item.addEventListener('mouseout', () => {
        item.style.setProperty('--rX', '0deg');
        item.style.setProperty('--rY', '0deg');
    })
})
