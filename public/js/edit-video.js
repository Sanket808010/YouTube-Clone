// ==========================================
// Edit Video
// ==========================================

const token = localStorage.getItem("token");

if (!token) {
    alert("Please login first.");
    window.location.href = "login.html";
}

const params = new URLSearchParams(window.location.search);
const videoId = params.get("id");

// =============================
// Load Video Details
// =============================
async function loadVideo() {

    try {

        const response = await fetch(`/api/videos/${videoId}`);

        const video = await response.json();

        if (!response.ok) {

            alert(video.message);

            return;

        }

        document.getElementById("title").value = video.title;
        document.getElementById("description").value = video.description;
        document.getElementById("category").value = video.category;

    }

    catch (err) {

        console.log(err);

        alert("Unable to load video.");

    }

}

// =============================
// Update Video
// =============================
document.getElementById("editForm").addEventListener(
    "submit",
    async (e) => {

        e.preventDefault();

        const title = document.getElementById("title").value;
        const description = document.getElementById("description").value;
        const category = document.getElementById("category").value;

        try {

            const response = await fetch(`/api/videos/${videoId}`, {

                method: "PUT",

                headers: {

                    "Content-Type": "application/json",
                    Authorization: token

                },

                body: JSON.stringify({

                    title,
                    description,
                    category

                })

            });

            const data = await response.json();

            if (!response.ok) {

                alert(data.message);

                return;

            }

            document.getElementById("message").innerHTML =
                "✅ Video updated successfully.";

            setTimeout(() => {

                window.location.href = "studio.html";

            }, 1500);

        }

        catch (err) {

            console.log(err);

            alert("Unable to update video.");

        }

    }
);

// =============================
// Initialize
// =============================
loadVideo();