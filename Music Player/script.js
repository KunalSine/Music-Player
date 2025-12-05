const musicContainer = document.querySelector('.music-container')
const playBtn = document.querySelector('#play')
const prevBtn = document.querySelector('#prev')
const nextBtn = document.querySelector('#next')
const audio = document.querySelector('#audio')
const progress = document.querySelector('.progress')
const progressContainer = document.querySelector('.progress-container')
const title = document.querySelector('#title')
const cover = document.querySelector('#cover')
const volumeSlider = document.querySelector('#volume');

// Song titles

const songs = ['linkin-park-burn-it-down', 'the-weeknd-timeless', 'arctic-monkeys-no-1-party-anthem']

// Keep track of soongs

let songIndex = 0

// Load songs info DOM
loadSong(songs[songIndex])

// Update song details
function loadSong(song) {
    title.innerText = song
    audio.src = `music/${song}.mp3`
    cover.src = `images/${song}.jpg`
}

function playSong() {
    musicContainer.classList.add('play')
    playBtn.querySelector('i.fas').classList.remove('fa-play')
    playBtn.querySelector('i.fas').classList.add('fa-pause')

    audio.play()
}

function pauseSong() {
    musicContainer.classList.remove('play')
    playBtn.querySelector('i.fas').classList.add('fa-play')
    playBtn.querySelector('i.fas').classList.remove('fa-pause')

    audio.pause()
}

function prevSong() {
    songIndex--

    if(songIndex > songs.length -1) {
        songIndex = 0
    }

    loadSong(songs [songIndex])

    playSong()

}

function nextSong(){
    songIndex++

    if(songIndex < 0){
        songIndex = songs.length -1
    }

    loadSong(songs [songIndex])

    playSong()

}

function updateProgress(e) {
    const {duration, currentTime} = e.srcElement
    const progressPercent = (currentTime/ duration) * 100
    progress.style.width = `${progressPercent}%`
}

function setProgress(e) {
    const width = this.clientWidth
    const clickX = e.offsetX
    const duration = audio.duration
    audio.currentTime = (clickX / width) * duration
}

function handleVolumeChange() {
    audio.volume = volumeSlider.value;

     // Update volume icon
     const volumeIcon = document.querySelector('.fa-volume-up');
     if (audio.volume === 0) {
         volumeIcon.classList.replace('fa-volume-up', 'fa-volume-mute');
     } else if (audio.volume < 0.5) {
         volumeIcon.classList.replace('fa-volume-mute', 'fa-volume-down');
     } else {
         volumeIcon.classList.replace('fa-volume-down', 'fa-volume-up');
     }
 }


// Event listeners
playBtn.addEventListener('click', () => {
const isPlaying = musicContainer.classList.contains('play')

if(isPlaying){
    pauseSong()
    } else {
        playSong()
    }
})

volumeSlider.addEventListener('input', handleVolumeChange);

// Volume level
audio.volume = 1;

// Change song events
prevBtn.addEventListener('click', prevSong)
nextBtn.addEventListener('click', nextSong)

audio.addEventListener('timeupdate', updateProgress )

progressContainer.addEventListener('click', setProgress)

audio.addEventListener('ended', nextSong)