
import { updateLeftFooter } from "./leftfooter.js";
import { secondsToMinutes } from "./secondstominutes.js";

let currfolder;
// let songs = [];
async function getSongs(folder) {
    currfolder = folder;
    let songs = [];
    try {
        let a = await fetch(`http://127.0.0.1:5500/${folder}/`);
        let response = await a.text();

        let div = document.createElement("div");
        div.innerHTML = response;
        let as = div.getElementsByTagName("a");
        for (let i = 0; i < as.length; i++) {
            const element = as[i];
            if (element.href.endsWith(".mp3")) {
                songs.push(element.href);
            }
        }
        return songs;
    } catch (error) {
        console.error("Error fetching songs:", error);
        return [];
    }
}

async function main() {
    let songs = await getSongs("Songs/mysong");
    let elsongs = document.querySelectorAll(".leftdiv-in-2-in");
    let audio = new Audio();
    let currentSongIndex = null;

    // Song click handler
    elsongs.forEach((element, indx) => {
        element.dataset.songUrl = songs[indx];
        element.addEventListener("click", () => {
            if (audio.src !== element.dataset.songUrl) {
                audio.src = element.dataset.songUrl;
                audio.play();
                currentSongIndex = indx;
                updateLeftFooter(currentSongIndex);
            } else {
                if (audio.paused) {
                    audio.play();
                } else {
                    audio.pause();
                }
            }
        });
    });

    let prevsong = document.getElementById("prevsong");
    let playsong = document.getElementById("playsong");
    let nextsong = document.getElementById("nextsong");

    // Play/pause button handler
    playsong.addEventListener("click", () => {
        if (currentSongIndex == null) {
            currentSongIndex = 0;
            audio.src = songs[0];
            audio.play();
            updateLeftFooter(currentSongIndex);
            return;
        }
        if (audio.paused) {
            audio.play();
            updateLeftFooter(currentSongIndex);
        } else {
            audio.pause();
        }
    });

    // Next button handler
    nextsong.addEventListener("click", () => {
        if (songs.length === 0) return;
        if (currentSongIndex === null || currentSongIndex === undefined) {
            currentSongIndex = 0;
        } else {
            currentSongIndex = (currentSongIndex + 1) % songs.length;
        }
        audio.src = songs[currentSongIndex];
        audio.play();
        updateLeftFooter(currentSongIndex);
    });

    // Previous button handler
    prevsong.addEventListener("click", () => {
        if (songs.length === 0) return;
        if (currentSongIndex === null || currentSongIndex === undefined) {
            currentSongIndex = songs.length - 1;
        } else {
            currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
        }
        audio.src = songs[currentSongIndex];
        audio.play();
        updateLeftFooter(currentSongIndex);
    });

    // Play/pause icon sync
    audio.addEventListener("play", () => {
        playsong.src = "./footerimg/pause.svg";
        document.getElementById("left-footer").style.background = "rgba(0,0,0,0.2)";
    });
    audio.addEventListener("pause", () => {
        playsong.src = "./footerimg/play.svg";
        document.getElementById("left-footer").style.background = "";
    });
    audio.addEventListener("ended", () => {
        playsong.src = "./footerimg/play.svg";
        document.getElementById("left-footer").style.background = "";
    });

    audio.addEventListener("timeupdate", () => {
        document.querySelector(".currtime").innerHTML = secondsToMinutes(audio.currentTime);
        document.querySelector(".duration").innerHTML = secondsToMinutes(audio.duration);

        const percent = (audio.currentTime / audio.duration) * 100;
        document.querySelector(".seekbar-thumb").style.left = `${percent}%`;
        document.querySelector("#seekbar-bar").style.width = `${percent}%`;
    })

    // Add an event listener to seekbar
    document.querySelector(".seekbar-line").addEventListener("click", e => {
        const seekbar = e.target.getBoundingClientRect();
        const percent = (e.clientX - seekbar.left) / seekbar.width * 100;

        audio.currentTime = (audio.duration * percent) / 100;
    })

    document.querySelector(".volume").addEventListener("change", (e) => {
        audio.volume = parseInt(e.target.value) / 100;
    })

    //adding rightcard to left on clicking
    document.querySelectorAll(".rightdiv-in-1-in").forEach((card) => {
        card.addEventListener("click", async () => {
            const folder = card.dataset.folder;
            const allSongs = await getSongs(`Songs/${folder}`); //array
            function normalize(text) {
                return text
                    .toLowerCase()
                    .replace(/[\s:"'()\[\];,.!&–—\-]/g, "") // remove special characters
                    .replace(/from/g, "")                  // optional: remove 'from' word
                    .trim();
            }

            const rawTitle = card.querySelector("h3").textContent;
            const clickedTitle = normalize(rawTitle);
            console.log(clickedTitle)

            const matchingSong = allSongs.find(songUrl => {
                const songName = normalize(songUrl.split("/").pop().replace(".mp3", ""));
                return songName.includes(clickedTitle);
            });
            console.log(matchingSong);

            //if song already present in the song array
            if (!songs.includes(matchingSong)) {
                songs.push(matchingSong);
                currentSongIndex = songs.length - 1;
            }
            else {
                audio.src = matchingSong;
                audio.play();
                currentSongIndex = songs.indexOf(matchingSong);;
                updateLeftFooter(currentSongIndex);
                return;
            }
            console.log(songs);

            //append to left list 
            const leftList = document.querySelector(".leftdiv-in-2");
            const div = document.createElement("div");
            div.className = "leftdiv-in-2-in";
            div.style.display = "flex";
            div.dataset.songUrl = matchingSong;

            div.innerHTML = `<img src="${card.querySelector("img").src}" alt="">
                    <div class="list">
                        <h2>${card.querySelector("h3").textContent}</h2>
                        <p>Artist</p>
                    </div>
                     <span >${secondsToMinutes(audio.duration)}</span>
                     <div class="img-cross-icon"> <svg xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.-->
                            <path
                                d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z" />
                        </svg></div>`;

            //insert at the last of the list
            leftList.append(div);
            div.addEventListener("click", () => {
                audio.src = matchingSong;
                currentSongIndex = songs.indexOf(matchingSong);
                updateLeftFooter(currentSongIndex);
                audio.play();
            });
            //play song when clicked form the right side
            audio.src = matchingSong;
            audio.play();
            updateLeftFooter(currentSongIndex);

            document.querySelector(".img-cross-icon").addEventListener("click", (e) => {
                e.stopPropagation(); // prevent div click from triggering play

                // Remove from DOM
                div.remove();
                audio.pause();
                currentSongIndex = 0;
                audio.src = songs[currentSongIndex];
                updateLeftFooter()
            })
        });
    })

    document.querySelector(".hamburger").addEventListener("click", () => {
        document.querySelector("#leftdiv").style.transform = "translateX(0)"
    })
    document.querySelector(".crossicon").addEventListener("click", () => {
        document.querySelector("#leftdiv").style.transform = "translateX(-100%)"
    })

}

main();