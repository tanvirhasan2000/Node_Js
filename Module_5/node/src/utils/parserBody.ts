import type { IncomingMessage } from "node:http"

export const bodyParser=(req:IncomingMessage):Promise<any>=>{
    let body ="";
    return new Promise((resolve,reject)=>{
        req.on("data",(chunk)=>{
            body+=chunk;
        });
        req.on("end",()=>{// req.on -> event listener 
            try{
                resolve(JSON.parse(body))
            }catch(error){
                reject(error);
            }}
            )
        })
    }
