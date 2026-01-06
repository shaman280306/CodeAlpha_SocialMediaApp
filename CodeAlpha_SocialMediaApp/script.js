function addPost() {
    const text = document.getElementById("postInput").value;
    if (text === "") return;

    const postDiv = document.createElement("div");
    postDiv.className = "post";
    postDiv.innerHTML = `
        <p>${text}</p>
        <button onclick="like(this)">Like</button>
        <span>0</span>
    `;

    document.getElementById("posts").appendChild(postDiv);
    document.getElementById("postInput").value = "";
}

function like(btn) {
    const count = btn.nextElementSibling;
    count.textContent = Number(count.textContent) + 1;
}