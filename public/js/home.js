 // ==========================================
// YouTube Clone - Home Page
// ==========================================

// DOM Elements
const voiceBtn=document.getElementById("voiceBtn");
const videoGrid = document.getElementById("videoGrid");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const categoryButtons = document.querySelectorAll(".categories button");

let allVideos = [];
let currentCategory = "All";

// ==========================================
// Load Videos
// ==========================================

async function loadVideos(search = "") {

    try {

        showLoader();

        const response = await fetch(
            `/api/videos?search=${encodeURIComponent(search)}`
        );

        if (!response.ok) {

            throw new Error("Unable to fetch videos");

        }

        allVideos = await response.json();

        filterVideos();

    }

    catch (err) {

        console.error(err);

        videoGrid.innerHTML = `

        <div class="loader">

            Unable to load videos.

        </div>

        `;

    }

}

// ==========================================
// Filter Videos
// ==========================================

function filterVideos() {

    let filtered = [...allVideos];

    if (currentCategory !== "All") {

        filtered = filtered.filter(video =>

            video.category === currentCategory

        );

    }

    renderVideos(filtered);

}

// ==========================================
// Render Videos
// ==========================================

function renderVideos(videos) {

    videoGrid.innerHTML = "";

    if (!videos.length) {

        videoGrid.innerHTML = `

        <div class="loader">

            No videos found.

        </div>

        `;

        return;

    }

    videos.forEach(video => {

        videoGrid.innerHTML += `

        <div
            class="video-card"
            onclick="watchVideo('${video._id}')">

            <img
                src="${video.thumbnail}"
                alt="${video.title}"
            >

            <div class="video-info">

                <h3>${video.title}</h3>

                <p>${video.channel}</p>

                <p>

                    ${video.views} Views

                </p>

                <p>

                    ${video.category}

                </p>

            </div>

        </div>

        `;

    });

}

// ==========================================
// Loader
// ==========================================

function showLoader() {

    videoGrid.innerHTML = `

    <div class="loader">

        Loading Videos...

    </div>

    `;

}

// ==========================================
// Open Watch Page
// ==========================================

function watchVideo(id) {

    window.location.href =

    `watch.html?id=${id}`;

}

// ==========================================
// Search
// ==========================================

searchBtn.addEventListener("click", () => {

    loadVideos(searchInput.value);

});

searchInput.addEventListener("keypress", (e) => {

    if (e.key === "Enter") {

        loadVideos(searchInput.value);

    }

});

searchInput.addEventListener("input", () => {

    if (searchInput.value.trim() === "") {

        loadVideos();

    }

});

// ==========================================
// Initial Load
// ==========================================

loadVideos();
// ==========================================
// Category Filter
// ==========================================

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn => {

            btn.style.background = "#272727";

        });

        button.style.background = "#ff0000";

        currentCategory = button.innerText;

        filterVideos();

    });

});

// ==========================================
// Refresh Videos
// ==========================================

async function refreshVideos() {

    await loadVideos(searchInput.value);

}

// ==========================================
// Video Statistics
// ==========================================

function formatViews(views) {

    if (views >= 1000000) {

        return (views / 1000000).toFixed(1) + "M Views";

    }

    if (views >= 1000) {

        return (views / 1000).toFixed(1) + "K Views";

    }

    return views + " Views";

}

// ==========================================
// Format Upload Date
// ==========================================

function formatDate(date) {

    const uploaded = new Date(date);

    const today = new Date();

    const diff = Math.floor(

        (today - uploaded) /

        (1000 * 60 * 60 * 24)

    );

    if (diff === 0) return "Today";

    if (diff === 1) return "1 day ago";

    if (diff < 30) return diff + " days ago";

    if (diff < 365)

        return Math.floor(diff / 30) + " months ago";

    return Math.floor(diff / 365) + " years ago";

}

// ==========================================
// Improve Video Cards
// ==========================================

function createVideoCard(video) {

    return `

    <div class="video-card"

        onclick="watchVideo('${video._id}')">

        <img

            src="${video.thumbnail}"

            alt="${video.title}"

        >

        <div class="video-info">

            <h3>${video.title}</h3>

            <p>${video.channel}</p>

            <p>

                ${formatViews(video.views)}

            </p>

            <p>

                ${formatDate(video.uploadedAt)}

            </p>

        </div>

    </div>

    `;

}

// ==========================================
// Replace Renderer
// ==========================================

function renderVideos(videos) {

    videoGrid.innerHTML = "";

    if (videos.length === 0) {

        videoGrid.innerHTML = `

        <div class="loader">

            <h2>No videos found</h2>

        </div>

        `;

        return;

    }

    videos.forEach(video => {

        videoGrid.innerHTML += createVideoCard(video);

    });

}

// ==========================================
// Keyboard Shortcut
// ==========================================

document.addEventListener("keydown", e => {

    if (e.key === "/") {

        e.preventDefault();

        searchInput.focus();

    }

});

// ==========================================
// Welcome Message
// ==========================================

window.addEventListener("load", () => {

    console.log("YouTube Clone Loaded Successfully");

});

// ==========================================
// Auto Refresh Every 60 Seconds
// ==========================================

setInterval(() => {

    loadVideos(searchInput.value);

}, 60000);

// ===========================
// VOICE SEARCH
// ===========================

if("webkitSpeechRecognition" in window){

const recognition=new webkitSpeechRecognition();

recognition.lang="en-US";

recognition.continuous=false;

recognition.interimResults=false;

voiceBtn.addEventListener("click",()=>{

recognition.start();

});

recognition.onresult=(event)=>{

const speech=event.results[0][0].transcript;

searchInput.value=speech;

loadVideos(speech);

};

recognition.onerror=()=>{

alert("Voice Recognition Failed");

};

}
else{

voiceBtn.style.display="none";

}

// ==========================================
// End of Home.js
// ==========================================