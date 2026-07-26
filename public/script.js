 // =======================================
// Smart Comment Management System
// Part 1
// =======================================

// DOM Elements
const username = document.getElementById("username");
const city = document.getElementById("city");
const comment = document.getElementById("comment");
const postBtn = document.getElementById("postBtn");

const commentsDiv = document.getElementById("comments");

const totalComments = document.getElementById("totalComments");
const totalLikes = document.getElementById("totalLikes");

const search = document.getElementById("search");
const charCount = document.getElementById("charCount");

const toast = document.getElementById("toast");

// Character Counter
comment.addEventListener("input", () => {

    charCount.innerText = comment.value.length;

});

// Toast Notification
function showToast(message){

    toast.innerText = message;

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },3000);

}

// Loader
window.addEventListener("load",()=>{

    const loader=document.getElementById("loader");

    if(loader){

        loader.style.display="none";

    }

});

// Post Comment
postBtn.addEventListener("click", async ()=>{

    if(

        username.value.trim()==="" ||

        city.value.trim()==="" ||

        comment.value.trim()===""

    ){

        showToast("Please fill all fields.");

        return;

    }

    const response=await fetch("/comment",{

        method:"POST",

        headers:{

            "Content-Type":"application/json"

        },

        body:JSON.stringify({

            username:username.value,

            city:city.value,

            comment:comment.value

        })

    });

    const data=await response.json();

    showToast(data.message);

    username.value="";
        city.value="";
    comment.value="";
    charCount.innerText="0";

    loadComments();

});

// Live Search
search.addEventListener("keyup",()=>{

    const value=search.value.toLowerCase();

    const cards=document.querySelectorAll(".comment-box");

    cards.forEach(card=>{

        const text=card.innerText.toLowerCase();

        if(text.includes(value)){

            card.style.display="block";

        }

        else{

            card.style.display="none";

        }

    });

});

// Scroll To Top Button
const scrollBtn=document.createElement("button");

scrollBtn.id="scrollTop";

scrollBtn.innerHTML="⬆";

document.body.appendChild(scrollBtn);

window.addEventListener("scroll",()=>{

    if(window.scrollY>200){

        scrollBtn.style.display="block";

    }

    else{

        scrollBtn.style.display="none";

    }

});

scrollBtn.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

// ===== PART 2 CONTINUES FROM HERE =====
// =======================================
// Part 2
// =======================================

// Load Comments
async function loadComments(){

    try{

        const response=await fetch("/comments");

        const comments=await response.json();

        commentsDiv.innerHTML="";

        let likes=0;

        if(comments.length===0){

            commentsDiv.innerHTML=`
            <div class="comment-box">
                <h2>No Comments Yet 😔</h2>
                <p>Be the first person to post a comment.</p>
            </div>
            `;

            totalComments.innerText="0";
            totalLikes.innerText="0";

            return;

        }

        comments.forEach((c,index)=>{

            likes+=c.likes;

            const initials=c.username
            .split(" ")
            .map(word=>word[0])
            .join("")
            .toUpperCase();

            const colors=[
                "#2563eb",
                "#9333ea",
                "#059669",
                "#dc2626",
                "#f59e0b",
                "#0891b2",
                "#7c3aed"
            ];

            const avatarColor=colors[index%colors.length];

            const date=new Date(c.createdAt);

            commentsDiv.innerHTML+=`

            <div class="comment-box">

                <div class="comment-header">

                <div class="avatar"
              style="background:${avatarColor};">

              <span>${initials}</span>

                  </div>

                    <div>

                        <h3>

                        ${c.username}
                        <span style="color:#2563eb;"> ✔ </span>

                        </h3>

                        <small>

                        📍 ${c.city}

                        &nbsp; | &nbsp;

                        🕒 ${date.toLocaleString()}

                        </small>

                    </div>

                </div>

                <p class="comment-text">

                    ${c.comment}

                </p>

                <div class="actions">

    <button onclick="likeComment('${c._id}')">
        👍 Like (${c.likes})
    </button>

    <button onclick="dislikeComment('${c._id}')">
        👎 Dislike (${c.dislikes})
    </button>

    <button onclick="translateComment(this)">
        🌍 Translate
    </button>

    <button onclick="copyComment(this)">
        📋 Copy
    </button>

    <button onclick="shareComment(this)">
        📤 Share
    </button>

    <button onclick="favoriteComment(this)">
        ⭐ Favorite
    </button>

</div>

                <hr>

                <small>

                Comment #${index+1}

                </small>

            </div>

            `;

        });

        totalComments.innerText=comments.length;

        totalLikes.innerText=likes;

    }

    catch(error){

        console.log(error);

        showToast("Unable to load comments.");

    }

}
// =======================================
// Part 3
// =======================================

