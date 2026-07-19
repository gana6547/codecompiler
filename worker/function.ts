import { prisma } from "./db";
import { type ChildProcessWithoutNullStreams } from "child_process";

export const updateSubmission =
    (respoance: ChildProcessWithoutNullStreams,
        submissionId: string
    ): Promise<void> => {

        //now we declare one variable for putput and another for error
        let output = "";
        let errorOutput = "";

        //result show using stout.on
        respoance.stdout.on("data", (chunk) => {
            output += chunk.toString();
            console.log(output)
        })


        // store error in varibale
        respoance.stderr.on("data", (chunk) => {
            errorOutput += chunk.toString();
            console.log("Error:", errorOutput);
        })

        
        return new Promise<void>((resolve, reject) => {
            //use "close" beacuse it fires after stdout/stderr streams are fully flushed.
            respoance.on("close", async (code) => {
                 const match = errorOutput.match(
                /(ReferenceError|TypeError|SyntaxError|RangeError|Error):.*$/m
             );
                try {
                    if (code === 0) {
                        await prisma.submission.update({
                            where: {
                                id: submissionId
                            }, data: {
                                status: "Success",
                                output: output
                            }
                        })

                    } else {
                        await prisma.submission.update({
                            where: {
                                id: submissionId
                            }, data: {
                                status: "Failure",
                                output: match ? match[0] : "error",
                            }
                        })

                    }
                    resolve();
                } catch (error) {
                    reject(error);
                }
            })

        })
    }


// arguments =repoaance,submissionId,output,errorOutput