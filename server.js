const express = require("express");

const multer = require("multer");

const path = require("path");

const fs = require("fs");

const app = express();

app.use(express.static("public"));

app.use("/uploads", express.static("uploads"));

// STORAGE SETUP

const storage = multer.diskStorage({

    destination: function(req, file, cb){

        cb(null, "uploads/covers/");

    },

    filename: function(req, file, cb){

        cb(

            null,

            Date.now() + path.extname(file.originalname)

        );

    }

});

const upload = multer({ storage: storage });

// UPLOAD ROUTE

app.post("/upload", upload.single("bookImage"), (req, res) => {

    const books = JSON.parse(

        fs.readFileSync("books.json")

    );

    const newBook = {

        title: req.file.filename,

        cover: `/uploads/covers/${req.file.filename}`,

        pages: []

    };

    books.push(newBook);

    fs.writeFileSync(

        "books.json",

        JSON.stringify(books, null, 2)

    );

    res.json(newBook);

});

app.post("/addPage", upload.single("bookImage"), (req, res) => {

    const books = JSON.parse(

        fs.readFileSync("books.json")

    );

    const title = req.body.title;

    const book = books.find(

        b => b.title === title

    );

    if(!book){

        return res.status(404).send("Book not found");

    }

    const pagePath = `/uploads/covers/${req.file.filename}`;

    book.pages.push(pagePath);

    fs.writeFileSync(

        "books.json",

        JSON.stringify(books, null, 2)

    );

    res.json({

        page: pagePath

    });

});

// GET BOOKS

app.get("/books", (req, res) => {

    const books = JSON.parse(

        fs.readFileSync("books.json")

    );

    res.json(books);

});
app.delete("/deleteBook/:title", (req, res) => {

    let books = JSON.parse(

        fs.readFileSync("books.json")

    );

    const title = req.params.title;

    const book = books.find(

        b => b.title === title

    );

    if(!book){

        return res.status(404).send("Book not found");

    }

    // REMOVE COVER FILE

    const coverPath = "." + book.cover;

    if(fs.existsSync(coverPath)){

        fs.unlinkSync(coverPath);

    }

    // REMOVE PAGES

    book.pages.forEach(page => {

        const pagePath = "." + page;

        if(fs.existsSync(pagePath)){

            fs.unlinkSync(pagePath);

        }

    });

    // REMOVE BOOK ENTRY

    books = books.filter(

        b => b.title !== title

    );

    fs.writeFileSync(

        "books.json",

        JSON.stringify(books, null, 2)

    );

    res.send("Book deleted");

});
// START SERVER

app.listen(3000, () => {

    console.log("Server running on port 3000");

});