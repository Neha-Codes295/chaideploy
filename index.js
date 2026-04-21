require('dotenv').config();

const express = require('express');
// import express from 'express';
// diff syntax for commonjs and es modules, we will use commonjs for this project

const app = express();

const port = 4000;

const githubData = {
    login: "Neha-Codes295",
    id: 172993201,
    node_id: "U_kgDOCk-qsQ",
    avatar_url: "https://avatars.githubusercontent.com/u/172993201?v=4",
    gravatar_id: "",
    url: "https://api.github.com/users/Neha-Codes295",
    html_url: "https://github.com/Neha-Codes295",
    followers_url: "https://api.github.com/users/Neha-Codes295/followers",
    following_url: "https://api.github.com/users/Neha-Codes295/following{/other_user}",
    gists_url: "https://api.github.com/users/Neha-Codes295/gists{/gist_id}",
    starred_url: "https://api.github.com/users/Neha-Codes295/starred{/owner}{/repo}",
    subscriptions_url: "https://api.github.com/users/Neha-Codes295/subscriptions",
    organizations_url: "https://api.github.com/users/Neha-Codes295/orgs",
    repos_url: "https://api.github.com/users/Neha-Codes295/repos",
    events_url: "https://api.github.com/users/Neha-Codes295/events{/privacy}",
    received_events_url: "https://api.github.com/users/Neha-Codes295/received_events",
    type: "User",
    user_view_type: "public",
    site_admin: false,
    name: "Neha",
    company: null,
    blog: "https://nehaportfolio-bay.vercel.app/",
    location: "Punjab, India",
    email: null,
    hireable: null,
    bio: null,
    twitter_username: null,
    public_repos: 35,
    public_gists: 0,
    followers: 5,
    following: 3,
    created_at: "2024-06-16T16:45:48Z",
    updated_at: "2026-04-15T07:38:47Z"
}

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/linkedin', (req, res) => {
    res.send('Linkedin Neha');
})

app.get('/login', (req, res) => {
    res.send('<h1>Please login to access this page</h1>')
})
// Not works
// restart server then works
// Hot reload is not working, we can use nodemon for that, install nodemon globally and then use nodemon index.js to start the server, it will automatically restart the server when we make changes to the code

app.get('/github', (req, res) => {
    res.json(githubData);
})

app.listen(process.env.PORT, () => {
    console.log(`Example app listening at http://localhost:${process.env.PORT}`);
});