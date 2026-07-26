 // ==========================================
// YouTube Clone Studio
// Part 1
// Authentication + Dashboard + Load Videos
// ==========================================

const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user"));

if (!token) {
    alert("Please login first.");
    window.location.href = "login.html";
}

const videoContainer = document.getElementById("myVideos");
const totalVideos = document.getElementById("totalVideos");
const totalViews = document.getElementById("totalViews");
const totalLikes = document.getElementById("totalLikes");
const searchInput = document.getElementById("searchVideo");

let myVideos = [];

// =============================
// Load Dashboard
// =============================
async function loadDashboard() {

    try {

        const response = await fetch("/api/videos/my/videos", {

            headers: {
                Authorization: token
            }

        });

        const data = await response.json();

        if (!response.ok) {

            alert(data.message);

            return;

        }

        myVideos = data;

        renderVideos(myVideos);

        updateStatistics(myVideos);

    }

    catch (err) {

        console.log(err);

        alert("Unable to load dashboard.");

    }

}

// =============================
// Statistics
// =============================
function updateStatistics(videos) {

    totalVideos.innerHTML = videos.length;

    let views = 0;
    let likes = 0;

    videos.forEach(video => {

        views += video.views || 0;
        likes += video.likes || 0;

    });

    totalViews.innerHTML = views;
    totalLikes.innerHTML = likes;

}

// =============================
// Render Videos
// =============================
function renderVideos(videos) {

    videoContainer.innerHTML = "";

    if (videos.length === 0) {

        videoContainer.innerHTML = `

        <div class="empty">

            <h2>No Videos Uploaded</h2>

        </div>

        `;

        return;

    }

    videos.forEach(video => {

        videoContainer.innerHTML += `

        <div class="studio-card">

            <img
                src="${video.thumbnail}"
                class="studio-thumbnail"
            >

            <div class="studio-info">

                <h3>${video.title}</h3>

                <p>${video.channel}</p>

                <p>
                    ${video.views} Views
                    •
                    ${video.likes} Likes
                </p>

                <p>${video.category}</p>

                <div class="studio-buttons">

                    <button
                        class="edit-btn"
                        onclick="editVideo('${video._id}')"
                    >
                        Edit
                    </button>

                    <button
                        class="delete-btn"
                        onclick="deleteVideo('${video._id}')"
                    >
                        Delete
                    </button>

                </div>

            </div>

        </div>

        `;

    });

}

// =============================
// Search Videos
// =============================
if (searchInput) {

    searchInput.addEventListener("keyup", () => {

        const keyword = searchInput.value.toLowerCase();

        const filtered = myVideos.filter(video => {

            return (

                video.title.toLowerCase().includes(keyword) ||

                video.channel.toLowerCase().includes(keyword) ||

                video.category.toLowerCase().includes(keyword)

            );

        });

        renderVideos(filtered);

    });

}

// =============================
// Edit Video
// =============================
function editVideo(id) {

    window.location.href =
        `edit-video.html?id=${id}`;

}
// ==========================================
// YouTube Clone Studio
// Part 2
// Delete + Upload + Refresh + Toast
// ==========================================

// Delete Video
async function deleteVideo(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this video?"
    );

    if (!confirmDelete) return;

    try {

        const response = await fetch(`/api/videos/${id}`, {

            method: "DELETE",

            headers: {
                Authorization: token
            }

        });

        const data = await response.json();

        if (!response.ok) {

            alert(data.message);

            return;

        }

        showToast("Video deleted successfully.");

        loadDashboard();

    }

    catch (err) {

        console.log(err);

        alert("Unable to delete video.");

    }

}

// =============================
// Upload Video
// =============================
const uploadForm =
document.getElementById("uploadForm");

if(uploadForm){

uploadForm.addEventListener(
"submit",
uploadVideo
);

}

async function uploadVideo(e){

e.preventDefault();

const formData = new FormData(uploadForm);

try{

const response = await fetch(
"/api/videos",
{

method:"POST",

headers:{
Authorization:token
},

body:formData

}

);

const data = await response.json();

if(!response.ok){

alert(data.message);

return;

}

showToast("Video uploaded successfully.");

uploadForm.reset();

loadDashboard();

}

catch(err){

console.log(err);

alert("Upload failed.");

}

}

// =============================
// Loading
// =============================
function showLoading(){

const loader =
document.getElementById("loader");

if(loader){

loader.style.display="flex";

}

}

function hideLoading(){

const loader =
document.getElementById("loader");

if(loader){

loader.style.display="none";

}

}

// =============================
// Toast Message
// =============================
function showToast(message){

const toast =
document.getElementById("toast");

if(!toast){

alert(message);

return;

}

toast.innerHTML = message;

toast.style.opacity = "1";

setTimeout(()=>{

toast.style.opacity="0";

},2500);

}

// =============================
// Refresh Button
// =============================
const refreshBtn =
document.getElementById("refreshBtn");

if(refreshBtn){

refreshBtn.addEventListener(

"click",

()=>{

loadDashboard();

}

);

}
// ==========================================
// YouTube Clone Studio
// Part 3
// Analytics + User + Logout + Auto Refresh
// ==========================================

// =============================
// Format Upload Date
// =============================
function formatDate(date){

const options={

year:"numeric",
month:"short",
day:"numeric"

};

return new Date(date).toLocaleDateString(
undefined,
options
);

}

// =============================
// Dashboard Analytics
// =============================
function dashboardAnalytics(){

let totalViewsCount=0;
let totalLikesCount=0;

myVideos.forEach(video=>{

totalViewsCount+=video.views||0;
totalLikesCount+=video.likes||0;

});

if(totalViews){

totalViews.innerHTML=totalViewsCount;

}

if(totalLikes){

totalLikes.innerHTML=totalLikesCount;

}

}

// =============================
// User Information
// =============================
function loadUser(){

const profileName=
document.getElementById("profileName");

const profileEmail=
document.getElementById("profileEmail");

if(user){

if(profileName){

profileName.innerHTML=user.name||"User";

}

if(profileEmail){

profileEmail.innerHTML=user.email||"";

}

}

}

// =============================
// Logout
// =============================
function logout(){

const confirmLogout=confirm(
"Do you want to logout?"
);

if(!confirmLogout) return;

localStorage.removeItem("token");
localStorage.removeItem("user");

window.location.href="login.html";

}

const logoutBtn=
document.getElementById("logoutBtn");

if(logoutBtn){

logoutBtn.addEventListener(
"click",
logout
);

}

// =============================
// Auto Refresh
// =============================
setInterval(()=>{

loadDashboard();

},30000);

// =============================
// Studio Initialization
// =============================
window.addEventListener("load",()=>{

showLoading();

loadDashboard()
.then(()=>{

dashboardAnalytics();
loadUser();

})
.finally(()=>{

hideLoading();

});

});

// =============================
// Keyboard Shortcut
// Ctrl + R refreshes dashboard
// =============================
document.addEventListener("keydown",(e)=>{

if(e.ctrlKey && e.key==="r"){

e.preventDefault();

loadDashboard();

showToast("Dashboard Refreshed");

}

});

// =============================
// End of Studio.js
// ==========================================