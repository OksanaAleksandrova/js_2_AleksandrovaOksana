
fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then(users => {
        const usersContainer = document.getElementById('users-container');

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
        console.log('Error:', error);
    });
