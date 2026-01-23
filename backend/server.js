const express = require('express');
const app = express();

app.get("/api/notes", (req, res) => {
    res.send('Hey, i am an upcoming backend developer');
})

app.listen(5000, () => {
    console.log('Server is running on port 5000');
})