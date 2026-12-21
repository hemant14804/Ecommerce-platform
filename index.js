import dotenv from "dotenv"
import app from "./app.js"
import connectDB from "./db/index.js";
import dns from "dns";

dns.setServers(["1.1.1.1", "1.0.0.1"]);


dotenv.config({
  path:"./.env"
});



const port = process.env.PORT || 3000;



connectDB()// connectDB ek promise return krta hai agar connection successful  hoga yani promise resolve hoga then server start hoga
.then(()=>{
  app.listen(port, ()=>{
    console.log(`example app listening on port https://localhost:${port}`)
  });
})
.catch((err)=>{
  console.log("MongoDB connection error", err)
  process.exit(1);
});


