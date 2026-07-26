const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {

        const response = await fetch("/api/auth/signup", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name,
                email,
                password
            })

        });

        const data = await response.json();

        document.getElementById("message").innerHTML = data.message;

        if (response.ok) {

            document.getElementById("message").style.color = "lime";

            setTimeout(() => {

                window.location.href = "login.html";

            }, 1500);

        } else {

            document.getElementById("message").style.color = "red";

        }

    } catch (err) {

        console.log(err);

        document.getElementById("message").style.color = "red";
        document.getElementById("message").innerHTML =
            "Server Error";

    }

});