require("dotenv").config({path:"../.env"});
const express=require("express")
const app=express()
const cors=require("cors")
app.use(cors())
app.use(express.json())
 
const equipesRoutes=require("./domain/equipes/routers/equipesRoutes") 

const PORT=process.env.PORT;
app.use("/equipes",equipesRoutes)
app.listen(PORT,() => {
    console.log("Servidor Funcionando !")
})