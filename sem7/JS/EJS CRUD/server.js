const express = require("express");
const db = require("./config/db.js");
const Student = require("./Models/student.model.js"); 
const session = require("express-session");
const app = express();

db();
app.set("view engine","ejs");
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(session({
    secret:"sdfsffsdfsfsdf",
    resave:false,
    saveUninitialized:false
}));

function requireLogin(req, res, next) {
    if (!req.session.userId) return res.redirect("/login");
    next();
}

app.get("/",requireLogin,async (req,res)=>{
    const StudentRecord =  await Student.find();
    res.render("student",{"StudentData":StudentRecord});
});

app.get("/CreateStudent",(req,res)=>{
    res.render("CreateStudent");
});

app.get("/StudentDetails/:id",async (req,res)=>{
    const StudentRecord = await Student.findOne({_id:req.params.id});
    if(!StudentRecord){
        res.status(404).send("Student not found");
    }
    res.render("DetailsStudents",{"StudentRecord":StudentRecord});
});

app.post("/student",async(req,res)=>{
    const {Name , Email , Password} = req.body;
    console.log(Name);
    const StudentRecord = new Student({
        Name:Name,
        Email:Email,
        password:Password
    }); 

    await StudentRecord.save();
    res.render("student");
});


app.get("/StudentDelete/:id",async(req,res)=>{
    const StudentRecord = await Student.findOne({_id:req.params.id});
    if(!StudentRecord){
        res.status(404).send("Student not found");
    }
    await Student.deleteOne(StudentRecord);

    const Studentrecord =  await Student.find();
    res.render("student",{"StudentData":Studentrecord});
});


app.get("/StudentEdit/:id", async (req,res)=>{
    const StudentRecord = await Student.findOne({_id:req.params.id});
    if(!StudentRecord){
        res.status(404).send("Student not found");
    }
    res.render("EditStudents",{"Studentrecord":StudentRecord});
});

app.post("/StudentEdit", async (req,res)=>{
    const {_id,Name,Email,Password} = req.body;
    const updatedStudent = await Student.findByIdAndUpdate(_id,{
        Name:Name,
        Email:Email,
        password:Password
    },
    {runValidators:true}
    );

    if(!updatedStudent) return res.status(404).send("errror in update");

    res.redirect("/");
});

app.get("/login",(req,res)=>{
   res.render("login");
});

app.post("/login",async(req,res)=>{
    const {Email , Password} = req.body;
    const user =  await Student.findOne({Email:Email,password:Password});
    if(!user) return req.status(404).send("User not found");

    req.session.userId = user._id.toString();
    res.redirect("/");

});

app.listen("8000",()=>{
    console.log("hellow server is running...");
});