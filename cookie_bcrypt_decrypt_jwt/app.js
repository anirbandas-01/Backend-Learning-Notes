const cookieParser = require('cookie-parser');
const express = require('express');

const app = express();

const bcrypt = require('bcrypt');

const jwt = require('jsonwebtoken');

app.use(cookieParser());


app.get("/", function(req, res){

    res.cookie("name", "anirban");
    res.send("babar bichi fulko luchi");
})

app.get('/banani', function(req, res){
    console.log(req.cookies);
    res.send("its a banani dutta guys")
})

app.get('/anirban', function(req, res){
/*     bcrypt.genSalt(10, function(err, salt){

        bcrypt.hash("anirbwaan", salt, function(err, hash){
            console.log(hash);
        })
    })
 */
    /* bcrypt.compare("anirbwaan", "$2b$10$/E/Obq14WfGItI9XfzXJMuflP1n1b4rCf/MgVyfETfMagCno.f6xe", function(err, result){
        console.log(result);
    }) */ 

    let token = jwt.sign({email: "anirban@gmail.com"}, "secret");
    res.cookie("token", token);
    console.log(token);
    res.send("done")
})

app.get("/b", function(req, res){
    let data = jwt.verify(req.cookies.token, "secret");
    console.log(data);
})

app.listen(3000); 