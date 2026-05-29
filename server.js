const express = require("express");

const app = express();

const PORT = 3000;

app.use(express.json());

app.use(express.static("public"));

app.post("/profile", (req, res) => {

    const { name, bio, image } = req.body;

    res.json({
        profile: {
            name,
            bio,
            image
        }
    });

});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});