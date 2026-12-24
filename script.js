const usersContainer = document.getElementById('users-container');

// Get the list of users and display each one in a separate block.
getJson('https://jsonplaceholder.typicode.com/users')
    .then(users => {
        users.forEach(user => {
            const userBlock = document.createElement('div');

            userBlock.classList.add('user-card');

            userBlock.innerHTML = `
                <h3>ID: ${user.id}</h3>
                <p>Name: ${user.name}</p>
                <a href="user-details.html?id=${user.id}">
                    View details
                </a>
            `;

            usersContainer.appendChild(userBlock);
        });
    })

    .catch(error => {
        console.error('Error:', error);
        showError(usersContainer, 'Failed to load users');
    });
