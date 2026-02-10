// YouTube Player o'zgaruvchisi
let player;
let musicStarted = false;

// YouTube IFrame API tayyor bo'lganda
function onYouTubeIframeAPIReady() {
    player = new YT.Player('youtube-player', {
        videoId: 'tY5OCDLvvhw', // Video ID ni shu yerda ham ko'rsating
        playerVars: {
            'autoplay': 0,        // Avtomatik boshlanmasin
            'controls': 0,        // Kontrol tugmalari ko'rinmasin
            'rel': 0,             // Oxirida boshqa videolar ko'rsatmasin
            'modestbranding': 1,  // YouTube logosi kichikroq
            'loop': 0,            // Takrorlanmasin
            'fs': 0,              // Fullscreen tugmasi yo'q
            'iv_load_policy': 3   // Annotatsiyalar yo'q
        },
        events: {
            'onReady': onPlayerReady,
            'onStateChange': onPlayerStateChange
        }
    });
}

function onPlayerReady(event) {
    console.log('YouTube player tayyor!');
    // Ovoz hajmini 75% qilib o'rnatish
    event.target.setVolume(75);
    console.log('Ovoz hajmi 75% ga o\'rnatildi');
}

// Video holati o'zgarganda (ijro, pauza, tugadi)
function onPlayerStateChange(event) {
    if (event.data == YT.PlayerState.PLAYING) {
        console.log('Video ijro bo\'lmoqda');
    } else if (event.data == YT.PlayerState.ENDED) {
        console.log('Video tugadi');
    }
}

// DOM elementlar
const envelope = document.querySelector('.envelope');
const heartSeal = document.querySelector('.heart-seal');
const cardInner = document.querySelector('.card-inner');
const playMusicBtn = document.getElementById('play-music-btn');

let timeoutId;

// Envelope hover effects + Musiqa
envelope.addEventListener('mouseover', () => {
    clearTimeout(timeoutId);
    heartSeal.style.opacity = 0;

    // Birinchi marta ochilganda musiqani boshlash
    if (!musicStarted) {
        // Player tayyor bo'lishini kutamiz
        if (player && typeof player.playVideo === 'function') {
            player.playVideo().then(() => {
                musicStarted = true;
                console.log('✅ Musiqa boshlandi!');
                // Tugmani yashirish
                if (playMusicBtn) playMusicBtn.style.display = 'none';
            }).catch((error) => {
                console.warn('⚠️ Avtomatik ijro bloklangan:', error.message);
                console.log('💡 "Play Music" tugmasini bosing');
                // Tugmani ko'rsatish
                if (playMusicBtn) {
                    playMusicBtn.style.display = 'block';
                }
            });
        } else {
            console.log('⏳ Player hali tayyor emas, biroz kuting...');
            // 1 sekunddan keyin qayta urinish
            setTimeout(() => {
                if (player && typeof player.playVideo === 'function') {
                    player.playVideo().then(() => {
                        musicStarted = true;
                        console.log('✅ Musiqa boshlandi (2-urinish)!');
                        if (playMusicBtn) playMusicBtn.style.display = 'none';
                    }).catch(() => {
                        if (playMusicBtn) playMusicBtn.style.display = 'block';
                    });
                }
            }, 1000);
        }
    }
});

// Play Music tugmasi bosilganda
if (playMusicBtn) {
    playMusicBtn.addEventListener('click', () => {
        if (player && typeof player.playVideo === 'function') {
            player.playVideo();
            musicStarted = true;
            playMusicBtn.style.display = 'none';
            console.log('✅ Musiqa qo\'lda boshlandi!');
        }
    });
}

envelope.addEventListener('mouseout', () => {
    timeoutId = setTimeout(() => {
        heartSeal.style.opacity = 1;
    }, 1500);
});

heartSeal.style.transition = 'opacity 0.4s ease';

// Photo flip functionality - ID orqali
document.addEventListener('DOMContentLoaded', () => {
    const showPhotoBtn = document.getElementById('showPhotoBtn');
    const backToMsgBtn = document.getElementById('backToMsgBtn');

    if (showPhotoBtn) {
        showPhotoBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            cardInner.classList.add('flipped');
            console.log('Rasm tomonga o\'tildi');
        });
    }

    if (backToMsgBtn) {
        backToMsgBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            cardInner.classList.remove('flipped');
            console.log('Xabar tomonga qaytildi');
        });
    }
});
