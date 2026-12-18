
const params = new URLSearchParams(window.location.search);
const userId = params.get('id');

const userContainer = document.getElementById('user-container');

fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
    .then(response => response.json())
    .then(user => {
        userContainer.innerHTML = `
            <div class="user-card">
                <h2>${user.name}</h2>
                <p><b>ID:</b> ${user.id}</p>
                <p><b>Username:</b> ${user.username}</p>
                <p><b>Email:</b> ${user.email}</p>
                <p><b>Phone:</b> ${user.phone}</p>
                <p><b>Website:</b> ${user.website}</p>

                <h3>Address</h3>
                <p>Street: ${user.address.street}</p>
                <p>Suite: ${user.address.suite}</p>
                <p>City: ${user.address.city}</p>
                <p>Zipcode: ${user.address.zipcode}</p>
                <p>Geo: ${user.address.geo.lat}, ${user.address.geo.lng}</p>

                <h3>Company</h3>
                <p>Name: ${user.company.name}</p>
                <p>Catch Phrase: ${user.company.catchPhrase}</p>
                <p>BS: ${user.company.bs}</p>
            </div>
        `;
    })
    .catch(error => console.log(error));
