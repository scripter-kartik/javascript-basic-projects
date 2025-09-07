const profilePic = document.querySelector('.profile'); 
const submitBtn = document.getElementById('Submit');

async function getProfile() {
    const usernameInput = document.getElementById('Search').value.trim();
    if (!usernameInput) {
        alert("Please enter a username!");
        return;
    }

    try {
        const response = await fetch(`https://api.github.com/users/${usernameInput}`);
        const data = await response.json();

        if (data.avatar_url) {
            profilePic.innerHTML = `
                <h3>${data.login}</h3>
                <img src="${data.avatar_url}" alt="${data.login}'s avatar" width="250">
                <p><a href="${data.html_url}" target="_blank">View Profile</a></p>
            `;
        } else {
            profilePic.innerHTML = "User not found!";
        }
    } catch (error) {
        console.error("Error fetching profile:", error);
        profilePic.innerHTML = "Failed to fetch profile!";
    }
}

submitBtn.addEventListener('click', getProfile)
