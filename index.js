   require('dotenv').config()
const express = require('express')
const app = express()
const port = 8000



app.get('/', (req,res)=>{
    res.send(`Hello World !`)
})

app.get('/twitter',(req,res)=>{
   res.send("its my twitter Account Mukesh@1346")    

})


app.get("/login",(req,res)=>{
    res.send('<h1>Hey You have Successful Login Sir !</h1>')
})

app.get("/youtube",(req,res)=>{
    res.send('<h2> Learning Channel chai with code </h2>')
})

app.listen(process.env.PORT, ()=>{
    console.log(`Server is Running at https://localhost:${port}`)
})