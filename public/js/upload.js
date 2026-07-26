 // =======================================
// Upload Video
// =======================================

// Check Login
requireLogin();

const uploadForm = document.getElementById("uploadForm");

uploadForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const token = localStorage.getItem("token");

    const formData = new FormData();

    formData.append(
        "title",
        document.getElementById("title").value
    );

    formData.append(
        "channel",
        document.getElementById("channel").value
    );

    formData.append(
        "category",
        document.getElementById("category").value
    );

    formData.append(
        "description",
        document.getElementById("description").value
    );

    formData.append(
        "thumbnail",
        document.getElementById("thumbnail").files[0]
    );

    formData.append(
        "video",
        document.getElementById("video").files[0]
    );

    try {

        const response = await fetch("/api/videos", {

            method: "POST",

            headers: {

                Authorization: token

            },

            body: formData

        });

        const data = await response.json();

        if (response.ok) {

            document.getElementById("message").style.color = "lime";
            document.getElementById("message").innerHTML =
                "✅ Video uploaded successfully!";

            uploadForm.reset();

            setTimeout(() => {

                window.location.href = "index.html";

            }, 1500);

        } else {

            document.getElementById("message").style.color = "red";
            document.getElementById("message").innerHTML =
                data.message || "Upload failed.";

        }

    } catch (err) {

        console.error(err);

        document.getElementById("message").style.color = "red";
        document.getElementById("message").innerHTML =
            "Server Error.";

    }

});