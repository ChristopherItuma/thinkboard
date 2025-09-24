import rateLimit from "../config/upstash.js"

export const rateLimiter = async(req,res,next)=>{
try {
  const {success} = await rateLimit.limit("my-limit-key")
  if(!success){
    return res.status(429).json({message:"too many request"})
  }
  next()
} catch (error) {
 console.log(error) 
}
}