const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const playlistEl = document.getElementById("playlist");
const playIcon = document.getElementById("playIcon");

let isPlaying = false;
let songIndex = 0;

const songs = [
    { name: "song1", title: "Perfect", artist: "Ed_Sheeran" },
    { name: "song2", title: "Alone", artist: "Alan Walker" },
    { name: "song3", title: "AJ Bhi", artist: "Vishal Mishra" }
];

function loadSong(song) {
    title.innerText = song.title;
    artist.innerText = song.artist;
    audio.src = `music/${song.name}.mp3`;
}

function playPause() {
    isPlaying ? pauseSong() : playSong();
}

function playSong() {
    isPlaying = true;
    audio.play();
    playIcon.src = "images/pause.png";
}

function pauseSong() {
    isPlaying = false;
    audio.pause();
    playIcon.src = "images/play.png";
}

function nextSong() {
    songIndex = (songIndex + 1) % songs.length;
    loadSong(songs[songIndex]);
    playSong();
}

function prevSong() {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    loadSong(songs[songIndex]);
    playSong();
}

audio.addEventListener("timeupdate", () => {
    const { duration, currentTime } = audio;
    progress.style.width = `${(currentTime / duration) * 100}%`;
    currentTimeEl.innerText = formatTime(currentTime);
    durationEl.innerText = formatTime(duration);
});

function setProgress(e) {
    const width = e.target.clientWidth;
    audio.currentTime = (e.offsetX / width) * audio.duration;
}

function setVolume(value) {
    audio.volume = value;
}

function formatTime(time) {
    if (isNaN(time)) return "0:00";
    const min = Math.floor(time / 60);
    const sec = Math.floor(time % 60).toString().padStart(2, "0");
    return `${min}:${sec}`;
}

songs.forEach((song, index) => {
    const li = document.createElement("li");
    li.innerText = `${song.title} - ${song.artist}`;
    li.onclick = () => {
        songIndex = index;
        loadSong(song);
        playSong();
    };
    playlistEl.appendChild(li);
});


audio.addEventListener("ended", nextSong);

loadSong(songs[songIndex]);
