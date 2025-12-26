

// const express = require('express')

// const app = express()

// const port = 5100;


// //if conditons get false routes will not work
// //if it is false that means request is not reaching to server

// app.use((req,res,next)=>{  
//     if(10<20){
//         next()
//     }
// })

// app.get("/home",(request,response)=>{
//     response.send("Home page Landed")

// })

// app.get("/about",(request,response)=>{
//     response.send("About page Landed")

// })

// app.get("/user/121",(request,response)=>{
//     response.send("searched for user 121")

// })

// app.listen(port,()=>{
//     console.log("server Started and Running");
    
// })






// creating middlewares


const express = require('express')

const app = express()

const port = 5100;


const handler = ((req,res,next)=>{  
    if(10<20){
        next()
    }
})

const secondhandler = ((req,res,next)=>{  
    if(10>20){
        next()
    }else{
        console.log("sorry you are not allowed");
        
    }
})

const thirdhandler = ((req,res,next)=>{  
    if(30<40){
        next()
    }
})

app.get("/home",handler,(request,response)=>{
    response.send("Home page Landed")

})

app.get("/about",secondhandler,(request,response)=>{  //request not went to server
    response.send("About page Landed")

})

app.get("/user/121",thirdhandler,(request,response)=>{
    response.send("searched for user 121")

})

app.listen(port,()=>{
    console.log("server Started and Running");
    
})