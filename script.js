let starsContainer, heartsContainer, accessScreen, mainContent, extraContent, finalContent, newEmotionalContent, trueFinalContent, lastMessageContent;
let passwordInput, errorMessage, nextBtn, toFinalBtn, toNewEmotionalBtn, toTrueFinalBtn, toLastBtn;
let emotionalMsgElem, finalMsgElem, newEmotionalMsgElem, trueFinalMsgElem, lastMsgElem, finalHeart, loginBtn;

// Background music setup - using the exact relative filename
const bgMusic = new Audio('WhatsApp Audio 2026-03-02 at 12.26.09 AM.mpeg');
bgMusic.loop = true;

// Helper to safely get elements and log errors for debugging deployment issues
function getEl(id) {
    const el = document.getElementById(id);
    if (!el) console.warn(`Element with ID "${id}" was not found in the DOM.`);
    return el;
}

function createStars() {
    const starCount = 120;
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        const size = Math.random() * 2.5 + 1;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = 1.5 + Math.random() * 3;
        const delay = Math.random() * 5;

        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${x}%`;
        star.style.top = `${y}%`;
        star.style.setProperty('--duration', `${duration}s`);
        star.style.animationDelay = `${delay}s`;
        
        starsContainer.appendChild(star);
    }
}

function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    const heartIcons = ['❤️', '💖', '✨', '💕', '🌸', '🌹'];
    heart.innerHTML = heartIcons[Math.floor(Math.random() * heartIcons.length)];
    
    const x = Math.random() * 100;
    const size = Math.random() * (window.innerWidth < 480 ? 15 : 25) + 20;
    const duration = 5 + Math.random() * 7;
    
    heart.style.left = `${x}%`;
    heart.style.fontSize = `${size}px`;
    heart.style.setProperty('--duration', `${duration}s`);
    heart.style.zIndex = Math.random() > 0.5 ? '11' : '0'; 
    
    heartsContainer.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

function typeWriter(element, text, speed = 80, callback) {
    element.innerHTML = "";
    const textArray = Array.from(text);
    let i = 0;
    
    function type() {
        if (i < textArray.length) {
            // Check for emoji or special characters to preserve them
            element.innerHTML += textArray[i];
            i++;
            setTimeout(type, speed);
        } else {
            element.classList.add('pulse');
            if (callback) callback();
        }
    }
    
    type();
}

function checkPassword() {
    if (!passwordInput) return;
    const val = passwordInput.value.trim();
    if (!val) return;

    console.log("Checking password attempt...");

    // Normalize: remove extra spaces, allow / - or . as separators
    const normalized = val.replace(/[-\.]/g, '/');
    const parts = normalized.split('/');
    
    let day, month, year;

    if (parts.length < 3) {
        // Fallback for formats like 06062007 to ensure the button "works" even if they forget separators
        if (val.length === 8 && /^\d+$/.test(val)) {
            day = parseInt(val.substring(0, 2));
            month = parseInt(val.substring(2, 4));
            year = parseInt(val.substring(4, 8));
        } else if (val.length === 7 && /^\d+$/.test(val)) {
             day = parseInt(val.substring(0, 1));
             month = parseInt(val.substring(1, 3));
             year = parseInt(val.substring(3, 7));
        } else {
            if (errorMessage) errorMessage.textContent = "انتي كاتبه غلط يا قلبي (مثال: 6/6/2007)";
            triggerError();
            return;
        }
    } else {
        day = parseInt(parts[0]);
        month = parseInt(parts[1]);
        year = parseInt(parts[2]);
    }

    if (day === 6 && month === 6 && year === 2007) {
        console.log("Password correct. Unlocking...");
        unlockSite();
    } else {
        console.log("Password incorrect.");
        let msg = "انتي كاتبه غلط: ";
        if (day !== 6) msg = "اليوم مش صحيح";
        else if (month !== 6) msg = "الشهر مش صحيح";
        else if (year !== 2007) msg = "السنة مش صحيحة";
        
        errorMessage.textContent = msg;
        triggerError();
    }
}

function triggerError() {
    passwordInput.classList.add('error');
    setTimeout(() => passwordInput.classList.remove('error'), 500);
}

function updatePagination(step) {
    const dots = document.querySelectorAll('.step-dot');
    dots.forEach((dot, index) => {
        const dotStep = index + 1;
        if (dotStep < step) {
            dot.classList.add('completed');
            dot.classList.remove('active');
        } else if (dotStep === step) {
            dot.classList.add('active');
            dot.classList.remove('completed');
        } else {
            dot.classList.remove('active', 'completed');
        }
    });
}

function unlockSite() {
    // Start playing background music on first successful interaction
    bgMusic.play().catch(err => console.log("Audio playback waiting for user interaction:", err));
    
    accessScreen.classList.remove('active');
    accessScreen.classList.add('hidden');
    
    setTimeout(() => {
        mainContent.classList.remove('hidden');
        mainContent.classList.add('active');
        updatePagination(2);
        
        setTimeout(() => {
            const welcomeText = document.querySelector('.welcome-text');
            typeWriter(welcomeText, "اهلا بك يا ريم: بحبك❤️❤️❤️", 100, () => {
                nextBtn.classList.add('visible');
            });
        }, 600);
    }, 800);
}

function showThirdPage() {
    mainContent.classList.remove('active');
    mainContent.classList.add('hidden');
    
    setTimeout(() => {
        extraContent.classList.remove('hidden');
        extraContent.classList.add('active');
        updatePagination(3);

        const msg = "ريم… أنا حاسس إنك زعلانة ومضايقة حتى لو مش بتقولي السبب. يمكن أنا مش عارف إيه اللي وجع قلبك، بس عارف إنك تستاهلي تبقي مرتاحة ومطمنة دايمًا.";
        
        setTimeout(() => {
            typeWriter(emotionalMsgElem, msg, 60, () => {
                toFinalBtn.classList.add('visible');
            });
        }, 500);
    }, 600);
}

function showFinalPage() {
    extraContent.classList.remove('active');
    extraContent.classList.add('hidden');
    
    setTimeout(() => {
        finalContent.classList.remove('hidden');
        finalContent.classList.add('active');
        updatePagination(4);

        const msg = "ولو الدنيا جايه عليكي ف والله جايه علينا كلنا وادينا ماشيين وبنعافر ونحاول يمكن نوصل لحاجه . وعاوز اقولك اني ارتحتلك جدا جدا جدا";
        
        setTimeout(() => {
            typeWriter(finalMsgElem, msg, 60, () => {
                toNewEmotionalBtn.classList.add('visible');
            });
        }, 500);
    }, 600);
}

function showNewEmotionalPage() {
    finalContent.classList.remove('active');
    finalContent.classList.add('hidden');
    
    setTimeout(() => {
        newEmotionalContent.classList.remove('hidden');
        newEmotionalContent.classList.add('active');
        updatePagination(5);

        const msg = "عاوزك متكتميش الزعل جواكي لان والله اكتر حاجه هتتعبك هي الزعل وكسره النفس ومتفكريش في بكره خالص ايا كانت اي الظروف خالليكي عارفه ان انتي قدها وتقدري تعملي اي حاجه";
        
        setTimeout(() => {
            typeWriter(newEmotionalMsgElem, msg, 60, () => {
                toTrueFinalBtn.classList.add('visible');
            });
        }, 500);
    }, 600);
}

function showTrueFinalPage() {
    newEmotionalContent.classList.remove('active');
    newEmotionalContent.classList.add('hidden');
    
    setTimeout(() => {
        trueFinalContent.classList.remove('hidden');
        trueFinalContent.classList.add('active');
        updatePagination(6);

        const msg = "احنا اه عارفين بعض بقالنا كام يوم بس للعلم انتي اول بنت اكلمها وانتي عارفه احنا بنتكلم لي كويس اوي بس انا ارتحتلك جدا مش عارف ازاي بس بحبك ❤️❤️❤️";
        
        setTimeout(() => {
            typeWriter(trueFinalMsgElem, msg, 60, () => {
                finalHeart.classList.remove('hidden');
                finalHeart.classList.add('visible');
                finalHeart.classList.add('pulse');
                toLastBtn.classList.add('visible');
            });
        }, 500);
    }, 600);
}

function showLastPage() {
    trueFinalContent.classList.remove('active');
    trueFinalContent.classList.add('hidden');
    
    setTimeout(() => {
        lastMessageContent.classList.remove('hidden');
        lastMessageContent.classList.add('active');
        updatePagination(7);

        const msg = "وفي النهايه حبيت اقولك أسف لو كنت دايقتك وطولت عيكي بس دا اللي اقدر اعمله ❤️ وعاوز اقولك متزعليش القمر اللي زيك ميستحقش يزعل لاي سبب ايا كان هو اي يا مزه \n\n بحبك يا بت ❤️";
        
        setTimeout(() => {
            typeWriter(lastMsgElem, msg, 60);
        }, 500);
    }, 600);
}

function init() {
    console.log("Initializing application...");
    // Select all elements and verify they exist
    starsContainer = getEl('stars-container');
    heartsContainer = getEl('hearts-container');
    accessScreen = getEl('access-screen');
    mainContent = getEl('main-content');
    extraContent = getEl('extra-content');
    finalContent = getEl('final-content');
    newEmotionalContent = getEl('new-emotional-content');
    trueFinalContent = getEl('true-final-content');
    lastMessageContent = getEl('last-message-content');
    passwordInput = getEl('password-input');
    errorMessage = getEl('error-message');
    nextBtn = getEl('next-page-btn');
    toFinalBtn = getEl('to-final-btn');
    toNewEmotionalBtn = getEl('to-new-emotional-btn');
    toTrueFinalBtn = getEl('to-true-final-btn');
    toLastBtn = getEl('to-last-btn');
    emotionalMsgElem = getEl('emotional-msg');
    finalMsgElem = getEl('final-msg');
    newEmotionalMsgElem = getEl('new-emotional-msg');
    trueFinalMsgElem = getEl('true-final-msg');
    lastMsgElem = getEl('last-msg');
    finalHeart = getEl('final-heart');
    loginBtn = getEl('login-btn');

    createStars();
    setInterval(createHeart, 1000);

    // Attach event listeners with logging for debugging
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            console.log("Login button clicked");
            checkPassword();
        });
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            console.log("Next page button clicked");
            showThirdPage();
        });
    }
    if (toFinalBtn) toFinalBtn.addEventListener('click', showFinalPage);
    if (toNewEmotionalBtn) toNewEmotionalBtn.addEventListener('click', showNewEmotionalPage);
    if (toTrueFinalBtn) toTrueFinalBtn.addEventListener('click', showTrueFinalPage);
    if (toLastBtn) toLastBtn.addEventListener('click', showLastPage);

    if (passwordInput) {
        passwordInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                checkPassword();
            }
        });
        // Handle focus
        setTimeout(() => passwordInput.focus(), 1000);
    }
    
    console.log("Initialization complete.");
}

// Ensure DOM is fully loaded before running script
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}