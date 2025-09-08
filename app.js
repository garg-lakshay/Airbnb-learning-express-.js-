//External module 
const express = require('express');
const path = require('path')


const userRouter = require('./routes/userrouter');
const hostRouter = require('./routes/hostrouter'); 
const rootDir = require('./utils/pathUtil');

//Internal module

const app = express(); 

app.use((req,res,next)=>{
    console.log(req.url,req.method);
    next();
});

app.use(express.urlencoded())
app.use(userRouter);
app.use("/host",hostRouter);

app.use((req,res,next)=>{
    res.status(404).sendFile(path.join(rootDir,'views','404.html'));
})

const PORT = 3000;
app.listen(PORT, ()=>{
    console.log(`Server running at http://localhost:${PORT}`)
});