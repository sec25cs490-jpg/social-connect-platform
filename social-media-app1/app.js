function createPost() {
    const postText = document.getElementById("postText");
    const posts = document.getElementById("posts");

    const text = postText.value.trim();

    if (text === "") {
        alert("Please write something!");
        return;
    }

    const post = document.createElement("div");
    post.className = "post";

    const content = document.createElement("p");
    content.textContent = text;

    // Like button
    const likeButton = document.createElement("button");
let likes = 0;
let isLiked = false;

likeButton.textContent = "❤️ Like (0)";

likeButton.onclick = function () {
    if (!isLiked) {
        likes++;
        isLiked = true;
        likeButton.textContent = "❤️ Liked (" + likes + ")";
    } else {
        likes--;
        isLiked = false;
        likeButton.textContent = "🤍 Like (" + likes + ")";
    }
};

    // Comment section
    const commentInput = document.createElement("input");
    commentInput.placeholder = "Write a comment...";
    
    const commentButton = document.createElement("button");
    commentButton.textContent = "Comment";

    const comments = document.createElement("div");

    commentButton.onclick = function () {
        const comment = commentInput.value.trim();

        if (comment === "") {
            alert("Please write a comment!");
            return;
        }

        const newComment = document.createElement("p");
newComment.textContent = "💬 " + comment;

const deleteComment = document.createElement("button");
deleteComment.textContent = "❌";

deleteComment.onclick = function () {
    newComment.remove();
};

newComment.appendChild(deleteComment);
comments.appendChild(newComment);

        commentInput.value = "";
    };

    post.appendChild(content);
    const imageInput = document.getElementById("postImage");
const selectedImage = imageInput.files[0];

if (selectedImage) {
    const image = document.createElement("img");

    image.src = URL.createObjectURL(selectedImage);
    image.style.width = "100%";
    image.style.maxWidth = "300px";
    image.style.display = "block";
    image.style.marginTop = "10px";

    post.appendChild(image);
}

imageInput.value = "";
    const postTime = document.createElement("small");

postTime.textContent = "Posted on: " + new Date().toLocaleString();

post.appendChild(postTime);
    post.appendChild(likeButton);
    post.appendChild(commentInput);
    post.appendChild(commentButton);
    post.appendChild(comments);
const deleteButton = document.createElement("button");
deleteButton.textContent = "🗑️ Delete";

deleteButton.onclick = function () {
    let confirmDelete = confirm("Are you sure you want to delete this post?");

    if (confirmDelete) {
        post.remove();
        alert("Post deleted successfully!");
    }
};

post.appendChild(deleteButton);
const shareButton = document.createElement("button");
shareButton.textContent = "📤 Share";

shareButton.onclick = function () {
    const postContent = content.textContent;

    if (navigator.share) {
        navigator.share({
            title: "ConnectMe Post",
            text: postContent
        });
    } else {
        alert("Sharing is not supported in this browser!");
    }
};

post.appendChild(shareButton);
    if (posts.textContent.includes("No posts yet")) {
        posts.innerHTML = "";
    }

    posts.prepend(post);
    postText.value = "";
}
function editProfile() {
    let name = prompt("Enter your new name:");

    if (name !== null && name.trim() !== "") {
        document.getElementById("userName").textContent =
            "Welcome, " + name.trim() + "!";

        let savedUser = JSON.parse(
            localStorage.getItem("connectMeUser")
        );

        if (savedUser) {
            savedUser.username = name.trim();

            localStorage.setItem(
                "connectMeUser",
                JSON.stringify(savedUser)
            );
        }

        alert("Profile Updated Successfully! ❤️");
    }
}
let isFollowing = false;
let followers = 0;

function followUser() {
    const button = document.getElementById("followBtn");
    const count = document.getElementById("followerCount");

    if (!isFollowing) {
        isFollowing = true;
        followers++;
        button.textContent = "✓ Following";
    } else {
        isFollowing = false;
        followers--;
        button.textContent = "+ Follow";
    }

    count.textContent = followers;
}// Hide homepage when website opens
document.querySelector("header").style.display = "none";
document.querySelector("main").style.display = "none";
function showRegister() {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("registerPage").style.display = "block";
}

function showLogin() {
    document.getElementById("registerPage").style.display = "none";
    document.getElementById("loginPage").style.display = "block";
}

function registerUser() {
    const username = document.getElementById("regUsername").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPassword").value;

    if (username === "" || email === "" || password === "") {
        alert("Please fill all fields!");
        return;
    }

    if (!email.includes("@") || password.length < 6) {
        alert("Enter a valid email and password (minimum 6 characters)!");
        return;
    }

    const user = {
        username: username,
        email: email,
        password: password
    };

    localStorage.setItem("connectMeUser", JSON.stringify(user));

    alert("Registration Successful! ❤️");

    document.getElementById("regUsername").value = "";
    document.getElementById("regEmail").value = "";
    document.getElementById("regPassword").value = "";

    showLogin();
}
function loginUser() {
    const username = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value;
 if (username === "" || password === "") {
    alert("Please enter username and password!");
    return;
 }
    const savedUser = JSON.parse(
        localStorage.getItem("connectMeUser")
    );

    if (!savedUser) {
        alert("Please register first!");
        return;
    }

    if (
        username === savedUser.username &&
        password === savedUser.password
    ) {
        alert("Login Successful! ❤️");

        document.getElementById("loginPage").style.display = "none";
        document.querySelector("header").style.display = "block";
        document.querySelector("main").style.display = "block";

        document.getElementById("userName").textContent =
            "Welcome, " + savedUser.username + "!";
    } else {
        alert("Invalid username or password!");
    }
}function logoutUser() {
    document.getElementById("loginPage").style.display = "block";
    document.querySelector("header").style.display = "none";
    document.querySelector("main").style.display = "none";

    document.getElementById("loginUsername").value = "";
    document.getElementById("loginPassword").value = "";

    alert("Logged out successfully! ❤️");
}