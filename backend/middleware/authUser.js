import jwt  from "jsonwebtoken";
const SECRET_KEY= process.env.SECRET_KEY;
const authUser =async(req,res,next)=>{
    try{
        const token =req.header("auth-token");
        if(!token){
            return res.status.json({
                success:false,
                message:"Token needed"
            })
        }
        const decoded=jwt.verify(token,SECRET_KEY) //PAYLOAD
        req.user = decoded;
        next()
    }
    catch (error){
        return res.json({
            success:false,
            message:"invalid token"
        })
    }
}
export default authUser;