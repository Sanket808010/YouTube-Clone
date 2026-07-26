const token = localStorage.getItem("token");

const container =
document.getElementById("notificationContainer");

async function loadNotifications(){

    const response = await fetch(

        "/api/notifications",

        {

            headers:{

                Authorization:token

            }

        }

    );

    const notifications = await response.json();

    container.innerHTML="";

    if(notifications.length===0){

        container.innerHTML="<h2>No Notifications</h2>";

        return;

    }

    notifications.forEach(n=>{

        container.innerHTML+=`

        <div class="notification">

            <h3>

                ${n.title}

            </h3>

            <p>

                ${n.message}

            </p>

            <small>

                ${new Date(n.createdAt).toLocaleString()}

            </small>

            <div class="buttons">

                <button

                class="read"

                onclick="markRead('${n._id}')">

                ✓ Read

                </button>

                <button

                class="delete"

                onclick="removeNotification('${n._id}')">

                Delete

                </button>

            </div>

        </div>

        `;

    });

}

async function markRead(id){

    await fetch(

        `/api/notifications/${id}`,

        {

            method:"PUT",

            headers:{

                Authorization:token

            }

        }

    );

    loadNotifications();

}

async function removeNotification(id){

    await fetch(

        `/api/notifications/${id}`,

        {

            method:"DELETE",

            headers:{

                Authorization:token

            }

        }

    );

    loadNotifications();

}

loadNotifications();