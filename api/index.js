import express from "express";
import connectDB from "../config/db.js";
import authRoutes from "../routes/auth.route.js"
import bookRoute from "../routes/book.route.js"
import orderRoutes from "../routes/order.route.js"
import aiRoutes from "../routes/ai.route.js"
const app = express();

app.use(express.json());
connectDB()


const PORT =3000;
app.get("/",(req,res)=>{
    res.send("Bookstore APi is Running...");
});

app.use("/api/auth",authRoutes)
app.use("/api/books",bookRoute)
app.use("/api/order",orderRoutes)
app.use("/api/ai",aiRoutes)




app.listen(PORT,()=>{
    console.log(`server is running at ${PORT}`)

});
