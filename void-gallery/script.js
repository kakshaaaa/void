// Loading Sequence Data
const loaderText = document.getElementById('loader-text');
const progressFill = document.querySelector('.progress-fill');
const loader = document.getElementById('loader');
const entryOverlay = document.getElementById('entry-overlay');
const entryBtn = document.getElementById('entry-btn');

const messages = [
    "INITIALISING BREACH...",
    "ACCESSING GOYA.BLACK...",
    "DECRYPTING SUBCONSCIOUS...",
    "BYPASSING MORALITY FILTERS...",
    "VOID ESTABLISHED."
];

let msgIndex = 0;
let progress = 0;

const runLoader = () => {
    const interval = setInterval(() => {
        progress += Math.random() * 5;
        if (progress > 100) progress = 100;
        
        progressFill.style.width = progress + '%';
        
        if (progress % 20 < 1 && msgIndex < messages.length - 1) {
            msgIndex++;
            loaderText.innerText = messages[msgIndex];
            loaderText.setAttribute('data-text', messages[msgIndex]);
        }
        
        if (progress === 100) {
            clearInterval(interval);
            setTimeout(() => {
                loader.style.opacity = '0';
                setTimeout(() => {
                    loader.style.display = 'none';
                    entryOverlay.style.display = 'flex';
                }, 500);
            }, 1000);
        }
    }, 100);
};

// Start Loader on Page Load
window.addEventListener('load', runLoader);

// Ambient Audio (Low Drone)
const audio = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-17.mp3'); // Temporary atmospheric track
audio.loop = true;
audio.volume = 0.3;

entryBtn.addEventListener('click', () => {
    entryOverlay.style.opacity = '0';
    setTimeout(() => {
        entryOverlay.style.display = 'none';
        document.body.classList.add('loaded');
        audio.play().catch(e => console.log("Audio play blocked", e));
    }, 500);
});

// Artwork Data
const artData = {
    saturn: {
        title: "Saturn Devouring His Son",
        meta: "Francisco Goya | 1819–1823",
        desc: "Painted directly onto the walls of Goya's home during a period of profound mental and physical decline. It depicts the Titan Cronus consuming his offspring in a desperate attempt to thwart a prophecy. This is not art meant for public eyes; it is a raw, terrifying exploration of madness, the fear of time, and the cannibalistic nature of power."
    },
    nightmare: {
        title: "The Nightmare",
        meta: "Henry Fuseli | 1781",
        desc: "A woman lies in a deep, tormented sleep while a grotesque incubus—the personification of sleep paralysis—sits atop her chest. Fuseli was one of the first artists to attempt to visualize the internal horrors of the subconscious, capturing the moment where dreams bleed into reality."
    },
    pope: {
        title: "The Screaming Pope",
        meta: "Francis Bacon | 1953",
        desc: "A reinterpretation of Velázquez’s portrait of Pope Innocent X, Bacon transforms the religious figure into a trapped, howling entity. The vertical lines resemble a cage, capturing a moment of pure existential dread and the silent 'scream' of human existence in the aftermath of global war."
    },
    dante: {
        title: "Dante and Virgil in Hell",
        meta: "William-Adolphe Bouguereau | 1850",
        desc: "A savage, animalistic fight between damned souls in the Eighth Circle of Hell. The terrifying anatomical precision highlights the sheer brutality and desperation of eternal suffering, as Dante and Virgil watch in horror from the shadows."
    },
    war: {
        title: "The Face of War",
        meta: "Salvador Dalí | 1940",
        desc: "Painted during the horrors of WWII, Dalí depicts a withered face with skulls within its eyes and mouth, which themselves contain more skulls. It represents the infinite, self-consuming cycle of war and the realization that death is the only victor in human conflict."
    },
    marsyas: {
        title: "The Flayed Marsyas",
        meta: "Titian | c. 1570–1576",
        desc: "Titian's final masterpiece depicts the satyr Marsyas being skinned alive as punishment for challenging a god. The loose, almost chaotic brushwork reflects the agonizing pain and the grim reality of divine cruelty, blurring the line between masterpiece and crime scene."
    }
};

const flashlight = document.getElementById('flashlight');
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalMeta = document.getElementById('modalMeta');
const modalDesc = document.getElementById('modalDesc');
const modalClose = document.getElementById('modalClose');

document.addEventListener('mousemove', (e) => {
    flashlight.style.left = e.clientX + 'px';
    flashlight.style.top = e.clientY + 'px';
});

