import { FileSystemRouter } from "bun";
import { createClient } from "redis";
import fs from "fs"
import { spawn } from "child_process";
import { Prisma } from "./generated/prisma/client";
import { prisma } from "./db";
import { updateSubmission } from "./function";

const client = createClient();

client.connect().then(async () => {
    while (1) {
        const respoance = await client.rPop("problems");

        if (!respoance) {
            await new Promise((r) => setTimeout(r, 1000));
            continue;
        }
        const parsed = JSON.parse(respoance);
        const code = parsed.code;
        const submissionId = parsed.SubmissionId

        if (parsed.language === "cpp") {
            console.log("solving the cpp problem of Submission id:", submissionId);
            const filePath = __dirname + "/code/a.cpp";
            fs.writeFileSync(filePath, code);
            const compiler = spawn("g++", [filePath, "-o", "./code/out"]); //node creats child process and after process finishes node emits "exit"
            //checking compiler Error
            let compileError = "";

            compiler.stderr.on("data", (chunk) => {
                compileError += chunk.toString();
            })

            //we want only after compling the code then go to next
            //if we not do that it immediately Node starts the compiler and immediately moves to the next line
            let compilationSucceeded=null;
            await new Promise<void>((resolve) => {
                compiler.on("close", async (code) => {
                    if (code !== 0) { 
                        compilationSucceeded=false;
                         await prisma.submission.update({
                            where: {
                                id: submissionId
                            }, data: {
                                status: "Failure",
                                output: compileError
                            }
                        });
                    } 
                    resolve();
                })
            })
            //if any error then go back to the loop take next one
             if(!compilationSucceeded){
                    continue;
                }
            //run the code in "./code/out"
            const respoance = spawn("./code/out");

            let output = "";
            let errorOutput = "";

            respoance.stdout.on("data", (chunk) => {
                //here problem we getting result in chunk how can we ensure the data has been completed in chunk now
                console.log(chunk.toString());
                output += chunk.toString();
            })

            //on error
            respoance.stderr.on("data", (chunk) => {
                console.log(`error ${chunk.toString()}`);
                errorOutput += chunk.toString();
            })


            //now here we want the code does not go further until it complete this task

            //for that we use Promise
            await updateSubmission(respoance,submissionId);
        }

        if (parsed.language === "js") {
            //declare filepath
            const filePath = __dirname + "/code/a.js";
            //dump code into that file using writefileSync
            fs.writeFileSync(filePath, code);
            //execute that code using spawn
            const respoance = spawn("node", [filePath]);

           

           
            await updateSubmission(respoance,submissionId);
            
        }

        if (parsed.language === "py") {
            //declare filepath
            const filePath = __dirname + "/code/a.py";
            //dump code into that file using writefileSync
            fs.writeFileSync(filePath, code);
            //execute that code using spawn
            const respoance = spawn("python3", [filePath]);

          await updateSubmission(respoance,submissionId); 
          
        }
    }
})























//psudo code
// /createClient from redis
// client.connect.then(
// perform the loop when the client is connected)
//while(true) always runs
//store the repoance of client/Rpop 
//stops for 2-3 seconds if respoance is empty and then countinue the loop
//check languahe and perform the compute tadk with solutuion same for other languages done