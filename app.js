require('dotenv').config();
const express=require('express');
const cors=require('cors');
const app=express();
const PORT=process.env.PORT ;
app.use(express.json());
app.use(cors());
let todos=[
    {id:1,task:"Finish week 4 slide", completed:false},
    {id:2 ,task:"Deploy API today",completed:true}
]
//GET 
app.get('/',(req,res)=>res.status(200).json(todos));


//POST new todo
app.post('/todos',(req,res)=>{
    const {task}=req.body;
    //Validation
    if(!task) return res.status(400).json({error:"Task required"});
    const newTodo =
        {
            id:todos.length + 1,
            task,
            completed:false
        }
    
    todos.push(newTodo);
    res.status(201).json(newTodo);
})
//Get One
app.get("/todos/:id",(req,res)=>{
    const id = parseInt(req.params.id);
    const todo=todos.find((t)=>t.id===id);
   if(!todo) return res.status(404).json({error:"Not found"}) 
    res.status(200).json(todo);
});
//Patch todo
app.patch("/todos/:id",(req,res)=>{
    const id = parseInt(req.params.id);
    const todo=todos.find((t)=>t.id===id);
   if(!todo) return res.status(404).json({error:"Not found"}) 
    Object.assign(todo,req.body)
    res.status(200).json(todo);
});
//Delete todo
app.delete("/todos/:id",(req,res)=>{
    const id = parseInt(req.params.id);
    const lenBefore=todos.length;
    todos=todos.filter((t)=>t.id!==id);
    if(todos.length===lenBefore) return res.status(404).json({error:"Not found"}) 
    res.status(200).json({message:"Deleted successfully"});
});
app.listen(PORT,()=>console.log(`API alive on ${PORT}`));