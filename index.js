const express = require('express');
const { v4: uuidv4 } = require('uuid');
const app = express();
const port = 3002;
const path = require('path');
const methodOverride = require('method-override');


app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));

// Set EJS as the templating engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

let posts = [
    {
        id: uuidv4(),
        username: "akriti",
        content: "hello"
    },
    {
        id: uuidv4(),
        username: "apnacollege",
        content: "hello from apnacollege"
    },
    {
        id: uuidv4(),
        username: "doe",
        content: "hello from doe"
    }
];

app.get('/posts', (req, res) => {
    res.render("index.ejs" , { posts: posts });
});

app.get('/posts/new', (req, res) => {
    res.render("new.ejs");
});

app.post('/posts', (req, res) => {
    let { username, content } = req.body;
    // // let newId = uuidv4();
    let id = uuidv4();
    posts.push({ id, username, content });
    res.redirect('/posts');
});

app.get('/posts/:id', (req, res) => {
    let { id } = req.params;
    let post = posts.find(p => p.id === id);
     if (!post) {
        return res.status(404).send('Post not found');
    }
        res.render("show.ejs", { post: post });
    
});

app.patch('/posts/:id', (req, res) => {
    let { id } = req.params;
    let newContent = req.body.content;
    let post = posts.find(p => p.id === id);
    if (!post) {
        return res.status(404).send('Post not found');
    }
    post.content = newContent;
    console.log(post);
    res.redirect("/posts");
});

// app.get('/posts/:id/edit', (req, res) => {
//     let { id } = req.params;
//     let post = posts.find(p => p.id === parseInt(id));
//     res.render("edit.ejs", { post: post });
// });

app.get('/posts/:id/edit', (req, res) => {
    let { id } = req.params;
    let post = posts.find(p => p.id === id);

    if (!post) {
        return res.status(404).send('Post not found');
    }

    res.render("edit.ejs", { post });
});


app.delete('/posts/:id', (req, res) => {
    let { id } = req.params;
    posts = posts.filter(p => p.id !== id);
    res.redirect("/posts");
});

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
