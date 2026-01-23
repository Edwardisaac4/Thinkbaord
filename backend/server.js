const express = require('express');
const app = express();

app.get("/api/notes", (req, res) => {
    res.send('Hey there! I am Isaac a beginner full stack developer');
})

app.listen(5000, () => {
    console.log('Server is running on port 5000');
})