
import fs from "fs";
import path from "path"
import type { IProduct } from "../types/product";
const filePath =path.join(process.cwd(),"./src/database/db.json");
// reason for using path.for join 
// why needed. 
export const productService=()=>{
    const result = fs.readFileSync(filePath,"utf-8");
    // console.log(result.toString());
    return JSON.parse(result) ; 
}

export const createProduct =(payLoad:IProduct[])=>{
    fs.writeFileSync(filePath,JSON.stringify(payLoad));//write object/json file directly on the file .-> stringigfy need must  
    
}