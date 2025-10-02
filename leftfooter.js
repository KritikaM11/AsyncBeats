
export function updateLeftFooter(currsongindx) {
    let elsongs = document.querySelectorAll(".leftdiv-in-2-in");
    let leftfooter = document.getElementById("left-footer");
    leftfooter.innerHTML = "";
    if (elsongs[currsongindx]) {
        const songdiv = elsongs[currsongindx];
        const img = songdiv.querySelector("img");
        const songname = songdiv.querySelector("h2");

        const footerdiv = document.createElement("div");
        footerdiv.className = "footer-song-info";
        if (img) {
            const imgClone = img.cloneNode(true);
            imgClone.style.width = "50px"
            imgClone.style.height = "50px";
            imgClone.style.objectFit = "cover";
            imgClone.style.cursor = "pointer";
            imgClone.style.filter = "invert(0%)"

            footerdiv.appendChild(imgClone);
        }
        if (songname) {
            const nameclone = songname.cloneNode(true);
            footerdiv.appendChild(nameclone);
        }
        leftfooter.appendChild(footerdiv);
    }
}
// export function updateLeftFooter(currsongindx) {
//     const songUrl = songs[currsongindx];
//     if (!songUrl) return;

//     const songdiv = Array.from(document.querySelectorAll(".leftdiv-in-2-in"))
//         .find(el => el.dataset.songUrl === songUrl);

//     const leftfooter = document.getElementById("left-footer");
//     leftfooter.innerHTML = "";

//     if (!songdiv) return;

//     const img = songdiv.querySelector("img");
//     const songname = songdiv.querySelector("h2");

//     const footerdiv = document.createElement("div");
//     footerdiv.className = "footer-song-info";
//     footerdiv.style.display = "flex";
//     footerdiv.style.alignItems = "center";
//     footerdiv.style.gap = "10px";

//     if (img) {
//         const imgClone = img.cloneNode(true);
//         imgClone.style.width = "50px";
//         imgClone.style.height = "50px";
//         imgClone.style.objectFit = "cover";
//         footerdiv.appendChild(imgClone);
//     }

//     if (songname) {
//         const nameclone = songname.cloneNode(true);
//         footerdiv.appendChild(nameclone);
//     }

//     leftfooter.appendChild(footerdiv);
// }