// Parallax & Hover Interactions
document.querySelectorAll('.art-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        
        card.querySelector('.art-image').style.transform = `scale(1.1) translate(${x * 20}px, ${y * 20}px)`;
    });

    card.addEventListener('mouseenter', () => {
        flashlight.style.width = '600px';
        flashlight.style.height = '600px';
        flashlight.style.background = 'radial-gradient(circle, rgba(200, 0, 0, 0.4) 0%, rgba(0,0,0,0) 70%)';
        flashlight.classList.add('flicker');
    });
    
    card.addEventListener('mouseleave', () => {
        flashlight.style.width = '400px';
        flashlight.style.height = '400px';
        flashlight.style.background = 'radial-gradient(circle, rgba(139, 0, 0, 0.3) 0%, rgba(0,0,0,0) 70%)';
        flashlight.classList.remove('flicker');
        card.querySelector('.art-image').style.transform = `scale(1) translate(0, 0)`;
    });

    card.addEventListener('click', () => {
        const id = card.id;
        const data = artData[id];
        
        modalImg.src = card.querySelector('img').src;
        modalTitle.innerText = data.title;
        modalMeta.innerText = data.meta;
        modalDesc.innerText = data.desc;
        
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });
});

modalClose.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

window.onclick = (event) => {
    if (event.target == modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
};

// Log a cryptic message to the console
console.log("%cVOID ARCHIVE ACCESS GRANTED", "color: #8b0000; font-family: serif; font-size: 20px; font-weight: bold;");
console.log("%cDo not look too closely at the abyss.", "color: #555; font-style: italic;");

// --- BLOOD SPLATTER ENGINE ---
const splatterContainer = document.querySelector('.blood-splatter-container');
const splatterPaths = [
    "M50,50 Q60,10 70,50 T90,50 T70,90 T50,70 T10,50 T50,50",
    "M20,50 C20,20 80,20 80,50 C80,80 20,80 20,50 M30,40 Q40,30 50,40 T70,40",
    "M10,30 Q30,10 50,30 T90,30 L80,70 Q50,90 20,70 Z",
    "M40,10 Q50,0 60,10 L90,40 Q100,50 90,60 L60,90 Q50,100 40,90 L10,60 Q0,50 10,40 Z",
    "M50,20 L60,40 L80,40 L65,55 L70,75 L50,65 L30,75 L35,55 L20,40 L40,40 Z" // Jagged star-like splatter
];

function spawnSplatter(x, y, sizeMultiplier = 1) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    
    const size = (Math.random() * 150 + 50) * sizeMultiplier;
    const rotation = Math.random() * 360;
    const pathIndex = Math.floor(Math.random() * splatterPaths.length);
    
    svg.setAttribute("viewBox", "0 0 100 100");
    svg.classList.add('splatter');
    svg.style.width = `${size}px`;
    svg.style.height = `${size}px`;
    svg.style.left = `${x || Math.random() * 100}%`;
    svg.style.top = `${y || Math.random() * 100}%`;
    svg.style.transform = `translate(-50%, -50%) rotate(${rotation}deg)`;
    svg.style.opacity = Math.random() * 0.4 + 0.1;
    
    path.setAttribute("d", splatterPaths[pathIndex]);
    svg.appendChild(path);
    
    // Randomly add a drip
    if (Math.random() > 0.7) {
        const drip = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        drip.setAttribute("x", "48");
        drip.setAttribute("y", "50");
        drip.setAttribute("width", "4");
        drip.setAttribute("height", Math.random() * 50 + 20);
        drip.setAttribute("rx", "2");
        drip.classList.add('drip');
        drip.style.animationDelay = `${Math.random() * 5}s`;
        svg.appendChild(drip);
    }
    
    splatterContainer.appendChild(svg);
}

// Initial splatters
for (let i = 0; i < 15; i++) {
    spawnSplatter();
}

// Add splatter on click for impact
document.addEventListener('mousedown', (e) => {
    if (document.body.classList.contains('loaded')) {
        spawnSplatter((e.clientX / window.innerWidth) * 100, (e.clientY / window.innerHeight) * 100, 0.5);
    }
});
// --- WHISPER SYSTEM ---
const whisperContainer = document.querySelector('.whisper-container');
const crypticMessages = [
    "IT'S COLD HERE",
    "THE ABYSS WATCHES",
    "DO NOT LOOK BACK",
    "THEY ARE SCREAMING",
    "BLOOD IS THE PRICE",
    "VOID CONSUMES ALL",
    "STAY FOREVER",
    "CAN YOU FEEL THEM?",
    "EYES IN THE DARK"
];

function spawnWhisper() {
    if (!document.body.classList.contains('loaded')) return;
    
    const whisper = document.createElement('div');
    whisper.classList.add('whisper');
    whisper.innerText = crypticMessages[Math.floor(Math.random() * crypticMessages.length)];
    
    whisper.style.left = `${Math.random() * 80 + 10}%`;
    whisper.style.top = `${Math.random() * 80 + 10}%`;
    
    whisperContainer.appendChild(whisper);
    
    // Fade In
    setTimeout(() => {
        whisper.style.opacity = Math.random() * 0.15 + 0.05;
    }, 100);
    
    // Fade Out and Remove
    setTimeout(() => {
        whisper.style.opacity = '0';
        setTimeout(() => {
            whisper.remove();
        }, 2000);
    }, 4000 + Math.random() * 3000);
}

// Spawn whispers periodically
setInterval(spawnWhisper, 5000);
