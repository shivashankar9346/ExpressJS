const authMiddleware= (req,res,next)=>{
    console.log("Auth middleware is called");

    const  authHeader = req.headers['authorization']
    console.log(authHeader);
    const token = authHeader && authHeader.split(" ")[1];
    if(!token){
        return res.status(401).json({
            success:false,
            message:"Access denied . Not taken provided . Please login to continue"
        })
    }
    
    next();
    

}

module.exports= authMiddleware;