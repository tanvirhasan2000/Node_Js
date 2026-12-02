import type { IncomingMessage, ServerResponse } from "node:http";
import productController from "../controllers/product.controller";

const routeHandler=(req:IncomingMessage,res:ServerResponse)=>{
    
    const url =req.url;
    const method=req.method;
    if(url==="/" && method ==="GET"){
        // console.log("this root Route . ");
        res.writeHead(200,{
            "content-Type":"application/json"
        });
        res.end(JSON.stringify({message:"this is root route .... "}))
    }else if(url?.startsWith("/products")){
        // res.writeHead(200,{
        //     "content-type":"application/json"
        // });
        // res.end(JSON.stringify({message:"this is root product page"}))

        productController(req,res);
    }
    else{
        // console.log("This is not defined");
        res.writeHead(404,{
            "content-type":"application/json"
        });
        res.end(JSON.stringify({message:"Not Found ."}))
    }
}
export default routeHandler;