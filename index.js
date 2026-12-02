const express = require("express");
const users = require("./MOCK_DATA.json");

const app = express();
const port = 8000;
//Routes
app.get("/api/users", (req, res) => {
    return res.json(users);
});
app
 .route("/api/users/:id")
 .get((req, res) => {
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id);
    return res.json(user);
})
.patch((req, res) => {
    
    return res.json({status: "Pending"});
})
.delete((req, res) => {
    return res.json({status: "Pending"});
});

app.post("/api/users", (req, res) => {

});

app.listen(port,() => console.log('Server is running on port: ${port}'));