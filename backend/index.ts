import express from "express";
import { createClient } from "redis";
import { prisma } from "./db";
import cors from "cors";

const redisClient=createClient();

redisClient.connect().then(()=>{
    console.log("redis connected");
});

const app=express();
app.use(cors());

app.use(express.json());

app.post("/submission",async(req,res)=>{
    const userId=req.body.userId;
    const code=req.body.code;
    const language=req.body.language;

    //make entry in database
    //Imp Note we want the both things like creating submission and the redis push should done simultanuosly like transaction in postgres
    const respoance=await prisma.submission.create({
        data:{
            language,
            code,
            status:"Processing",
        }
    })
    //pushing the problem with solution in redis queue 
    redisClient.lPush("problems",JSON.stringify({SubmissionId:respoance.id,code,language}));

    res.status(200).json({
        submissionId:respoance.id,
        message:"Processing"
    })

})

app.get("/submission/:submissionId",async(req,res)=>{
    const submissionId=req.params.submissionId;

    const respoance=await prisma.submission.findFirst({
        where:{
            id:submissionId
        }
    })

    res.status(200).json({respoance:respoance})
})

app.listen(8080,()=>{
    console.log("App listining on port 8080");
    
});