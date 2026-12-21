import express from "express";
import cors from "cors";
import router from "./routes/user.routes.js";
import productRouter from "./routes/product.routes.js";
import orderRouter from "./routes/order.routes.js";
// import cartRouter from "./routes/cart.routes.js";
// import analyticsRouter from "./routes/analytics.routes.js";
import paymentRouter from "./routes/payement.routes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use('/api/v1/auth',router)
app.use('/api/v1/products',productRouter)
app.use('/api/v1/orders',orderRouter)
// app.use('/api/v1/cart',cartRouter)
// app.use('/api/v1/analytics',analyticsRouter)
app.use('/api/v1/payments',paymentRouter)
app.get('/',(req,res)=>{
  res.send("project's backend is working ")
})
export default app;