let songs = [
  { SongName: "Jale 2", url: "./songs/Jale 2.mp3", img: "./images/jale.jpg" },
  {
    SongName: "Ram Siya Ram",
    url: "./songs/Ram Siya Ram.mp3",
    img: "./images/ram.jpg",
  },
  {
    SongName: "Pehle Bhi Main",
    url: "./songs/Pehle Bhi Main.mp3",
    img: "./images/animal.jpg",
  },
  {
    SongName: "Arjan Vailly",
    url: "./songs/Arjan Vailly Ne.mp3",
    img: "./images/animal.jpg",
  },
];
let play = document.querySelector("#play");
let back = document.querySelector("#backward");
let forw = document.querySelector("#forward");

let audio = new Audio();
let selectedSong = 0;

function showSong() {
  let clutter = "";
  songs.forEach(function (song, indx) {
    clutter += `<div class="song-card" id="${indx}">
          <div class="part1">
            <img src="${song.img}" alt="">
            <h2>${song.SongName}</h2>
          </div>
          <h6>3:46</h6>
        </div>`;
  });

  document.querySelector("#all-songs").innerHTML = clutter;

  audio.src = songs[selectedSong].url;

  document.querySelector(
    "#left"
  ).style.backgroundImage = `url(${songs[selectedSong].img})`;
}

showSong();

document
  .querySelector("#all-songs")
  .addEventListener("click", function (details) {
    selectedSong = details.target.id;
    showSong();
    play.innerHTML = `<i class="ri-pause-fill"></i>`;
    flag = 1;
    audio.play();
  });

let flag = 0;
play.addEventListener("click", function () {
  if (flag == 0) {
    play.innerHTML = `<i class="ri-pause-fill"></i>`;
    showSong();
    audio.play();
    flag = 1;
  } else {
    play.innerHTML = `<i class="ri-play-fill"></i>`;
    showSong();
    audio.pause();
    flag = 0;
  }
});

forw.addEventListener("click", function () {
  if (selectedSong < songs.length - 1) {
    selectedSong++;
    showSong();
    audio.play();
  } else {
    forw.style.opacity = 0.4;
  }
});

back.addEventListener("click", function () {
  if (selectedSong > 0) {
    selectedSong--;
    showSong();
    audio.play();
  } else {
    back.style.opacity = 0.4;
  }
});
