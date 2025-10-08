const jwt=require("jsonwebtoken");

function auth(req,res,next){
    const authheader= req.header("authorization");
    if(!authheader)
    {
        return res.status(401).json({message:"No token found in header"});
    }

    const token=authheader.split(' ')[1];

    if(!token)
    {
        return res.status(401).json({message:"token is not found"});
    }

    try{
        const decode=jwt.verify(token,process.env.SECRET);
        req.user=decode;
        next();
    }catch(error){
       if (error.name === "TokenExpiredError"){
        return res.status(401).json({ message: "Token expired" });
      }
       else if (error.name === "JsonWebTokenError") {
        return res.status(401).json({ message: "Invalid token" });
      } 
      else{
        return res.status(401).json({ message: "Token verification failed" });
      }
    }
}

module.exports={ auth };