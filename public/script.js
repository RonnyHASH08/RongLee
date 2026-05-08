const upload = document.getElementById("bookUpload");

const library = document.getElementById("library");

const deleteSelected = document.getElementById("deleteSelected");

let books = [];

// DISPLAY BOOKS

function displayBooks(){

    library.innerHTML = "";

    books.forEach((book, index) => {

        const card = document.createElement("div");

        card.classList.add("book-card");

        card.dataset.index = index;

        card.innerHTML = `

            <img src="${book.cover}">

            <p>${book.title}</p>

        `;

        // Select card

        card.addEventListener("click", function(){

            card.classList.toggle("selected");

        });

        // Open book on double click

        card.addEventListener("dblclick", function(){

            localStorage.setItem(

                "selectedBook",

                JSON.stringify(book)

            );

            window.location.href = "book.html";

        });

        library.appendChild(card);

    });

}

// UPLOAD IMAGE

upload.addEventListener("change", function(event){

    const file = event.target.files[0];

    if(!file) return;

    const formData = new FormData();

    formData.append("bookImage", file);

    fetch("/upload", {

        method: "POST",

        body: formData

    })

    .then(res => res.json())

    .then(data => {

        books.push(data);

        displayBooks();

    })

    .catch(error => {

        console.log("UPLOAD FAILED");

        console.error(error);

    });

});

// DELETE SELECTED

deleteSelected.addEventListener("click", function(){

    const selectedCards = document.querySelectorAll(

        ".book-card.selected"

    );

    const selectedIndexes = [];

    selectedCards.forEach(card => {

        selectedIndexes.push(

            parseInt(card.dataset.index)

        );

    });

    // DELETE FROM BACKEND

    selectedIndexes.reverse().forEach(index => {

        fetch(

            `/deleteBook/${encodeURIComponent(books[index].title)}`,

            {

                method: "DELETE"

            }

        )

        .then(() => {

            books.splice(index, 1);

            displayBooks();

        })

        .catch(error => {

            console.error(error);

        });

    });

});

// LOAD BOOKS FROM SERVER

fetch("/books")

.then(res => res.json())

.then(data => {

    books = data;

    displayBooks();

});
