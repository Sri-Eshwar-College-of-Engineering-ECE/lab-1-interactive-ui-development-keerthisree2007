// ✅ Check if JS is loading
alert("JS Loaded Successfully");

function loadData() {
    console.log("Button Clicked ✅");

    fetch('https://jsonplaceholder.typicode.com/posts')
        .then(response => {
            console.log("Response received ✅");
            return response.json();
        })
        .then(data => {
            console.log("Data received ✅", data);

            const container = document.getElementById('container');
            container.innerHTML = "";

            data.slice(0, 10).forEach(post => {
                const div = document.createElement('div');
                div.classList.add('card');

                div.innerHTML = `
                    <h3>${post.title}</h3>
                    <p>${post.body}</p>
                `;

                container.appendChild(div);
            });
        })
        .catch(error => {
            console.error("Error ❌:", error);
            alert("Error fetching data");
        });
}