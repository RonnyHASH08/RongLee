const viewer = document.getElementById("bookViewer");

const upload = document.getElementById("addImages");

let book = JSON.parse(

    localStorage.getItem("selectedBook")

);

// DISPLAY BOOK

function displayPages(){

    viewer.innerHTML = "";

    // DISPLAY COVER

    const cover = document.createElement("img");

    cover.src = book.cover;

    cover.classList.add("book-image");

    viewer.appendChild(cover);

    // DISPLAY PAGES

    book.pages.forEach(page => {

        const img = document.createElement("img");

        img.src = page;

        img.classList.add("book-image");

        viewer.appendChild(img);

    });

}

// ADD NEW PAGE

upload.addEventListener("change", function(event){

    const file = event.target.files[0];

    if(!file) return;

    const formData = new FormData();

    // SEND IMAGE

    formData.append("bookImage", file);

    // SEND BOOK TITLE

    formData.append("title", book.title);

    fetch("/addPage", {

        method: "POST",

        body: formData

    })

    .then(res => res.json())

    .then(data => {

        // ADD PAGE TO CURRENT BOOK

        book.pages.push(data.page);

        // UPDATE LOCAL STORAGE

        localStorage.setItem(

            "selectedBook",

            JSON.stringify(book)

        );

        // REFRESH VIEWER

        displayPages();

    })

    .catch(error => {

        console.error(error);

    });

});

// INITIAL LOAD

displayPages();