const express = require('express');

const app= express();

const userModel = require("./models/user");
const postModel = require("./models/post");


app.get("/", function(req, res){
     res.send("its working");
})

app.get("/create", async function(req, res){
    let createUser = await userModel.create({
          name: 'anirban',
          email: 'abc@gmail.com'
     });

     res.send(createUser);
})

app.get("/post", async function(req, res){
    let createPost = await postModel.create({
          postName: "Abc",
          user: '699c6e14ef151c94ea44dc1d'
     });
 
     let user = await userModel.findOne({_id: "699c6e14ef151c94ea44dc1d" })
     user.post.push(createPost._id);
     await user.save();

     res.send({user, createPost});
})

app.listen(3000);