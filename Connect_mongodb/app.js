const express = require('express');

const app = express();

const userModel = require("./usermodel");

app.get("/", function(req, res){
    res.send("welcome");
})

app.get('/create', async (req, res)=>{

    let createUser = await userModel.create({
        name: "anirban das",
        username: "anirban",
        email: "anirban@gmail.com"
    })

    res.send(createUser);
})

app.get("/update", async (req, res) => {
    let updateUser = await userModel.findOneAndUpdate({username: "anirban"}, {name: "Anirban Das"}, {new: true});

    res.send(updateUser);
})

app.get("/users", async (req, res)=>{
    let users = await userModel.find();
    res.send(users);
})


app.get("/user", async (req, res)=> {
    //let user = await userModel.find({username: "banani"}); ////Its return only array and in array object and return empty array if empty database.
    let user = await userModel.findOne({username: "banani"});  //Its return only object and return null if empty database.

    res.send(user);
})


app.get("/delete", async (req, res)=>{
    let deleteUser = await userModel.findOneAndDelete({username: "anirban"});
    res.send(deleteUser);
})


app.listen(3000);