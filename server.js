const express = require("express")
const app = express()

app.use(express.json())

let task=[]
app.get("/",(req,res)=>{
    res.send("Welcome")
})
app.get("/task",(req,res)=>{
   try {
     if(task.length==0) res.send("No task available")
     res.send(task)
   } catch (error) {
    res.send(error.massege)
   }
})

app.put("/task/:id",(req,res)=>{
   try {
    const id = req.params.id
   let utask = task.filter((t)=>t.id==id)
   if(!utask.length){
     res.send("task not found")
   }
   task = task.map((t)=> {
     if(t.id==id){
       return  {...t,...req.body}
     } else {
        return t
     }
 })
   res.send("task update")  
   } catch (error) {
    res.send(error.massege)
   }
})

app.post("/task",(req,res)=>{
    try {
        const {title,des,date,status="pending"} = req.body
        if(!title) res.send("title is required")
        task.push({id:task.length+1,title,des,date,status})
        res.send({id:task.length,title,des,date,status})
    } catch (error) {
         res.send(error.massege)
    }
})

app.delete("/task/:id",(req,res)=>{
  try {
    const id = req.params.id
    let utask = task.filter((t)=>t.id==id)
    if(!utask.length){
      res.send("task not found")
    }
    task = task.filter((t)=>t.id!=id)
    res.send("task deleted")
  } catch (error) {
     res.send(error.massege)
  } 
})

app.get("/task/pending",(req,res)=>{
  try {
      let pending = task.filter((t)=>t.status=="pending")
      if(pending.length){
          res.send(pending)
      } else {
          res.send("No pending task")
      }
  } catch (error) {
     res.send(error.massege)
  }
})

app.get("/task/complete",(req,res)=>{
    try {
        let complete = task.filter((t)=>t.status=="complete")
        if(complete.length){
            res.send(complete)
        } else {
            res.send("No complete task")
        }
    } catch (error) {
         res.send(error.massege)
    }
})

app.listen(3000,()=>{
    console.log("server listening on port 3000")
})
