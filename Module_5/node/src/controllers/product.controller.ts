import type { IncomingMessage, ServerResponse } from "node:http";
import {createProduct, productService} from "../service/product.service";
import type { IProduct } from "../types/product";
import { json } from "node:stream/consumers";
import { bodyParser } from "../utils/parserBody";
import { create } from "node:domain";


const productController=async(req:IncomingMessage,res:ServerResponse)=>
    {
        /// product -> get , post , put 
        const url= req.url;
        const method=req.method;
        // get al product . 

        // getting product singly 
         const urlParams= url?.split("/");//url কে সব আলাদা করে নিছহি 
         const id=urlParams&& urlParams[1]==="products"?Number(urlParams[2]):null;



        if(url==="/products"&& method ==="GET"){
            const products = productService()
            res.writeHead(200,{
            "content-type":"application/json"
           });
            res.end(JSON.stringify({message:"Prodct retrivied successfully",
                data:products
            }))
        }else if(method==='GET' && id!==null){
            const products = productService();
            console.log(products);
            // const product = products.find((p:IProduct)=>p.id===id);
            const product = Array.isArray(products)
        ? products.find((p: IProduct) => String(p.id) === String(id))
        : undefined;
            console.log(product);
            res.writeHead(200,{
                "Content-Type":"application/json"
            });
            res.end(
                JSON.stringify({
                    message:"Product retrivied Succefully..",
                    data:product
                })
            )
        }else if(method ==="POST" && url==="/products"){
            
            const body=await bodyParser(req);

            const newProduct ={
                id:Date.now(),
                ...body,
            }
            const products=productService();// old array 
            products.push(newProduct);// new array 
            createProduct(products);// sending to file system to write 


            console.log(body);
            res.writeHead(201,{"Content-Type":"application/json"});
            res.end(
                JSON.stringify({
                    message:"Product Created Successfully",
                })
            )
        }else if (method === "PUT" && id !== null) {
    const body = await bodyParser(req);
    const products = productService();
    const index = products.findIndex((p: IProduct) =>
        String(p.id) === String(id)
    );
            console.log(index);
    if (index < 0) {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(
            JSON.stringify({
                message: "Product Not Found",
            })
        );
        return; // Stop execution here
    }

    // Merge incoming fields with the existing product and preserve its id
    products[index] = { ...products[index], ...body, id: products[index].id };
    createProduct(products);

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
        JSON.stringify({
            message: "Product updated successfully",
            data: products[index],
        })
    );

        }else if(method ==="DELETE" && id!==null){
            const products = productService();
    const index = products.findIndex((p: IProduct) =>
        String(p.id) === String(id)
    );

    if (index < 0) {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Product not found" }));
        return;
    }

    const deletedProduct = products[index];
    products.splice(index, 1);
    createProduct(products);

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
        message: "Product deleted successfully",
        data: deletedProduct,
    }));

}}
export default productController;