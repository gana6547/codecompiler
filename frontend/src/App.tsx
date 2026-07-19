import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { APITester } from "./APITester";
import "./index.css";

import logo from "./logo.svg";
import reactLogo from "./react.svg";
import { Button } from "./components/ui/button";
import { Axis3DIcon } from "lucide-react";
import { useRef, useState } from "react";
import axios from "axios";

 const BACKEND_URL="http://localhost:8080";

 enum language{
  cpp,
  js,
  py
 }

 const BOILERPLATES = {
  js: `console.log("Hello World");`,

  python: `print("Hello World")`,

  cpp: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello World";
    return 0;
}`
};


export function App() {
 
  const textAreaRef=useRef<HTMLTextAreaElement>(null);
  const [status,setStatus]=useState("Processing");
  const [output,setOutput]=useState();
  const [error,setError]=useState();
  const [language,setlanguage]=useState("js");
  const [code,setCode]=useState(BOILERPLATES.js);

  async function getsubmissionStatus(submissionId:string){
  const respoance=await axios.get(`${BACKEND_URL}/submission/${submissionId}`);
  if(respoance.data.respoance.status !== "Processing"){
      setStatus(respoance.data.respoance.status);
      setOutput(respoance.data.respoance.output);
      setError(respoance.data.respoance.stederr);

  }else{
    //after some seconds passed again send the get request
    await new Promise(r=> setTimeout(r,2000));
    await getsubmissionStatus(submissionId)
  }
}
  
  return (
    <div className="h-screen w-screen flex">
      <div className="h-screen flex-1 ">
        <div className="flex justify-between">
          <div>
            <Button onClick={() =>{setlanguage("cpp") ; setCode(BOILERPLATES.cpp);}} variant={language === "cpp" ? "destructive" :"outline"}>C++</Button>
            <Button  onClick={() =>{setlanguage("js") ; setCode(BOILERPLATES.js)}} variant={language === "js" ? "destructive" :"outline"}>javascript</Button>
            <Button  onClick={() =>{setlanguage("py") ; setCode(BOILERPLATES.python)}} variant={language === "py" ? "destructive" :"outline"}>python</Button>
            <div>Selected language:
            {language}
          </div>
          </div>
          <div>
            <Button onClick={async()=>{
                const respoance= await axios.post(`${BACKEND_URL}/submission`,{
                  "code":textAreaRef.current!.value,
                  "language":language
                })

                  await getsubmissionStatus(respoance.data.submissionId);
                
            }}>Submit</Button>
          </div>

        </div>

        <textarea value={code} ref={textAreaRef} className="bg-white w-full border rounded m-4 p-4 " rows={500} />
      </div>
      <div className="flex-1 h-screen bg-pink-300">
            <div>Status:
              {status}
            </div>
            <div>Output:
              {output}
            </div>
             <div>Output:
              {error ? error :" no error"}
            </div>
      </div>
    </div>
  );
}

export default App;
