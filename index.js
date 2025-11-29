import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;
let blogArr = [];

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

//Home Page
app.get("/", (req, res) => {
    // blogArr.push({title: "New Blog", content: "Sasikumar is a Developer"});
    res.render("index.ejs", {arr: blogArr});
});

//Create Page
app.get("/create", (req, res) => {
    res.render("create.ejs");
});

//Publish
app.post("/submit", (req, res) => {
    if (req.body["title"] || req.body["content"]) {
        blogArr.push({title: req.body["title"], content: req.body["content"]});
    }
    res.redirect("/");
});

//view
app.post("/view", (req, res) => {
    const idx = parseInt(req.body.button);
    res.render("view.ejs", {title: blogArr[idx].title, content: blogArr[idx].content});
});

//edit
app.post("/edit", (req, res) => {
    const idx = parseInt(req.body.button);
    res.render("edit.ejs", {title: blogArr[idx].title, content: blogArr[idx].content, id: idx});
});

//save edited data
app.post("/save", (req, res) => {
    if (req.body["title"] || req.body["content"] || req.body["id"]) {
        const idx = parseInt(req.body.id);
        blogArr[idx].title = req.body.title;
        blogArr[idx].content = req.body.content;
    }
    res.redirect("/");
})
//delete
app.post("/delete", (req, res) => {
    const idx = parseInt(req.body.button);
    blogArr.splice(idx, 1);
    res.redirect("/");
});

//contact page
app.get("/contact", (req, res) => {
    res.render("contact.ejs");
});

//Server listening to port:3000
app.listen(port, () => {
    console.log("Server started running in " + port);
});