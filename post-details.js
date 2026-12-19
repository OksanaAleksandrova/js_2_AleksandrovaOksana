
const params = new URLSearchParams(window.location.search);
const postId = params.get('id');

const postContainer = document.getElementById('post-container');
const commentsContainer = document.getElementById('comments-container');

// ------------ information about the post ------------

fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
    .then(response => response.json())
    .then(post => {

        postContainer.innerHTML = `
            <div class="post-card">
                <h2>Post ID: ${post.id}</h2>
                <p><b>User ID:</b> ${post.userId}</p>
                <p><b>Title:</b> ${post.title}</p>
                <p><b>Body:</b> ${post.body}</p>
            </div>
        `;

    })
    .catch(error => console.log(error));


// ------------ receiving comments ------------

fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
    .then(response => response.json())
    .then(comments => {

        comments.forEach(comment => {

            const commentBlock = document.createElement('div');

            commentBlock.classList.add('comment-card');

            commentBlock.innerHTML = `
                <h3>${comment.name}</h3>
                <p><b>ID:</b> ${comment.id}</p>
                <p><b>Post ID:</b> ${comment.postId}</p>
                <p><b>Email:</b> ${comment.email}</p>
                <p>${comment.body}</p>
            `;

            commentsContainer.appendChild(commentBlock);

        });

    })
    .catch(error => console.log(error));
