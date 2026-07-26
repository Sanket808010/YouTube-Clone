// ==========================================
// YouTube Studio Analytics
// ==========================================

const token = localStorage.getItem("token");

const totalVideos =
document.getElementById("totalVideos");

const totalViews =
document.getElementById("totalViews");

const totalLikes =
document.getElementById("totalLikes");

const avgViews =
document.getElementById("avgViews");

const table =
document.getElementById("videoTable");

// ==========================================
// LOAD ANALYTICS
// ==========================================

async function loadAnalytics(){

    try{

        const response = await fetch(

            "/api/videos/my/videos",

            {

                headers:{

                    Authorization:token

                }

            }

        );

        const videos = await response.json();

        table.innerHTML = "";

        let views = 0;
        let likes = 0;

        totalVideos.innerText = videos.length;

        videos.forEach(video=>{

            views += video.views;
            likes += video.likes;

            table.innerHTML += `

            <tr>

                <td>${video.title}</td>

                <td>${video.views}</td>

                <td>${video.likes}</td>

                <td>${video.category}</td>

            </tr>

            `;

        });

        totalViews.innerText = views;

        totalLikes.innerText = likes;

        if(videos.length>0){

            avgViews.innerText =
            Math.round(views/videos.length);

        }

        else{

            avgViews.innerText = 0;

        }

    }

    catch(err){

        console.log(err);

        alert("Unable to load analytics.");

    }

}

// ==========================================
// REFRESH EVERY 30 SECONDS
// ==========================================

setInterval(loadAnalytics,30000);

// ==========================================
// INITIAL LOAD
// ==========================================

loadAnalytics();