const token = localStorage.getItem("token");

const historyContainer =
document.getElementById("historyContainer");

async function loadHistory(){

    const response = await fetch("/api/history",{

        headers:{
            Authorization:token
        }

    });

    const history = await response.json();

    historyContainer.innerHTML="";

    if(history.length===0){

        historyContainer.innerHTML="<h2>No History Found</h2>";

        return;

    }

    history.forEach(item=>{

        const video=item.video;

        historyContainer.innerHTML+=`

        <div
        class="video"
        onclick="watch('${video._id}')">

            <img src="${video.thumbnail}">

            <div class="info">

                <h2>${video.title}</h2>

                <p>${video.channel}</p>

                <p>${video.views} Views</p>

            </div>

        </div>

        `;

    });

}

function watch(id){

    location.href=`watch.html?id=${id}`;

}

async function clearHistory(){

    if(!confirm("Clear History?")) return;

    await fetch("/api/history",{

        method:"DELETE",

        headers:{

            Authorization:token

        }

    });

    loadHistory();

}

loadHistory();