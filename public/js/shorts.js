 // ==========================================
// YouTube Shorts
// Part 1
// ==========================================

// ----------------------------
// DOM Elements
// ----------------------------

const video = document.getElementById("video");
const source = document.getElementById("source");

const title = document.getElementById("title");
const channel = document.getElementById("channel");
const views = document.getElementById("views");
const description = document.getElementById("description");

const loader = document.getElementById("loader");

const likeBtn = document.getElementById("likeBtn");
const commentBtn = document.getElementById("commentBtn");
const shareBtn = document.getElementById("shareBtn");
const subscribeBtn = document.getElementById("subscribeBtn");
const volumeBtn = document.getElementById("volumeBtn");

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

const likeCount = document.getElementById("likeCount");

// ----------------------------
// Variables
// ----------------------------

let shorts = [];
let currentIndex = 0;

// ----------------------------
// Loader
// ----------------------------

function showLoader() {

    loader.style.display = "block";

}

function hideLoader() {

    loader.style.display = "none";

}

// ----------------------------
// Load Shorts
// ----------------------------

async function loadShorts() {

    try {

        showLoader();

        const response = await fetch("/api/videos");

        shorts = await response.json();

        if (!Array.isArray(shorts) || shorts.length === 0) {

            title.innerText = "No Shorts Available";
            channel.innerText = "";
            views.innerText = "";
            description.innerText = "";

            hideLoader();

            return;

        }

        currentIndex = 0;

        playShort(currentIndex);

    }

    catch (err) {

        console.log(err);

        title.innerText = "Unable to load Shorts.";

        hideLoader();

    }

}

// ----------------------------
// Play Video
// ----------------------------

function playShort(index) {

    if (!shorts[index]) return;

    const current = shorts[index];

    showLoader();

    source.src = current.videoUrl;

    video.load();

    video.play().catch(err => {

        console.log("Autoplay blocked:", err);

    });

    title.innerText = current.title;

    channel.innerText = current.channel;

    views.innerText = `${current.views} Views`;

    description.innerText =
        current.description || "No description available.";

    likeCount.innerText =
        `${current.likes || 0} Likes`;

    video.onloadeddata = () => {

        hideLoader();

    };

}
// ==========================================
// Navigation
// ==========================================

function nextShort() {

    if (currentIndex < shorts.length - 1) {

        currentIndex++;
        playShort(currentIndex);

    }

}

function prevShort() {

    if (currentIndex > 0) {

        currentIndex--;
        playShort(currentIndex);

    }

}

nextBtn.addEventListener("click", nextShort);

prevBtn.addEventListener("click", prevShort);

// ==========================================
// Keyboard Navigation
// ==========================================

document.addEventListener("keydown", (e) => {

    if (e.key === "ArrowDown") {

        nextShort();

    }

    if (e.key === "ArrowUp") {

        prevShort();

    }

});

// ==========================================
// Mouse Wheel Navigation
// ==========================================

window.addEventListener("wheel", (e) => {

    if (e.deltaY > 0) {

        nextShort();

    } else {

        prevShort();

    }

});

// ==========================================
// Touch Swipe
// ==========================================

let touchStartY = 0;

window.addEventListener("touchstart", (e) => {

    touchStartY = e.touches[0].clientY;

});

window.addEventListener("touchend", (e) => {

    let touchEndY = e.changedTouches[0].clientY;

    if (touchStartY - touchEndY > 60) {

        nextShort();

    }

    if (touchEndY - touchStartY > 60) {

        prevShort();

    }

});

// ==========================================
// Auto Next Video
// ==========================================

video.addEventListener("ended", () => {

    nextShort();

});

// ==========================================
// Sound Toggle
// ==========================================

video.volume = 1;
video.muted = false;

volumeBtn.addEventListener("click", () => {

    video.muted = !video.muted;

    if (video.muted) {

        volumeBtn.innerHTML = "🔇";

    } else {

        volumeBtn.innerHTML = "🔊";

    }

});

// ==========================================
// Double Click Like
// ==========================================

video.addEventListener("dblclick", () => {

    likeBtn.click();

});

// ==========================================
// Like Button
// ==========================================

likeBtn.addEventListener("click", async () => {

    try {

        const current = shorts[currentIndex];

        await fetch(`/api/videos/like/${current._id}`, {

            method: "PUT"

        });

        current.likes = (current.likes || 0) + 1;

        likeCount.innerText = `${current.likes} Likes`;

        likeBtn.style.background = "#ff0000";

    }

    catch (err) {

        console.log(err);

    }

});

// ==========================================
// Comment
// ==========================================

commentBtn.addEventListener("click", () => {

    const current = shorts[currentIndex];

    window.location.href = `watch.html?id=${current._id}`;

});
// ==========================================
// SHARE
// ==========================================

shareBtn.addEventListener("click", async () => {

    const current = shorts[currentIndex];

    const shareUrl =
        `${window.location.origin}/watch.html?id=${current._id}`;

    if (navigator.share) {

        try {

            await navigator.share({

                title: current.title,

                text: current.description,

                url: shareUrl

            });

        }

        catch (err) {

            console.log(err);

        }

    }

    else {

        navigator.clipboard.writeText(shareUrl);

        alert("Video link copied to clipboard!");

    }

});



// ==========================================
// PRELOAD NEXT VIDEO
// ==========================================

video.addEventListener("loadeddata", () => {
// ==========================================
// SUBSCRIBE
// ==========================================

subscribeBtn.addEventListener("click", async () => {

    const token = localStorage.getItem("token");

    if (!token) {

        alert("Please login first.");
        window.location.href = "login.html";
        return;

    }

    const current = shorts[currentIndex];

    // Check if uploadedBy exists
    if (!current.uploadedBy) {

        alert("Channel information not found.");
        console.log("Current Video:", current);
        return;

    }

    try {

        const response = await fetch(
            `/api/subscriptions/${current.uploadedBy}`,
            {
                method: "POST",
                headers: {
                    "Authorization": token,
                    "Content-Type": "application/json"
                }
            }
        );

        const data = await response.json();

        if (response.ok) {

            subscribeBtn.innerHTML = "✅";
            subscribeBtn.style.background = "#16a34a";
            alert(data.message || "Subscribed successfully.");

        } else {

            alert(data.message || "Subscription failed.");

        }

    } catch (err) {

        console.error("Subscribe Error:", err);
        alert("Server Error");

    }

});
    hideLoader();

    if (currentIndex + 1 < shorts.length) {

        const preload = document.createElement("video");

        preload.src = shorts[currentIndex + 1].videoUrl;

        preload.preload = "auto";

    }

});

// ==========================================
// VIDEO ERROR
// ==========================================

video.addEventListener("error", () => {

    hideLoader();

    title.innerText = "Unable to play this video.";

    channel.innerText = "";

    views.innerText = "";

    description.innerText = "";

});

// ==========================================
// VIDEO PLAY
// ==========================================

video.addEventListener("play", () => {

    video.muted = false;

});

// ==========================================
// INITIAL LOAD
// ==========================================

loadShorts();

// ==========================================
// END
// ==========================================