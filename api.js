// Request + verification that the server responded successfully
function getJson(url) {
    return fetch(url).then(response => {
        if (!response.ok) {
            throw new Error(`Request Error: ${response.status}`);
        }
        return response.json();
    });
}

// Displays an error message to the user within the appropriate container
function showError(container, message) {
    container.innerHTML = `<p class="error-message">${message}</p>`;
}
