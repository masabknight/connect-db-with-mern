// require('dotenv').config({path: './env'});
import dotenv from "dotenv"
import connectDB from "./db/index.js";
import dns from "node:dns/promises";

dns.setServers(["1.1.1.1", "1.0.0.1"]);

dotenv.config({
    path: '.env'
})

connectDB();




// import express from "express"
// const app = express();

// ( async () => {
//     try{
//         await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
//         app.on("error", (error) => {
//             console.log("ERROR: ", error);
//             throw error
//         })

//         app.listen(process.env.PORT, () => {
//             console.log(`App is listening on port ${process.env.PORT}`)
//         })
//     }
//     catch(error){
//         console.error("ERROR: ", error);
//         throw err
//     }
// })()