import dotenv from "dotenv"
import dns from "dns"
import { app } from "./src/app.js";
import { connectdb } from "./src/config/db/conn.js";

dns.setServers(['8.8.8.8']);
dotenv.config({
    path:"./.env"
})
connectdb().then(()=>{
    app.listen(process.env.PORT,()=>{
        console.log("Server Connected!");
    })
})
.catch((err)=>{
    throw err;
})