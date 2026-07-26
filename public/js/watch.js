// ==========================================
// YouTube Clone - Watch Page
// ==========================================

// Get Video ID
const params = new URLSearchParams(window.location.search);
const videoId = params.get("id");

// Token
const token = localStorage.getItem("token");

// DOM Elements
const videoPlayer = document.getElementById("videoPlayer");
const videoSource = document.getElementById("videoSource");

const videoTitle = document.getElementById("videoTitle");
const videoDescription = document.getElementById("videoDescription");
const videoStats = document.getElementById("videoStats");

const channelName = document.getElementById("channelName");
const channelAvatar = document.getElementById("channelAvatar");

const subscribeBtn = document.getElementById("subscribeBtn");
const subscriberCount = document.getElementById("subscriberCount");

const likeBtn = document.getElementById("likeBtn");
const shareBtn = document.getElementById("shareBtn");

const loader = document.getElementById("loader");
const toast = document.getElementById("toast");

// Current Video
let currentVideo = null;

// ==========================================
// Toast
// ==========================================

function showToast(message){

    toast.innerText = message;

    toast.style.display = "block";

    setTimeout(()=>{

        toast.style.display = "none";

    },2500);

}

// ==========================================
// Loader
// ==========================================

function showLoader(){

    loader.style.display = "flex";

}

function hideLoader(){

    loader.style.display = "none";

}

// ==========================================
// Load Video
// ==========================================

async function loadVideo(){

    try{

        showLoader();

        const response = await fetch(`/api/videos/${videoId}`);

        currentVideo = await response.json();

        videoSource.src = currentVideo.videoUrl;

        videoPlayer.load();

        videoTitle.innerText = currentVideo.title;

        videoDescription.innerText = currentVideo.description;

        videoStats.innerText =

            `${currentVideo.views} Views • ${new Date(currentVideo.uploadedAt).toDateString()}`;

        channelName.innerText = currentVideo.channel;

        channelAvatar.innerText =

            currentVideo.channel.charAt(0).toUpperCase();


        // Save Watch History

if(token){

    await fetch(`/api/history/${videoId}`,{

        method:"POST",

        headers:{
            Authorization:token
        }

    });

}


        hideLoader();

        increaseViews();

    }

    catch(err){

        console.log(err);

        showToast("Unable to load video.");

    }

}

// ==========================================
// Increase Views
// ==========================================

async function increaseViews(){

    try{

        await fetch(`/api/videos/views/${videoId}`,{

            method:"PUT"

        });

    }

    catch(err){

        console.log(err);

    }

}

// ==========================================
// Like Video
// ==========================================

likeBtn.addEventListener("click",async()=>{

    try{

        const response = await fetch(

            `/api/videos/like/${videoId}`,

            {

                method:"PUT"

            }

        );

        const data = await response.json();

        likeBtn.innerHTML =

            `👍 ${data.likes}`;

        showToast("Video Liked");

    }

    catch(err){

        console.log(err);

    }

});

// ==========================================
// Share
// ==========================================

shareBtn.addEventListener("click",()=>{

    navigator.clipboard.writeText(

        window.location.href

    );

    showToast("Video Link Copied");

});

// ==========================================
// Initial Load
// ==========================================

loadVideo();
// ==========================================
// COMMENTS
// ==========================================

const commentInput = document.getElementById("commentInput");
const postComment = document.getElementById("postComment");
const commentContainer = document.getElementById("commentContainer");

// ==========================================
// Load Comments
// ==========================================

async function loadComments(){

    try{

        const response = await fetch("/api/comments");

        const comments = await response.json();

        commentContainer.innerHTML="";

        if(comments.length===0){

            commentContainer.innerHTML=`

            <h3 style="color:#aaa;">

                No Comments Yet

            </h3>

            `;

            return;

        }

        comments.forEach(comment=>{

            commentContainer.innerHTML+=`

            <div class="comment-card">

                <div class="comment-avatar">

                    ${comment.username.charAt(0).toUpperCase()}

                </div>

                <div class="comment-content">

                    <h4>

                        ${comment.username}

                    </h4>

                    <p>

                        ${comment.comment}

                    </p>

                    <div class="comment-actions">

                        <button
                        onclick="likeComment('${comment._id}')">

                            👍 ${comment.likes}

                        </button>

                        <button
                        onclick="dislikeComment('${comment._id}')">

                            👎 ${comment.dislikes}

                        </button>

                    </div>

                </div>

            </div>

            `;

        });

    }

    catch(err){

        console.log(err);

    }

}

// ==========================================
// Post Comment
// ==========================================

postComment.addEventListener("click",async()=>{

    const text=commentInput.value.trim();

    if(text===""){

        showToast("Please enter a comment");

        return;

    }

    try{

        const username=

        localStorage.getItem("username")||

        "Anonymous";

        const city=

        localStorage.getItem("city")||

        "Unknown";

        await fetch("/comment",{

            method:"POST",

            headers:{

                "Content-Type":"application/json"

            },

            body:JSON.stringify({

                username,

                city,

                comment:text

            })

        });

        commentInput.value="";

        loadComments();

        showToast("Comment Posted");

    }

    catch(err){

        console.log(err);

    }

});

// ==========================================
// Like Comment
// ==========================================

