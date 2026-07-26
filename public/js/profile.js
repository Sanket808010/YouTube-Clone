requireLogin();

const user = getUser();

document.getElementById("userName").innerText = user.name;
document.getElementById("userEmail").innerText = user.email;

async function loadMyVideos() {

    try {

        const response = await fetch("/api/videos");

        const videos = await response.json();

        const container = document.getElementById("myVideos");

        container.innerHTML = "";

        let totalViews = 0;
        let totalLikes = 0;
        let count = 0;

        videos.forEach(video => {

            if (video.channel === user.name) {

                count++;
                totalViews += video.views;
                totalLikes += video.likes;

                container.innerHTML += `

                <div class="video-card">

                    <img src="${video.thumbnail}">

                    <h3>${video.title}</h3>

                    <p>${video.views} views</p>

                </div>

                `;

            }

        });

        document.getElementById("totalVideos").innerText = count;
        document.getElementById("totalViews").innerText = totalViews;
        document.getElementById("totalLikes").innerText = totalLikes;

        if (count === 0) {

            container.innerHTML =
            "<p>You haven't uploaded any videos yet.</p>";

        }

    } catch (err) {

        console.log(err);

    }

}

loadMyVideos();