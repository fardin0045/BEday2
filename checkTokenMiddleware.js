let pass="1234";
let token = "1234";
let getToken = (req, res, next)=>{
    if(req.query.token === ""|| req.query.token === undefined){
        res.send({message: "Token is required"});
    } 
    if(req.query.token !== token){
        res.send({message: "Invalid token"});
    }
    if(req.query.pass === "" || req.query.pass === undefined){
        res.send({
            message:"Password is required"
        })
    }
    if(req.query.pass !== pass){
        res.send({
            message:"Invalid Password"
        })
    }
    next();
}
module.exports = { getToken };