async function likeComment(id){

    try{

        await fetch(`/like/${id}`,{

            method:"POST"

        });

        loadComments();

    }

    catch(err){

        console.log(err);

    }

}

// ==========================================
// Dislike Comment
// ==========================================

async function dislikeComment(id){

    try{

        const response=

        await fetch(`/dislike/${id}`,{

            method:"POST"

        });

        const data=await response.json();

        if(data.message){

            showToast(data.message);

        }

        loadComments();

    }

    catch(err){

        console.log(err);

    }

}

// ==========================================
// RELATED VIDEOS
// ==========================================

const relatedVideos=

document.getElementById("relatedVideos");

async function loadRelatedVideos(){

    try{

        const response=

        await fetch("/api/videos");

        const videos=

        await response.json();

        relatedVideos.innerHTML="";

        videos.forEach(video=>{

            if(video._id===videoId){

                return;

            }

            relatedVideos.innerHTML+=`

            <div

            class="related-card"

            onclick="openRelated('${video._id}')">

                <img

                src="${video.thumbnail}">

                <div class="related-info">

                    <h4>

                        ${video.title}

                    </h4>

                    <p>

                        ${video.channel}

                    </p>

                    <p>

                        ${video.views} Views

                    </p>

                </div>

            </div>

            `;

        });

    }

    catch(err){

        console.log(err);

    }

}

// ==========================================
// Open Related Video
// ==========================================

function openRelated(id){

    window.location.href=

    `watch.html?id=${id}`;

}

// ==========================================
// Initial Calls
// ==========================================

loadComments();

loadRelatedVideos();
// ==========================================
// SUBSCRIBE / UNSUBSCRIBE
// ==========================================

async function checkSubscription(){

    if(!token || !currentVideo) return;

    try{

        const response = await fetch(

            `/api/subscriptions/${currentVideo.uploadedBy}`,

            {

                headers:{

                    Authorization:token

                }

            }

        );

        const data = await response.json();

        if(data.subscribed){

            subscribeBtn.innerText="Subscribed";

            subscribeBtn.classList.add("subscribed");

        }

        loadSubscribers();

    }

    catch(err){

        console.log(err);

    }

}

// ==========================================
// LOAD SUBSCRIBERS
// ==========================================

async function loadSubscribers(){

    if(!currentVideo) return;

    try{

        const response = await fetch(

            `/api/subscriptions/count/${currentVideo.uploadedBy}`

        );

        const data = await response.json();

        subscriberCount.innerText=

        `${data.subscribers} Subscribers`;

    }

    catch(err){

        console.log(err);

    }

}

// ==========================================
// SUBSCRIBE BUTTON
// ==========================================

subscribeBtn.addEventListener("click",async()=>{

    if(!token){

        alert("Please login first.");

        location.href="login.html";

        return;

    }

    try{

        if(subscribeBtn.innerText==="Subscribe"){

            await fetch(

                `/api/subscriptions/${currentVideo.uploadedBy}`,

                {

                    method:"POST",

                    headers:{

                        Authorization:token

                    }

                }

            );

            subscribeBtn.innerText="Subscribed";

            subscribeBtn.classList.add("subscribed");

            showToast("Subscribed Successfully");

        }

        else{

            await fetch(

                `/api/subscriptions/${currentVideo.uploadedBy}`,

                {

                    method:"DELETE",

                    headers:{

                        Authorization:token

                    }

                }

            );

            subscribeBtn.innerText="Subscribe";

            subscribeBtn.classList.remove("subscribed");

            showToast("Unsubscribed");

        }

        loadSubscribers();

    }

    catch(err){

        console.log(err);

    }

});

// ==========================================
// KEYBOARD SHORTCUTS
// ==========================================

document.addEventListener("keydown",(e)=>{

    if(e.code==="Space"){

        e.preventDefault();

        if(videoPlayer.paused){

            videoPlayer.play();

        }

        else{

            videoPlayer.pause();

        }

    }

    if(e.key==="f"){

        if(videoPlayer.requestFullscreen){

            videoPlayer.requestFullscreen();

        }

    }

});

// ==========================================
// VIDEO ENDED
// ==========================================

videoPlayer.addEventListener("ended",()=>{

    showToast("Video Finished");

});

// ==========================================
// AUTO CHECK
// ==========================================

setTimeout(()=>{

    checkSubscription();

},1000);

// ==========================================
// AUTO REFRESH COMMENTS
// ==========================================

setInterval(()=>{

    loadComments();

},30000);

// ==========================================
// AUTO REFRESH SUBSCRIBERS
// ==========================================

setInterval(()=>{

    loadSubscribers();

},30000);

// ==========================================
// AUTO REFRESH RELATED VIDEOS
// ==========================================

setInterval(()=>{

    loadRelatedVideos();

},60000);

// ==========================================
// SHARE USING WEB API
// ==========================================

if(navigator.share){

    shareBtn.addEventListener("dblclick",()=>{

        navigator.share({

            title:currentVideo.title,

            text:currentVideo.description,

            url:window.location.href

        });

    });

}

// ==========================================
// ERROR HANDLING
// ==========================================

window.addEventListener("error",(e)=>{

    console.log(e.error);

});

// ==========================================
// END OF FILE
// ==========================================