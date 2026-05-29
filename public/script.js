const form = document.getElementById("profileForm");

const profileCard = document.getElementById("profileCard");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const name = document.getElementById("name").value;

    const bio = document.getElementById("bio").value;

    const image = document.getElementById("image").value;

    const response = await fetch("/profile", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name,
            bio,
            image
        })

    });

    const data = await response.json();

    profileCard.innerHTML = `
    
        <div class="card">

            <img src="${data.profile.image}" alt="Profile Image">

            <h2>${data.profile.name}</h2>

            <p>${data.profile.bio}</p>

        </div>
    `;
});