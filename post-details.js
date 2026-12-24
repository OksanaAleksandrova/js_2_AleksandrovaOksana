const params = new URLSearchParams(window.location.search);
const postId = params.get('id');

const postContainer = document.getElementById('post-container');
const commentsContainer = document.getElementById('comments-container');

// ------------ information about the post ------------

getJson(`https://jsonplaceholder.typicode.com/posts/${postId}`)
    .then(post => {

        postContainer.innerHTML = `
            <div class="post-details-card">
                <h2>Post ID: ${post.id}</h2>
                <p><b>User ID:</b> ${post.userId}</p>
                <p><b>Title:</b> ${post.title}</p>
                <p><b>Body:</b> ${post.body}</p>
            </div>
        `;

    })
    .catch(error => {
        console.error('Error:', error);
        showError(postContainer, 'Failed to load post');
    });


// ------------ receiving comments ------------

getJson(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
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
    .catch(error => {
        console.error('Error:', error);
        showError(commentsContainer, 'Failed to load comments');
    });
