const express = require("express");
const cors = require("cors");
const db = require("./config/db");
const Bye = require("./models/Bye.model");
const app = express();
db();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.post("/Bye",async(req,res)=>{
    const { Name } = req.body;
    const newBye = new Bye({
        Name:Name
    });
    await newBye.save();
    res.status(201).json(newBye);
});

app.get("/Bye",async(req,res)=>{
    const allBye = await Bye.find();
    if(allBye == null) res.status(404).send("not found");
    res.status(200).json(allBye);
});

app.get("/Bye/:id",async(req,res)=>{
    const allBye = await Bye.findOne({_id:req.params.id});
    if(allBye == null) res.status(404).send("not found");
    res.status(200).json(allBye);
});

app.put("/Bye/:id",async(req,res)=>{
    const { Name } = req.body;
    const UpdatedBye = await Bye.findByIdAndUpdate(
        req.params.id,
        {Name},
        {runValidators:true,new:true}
    );
    if(UpdatedBye == null) return res.status(404).send("not found");
    res.status(200).json(UpdatedBye);
});

app.delete("/Bye/:id",async(req,res)=>{
    const deletedBye = await Bye.findByIdAndDelete(req.params.id);
    if(deletedBye == null) return res.status(404).send("not found");
    res.status(200).json(deletedBye);
});


app.listen(8000,()=>{
    console.log("Server is runnding");
});