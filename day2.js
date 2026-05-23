let express =require("express");
const { getToken } = require("./checkTokenMiddleware");
let app = express();

app.get("/", (req, res) => {
    res.send("Welcome to Node JS");
});

app.get('/about',getToken, (req, res)=>{
    res.send({name: "John", age: 30, city: "New York",
        skills: ["JavaScript", "Node.js", "Express",
            {name: "React", experience: 2 }]});    
})
app.get('/contact', (req,res)=>{
    res.send({email: "john@example.com", phone: "123-456-7890"});
})
app.post('/login', (req, res)=>{
    res.send({id: 1, message: "Login successful"});
})
app.get('/login/:id',(req, res)=>{
    let id = req.params.id;
    let name = req.params.name;
    res.send({id: id, name: name, message: "User ID received"});
    
})
app.listen("8000")