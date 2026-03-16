const express=require('express');
const cors=require('cors');
const mongoose=require('mongoose');
const app=express();
const port=3000;
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb+srv://rajmanigautam478_db_user:rajmani1234@cluster0.gbppesl.mongodb.net/todo?retryWrites=true&w=majority&appName=Cluster0")
.then(()=>console.log("MongoDB connected"))
.catch(err=>console.log(err));


const Todo = require("./model/Todo");



app.get("/tasks", async (req, res) => {
  const tasks = await Todo.find();
  res.json(tasks);
});

app.post("/tasks", async (req, res) => {
  const newTask = new Todo({
    text: req.body.text
  });

  await newTask.save();
  res.json(newTask);
});


// DELETE task
app.delete("/tasks/:id", async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({message:"Deleted"});
});


app.listen(5000, () => {
  console.log("Server running on port 5000");
});