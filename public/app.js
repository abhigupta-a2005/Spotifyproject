/*

let currentsong=0;
let prev = document.getElementById("prev");
let playbtn = document.getElementById("playbtn");
let next = document.getElementById("next");
const audio = document.getElementById("audio");
const SongName = document.getElementById("SongName");

prev.addEventListener("click", prevsong);
playbtn.addEventListener("click", playpause);
next.addEventListener("click", nextsong);

const songs = [
    {
        name:"Ram Ayenge",
        src: "songs/Song1.mp3"
    },
    {
        name:"Teen Baan Ke Dhari",
        src: "songs/Song2.mp3"
    }
];



function loadSong(index){
  audio.src= songs[index].src;
  SongName.innerText= songs[index].name;
}

function playpause(){
    if(audio.pause){
        audio.play();
        playbtn.innerText = "⏸"
    }
    else{
    audio.pause();
    playbtn.innerText = "▶"
    }
}

function nextsong(){
   currentsong++;
   if(currentsong >= songs.length){
    currentsong=0;
   }
   loadSong(currentsong);
   audio.play();
   playbtn.innerText="⏸";
}

function prevsong() {
    currentsong--;
    if (currentsong < 0) {
        currentsong = songs.length - 1;
    }
    loadSong(currentsong);
    audio.play();
    playbtn.innerText = "⏸";
}

loadSong(currentsong);

*/

let currentsong = 0;

let prev = document.getElementById("prev");
let playbtn = document.getElementById("playbtn");
let next = document.getElementById("next");

const audio = document.getElementById("audio");
const SongName = document.getElementById("SongName");

const songs = [
    {
        name: "Ram Ayenge",
        src: "songs/Song1.mp3"
    },
    {
        name: "Teen Baan Ke Dhari",
        src: "songs/Song2.mp3"
    }
];


prev.addEventListener("click", prevsong);
playbtn.addEventListener("click", playpause);
next.addEventListener("click", nextsong);

function loadSong(index) {
    audio.src = songs[index].src;
    SongName.innerText = songs[index].name;
}

function playpause() {
    if (audio.paused) {
        audio.play();
        playbtn.innerText = "⏸";
    } else {
        audio.pause();
        playbtn.innerText = "▶";
    }
}

function nextsong() {
    currentsong++;
    if (currentsong >= songs.length) {
        currentsong = 0;
    }
    loadSong(currentsong);
    audio.play();
    playbtn.innerText = "⏸";
}

function prevsong() {
    currentsong--;
    if (currentsong < 0) {
        currentsong = songs.length - 1;
    }
    loadSong(currentsong);
    audio.play();
    playbtn.innerText = "⏸";
}

loadSong(currentsong);