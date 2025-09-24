import express from "express"
import noteRoutes from "./routes/notesRoutes.js"
import { databaseConnection } from "./config/db.js"
import { rateLimiter } from "./middlewares/rateLimiter.js"
import path from "path"
import cors from "cors"

const app = express()
app.use(express.json())
if(process.env.NODE_ENV !== "production"){
app.use(cors())
}

app.use(rateLimiter)

const __dirname = path.resolve()

app.use("/api/notes", noteRoutes)
if(process.env.NODE_ENV === "production"){
app.use(express.static(path.join(__dirname,"../frontend/dist")))
app.use((req, res) => {
  res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"))
})
}
databaseConnection().then(()=>{
app.listen(process.env.PORT, ()=>console.log("server is running at port 5001"))
})