// Like Comment
async function likeComment(id){

    await fetch("/like/"+id,{
        method:"POST"
    });

    showToast("👍 Comment Liked");

    loadComments();

}

// Dislike Comment
async function dislikeComment(id){

    const response=await fetch("/dislike/"+id,{
        method:"POST"
    });

    const data=await response.json();

    showToast(data.message);

    loadComments();

}

// Copy Comment
function copyComment(button){

    const text=button.parentElement
    .parentElement
    .querySelector(".comment-text")
    .innerText;

    navigator.clipboard.writeText(text);

    showToast("📋 Comment Copied");

}

// Share Comment
function shareComment(button){

    const text=button.parentElement
    .parentElement
    .querySelector(".comment-text")
    .innerText;

    if(navigator.share){

        navigator.share({

            title:"Comment",

            text:text

        });

    }

    else{

        navigator.clipboard.writeText(text);

        showToast("📤 Copied for Sharing");

    }

}

// Favorite Comment
function favoriteComment(button){

    button.innerHTML="⭐ Favorited";

    button.style.background="#f59e0b";

    button.style.color="white";

    showToast("⭐ Added to Favorites");

}
// translateComment
async function translateComment(button){

    const commentText = button.parentElement
        .parentElement
        .querySelector(".comment-text");

    const originalText = commentText.innerText;

    try{

        const response = await fetch(
    `https://api.mymemory.translated.net/get?q=${encodeURIComponent(originalText)}&langpair=mr|en`
);
        const data = await response.json();

        if(data.responseData){

            commentText.innerText = data.responseData.translatedText;

            showToast("🌍 Translation Successful");

        }else{

            showToast("Translation not available");

        }

    }catch(error){

        console.log(error);

        showToast("Translation Failed");

    }

}

// Live Clock
function updateClock(){

    document.title=
    "🕒 "+
    new Date().toLocaleTimeString()+
    " | Smart Comment System";

}

setInterval(updateClock,1000);

// Auto Refresh
setInterval(()=>{

    loadComments();

},20000);

// Ctrl + Enter to Post
comment.addEventListener("keydown",(e)=>{

    if(e.ctrlKey && e.key==="Enter"){

        postBtn.click();

    }

});

// Input Animation
document.querySelectorAll("input,textarea")
.forEach(input=>{

    input.addEventListener("focus",()=>{

        input.style.transform="scale(1.02)";

    });

    input.addEventListener("blur",()=>{

        input.style.transform="scale(1)";

    });

});

// Typing Animation
const hero=document.querySelector(".hero h1");

if(hero){

    const text="Smart Comment Management System";

    hero.innerHTML="";

    let i=0;

    function typing(){

        if(i<text.length){

            hero.innerHTML+=text.charAt(i);

            i++;

            setTimeout(typing,70);

        }

    }

    typing();

}

// Welcome Toast
window.addEventListener("load",()=>{

    showToast("👋 Welcome to Smart Comment Management System");

});

// Load Comments on Startup
loadComments();