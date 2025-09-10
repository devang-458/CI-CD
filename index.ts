import express from "express";
import cors from "cors";

const app = express();

app.get("/",(req: Request ,res: Response)=>{ 
	res.json("hello")
}) 

app.listen(3000,()=>{
console.log("server is running")
})
