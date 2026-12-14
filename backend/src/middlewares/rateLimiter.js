import rateLimit from "../config/upstash.js"

const rateLimiter = async(req, res, next) => {

    // Implement your rate limiting logic here
    try {
        const {success, message} = await rateLimit.limit("my-limiter-key")

        if(!success) {
            return res.status(429).json({ message: "Too many requests, please try again later." })
        }

        next()

    } catch (error) {

        console.log("Rate limiting error:", error)
        next(error) // Pass the error to the next middleware (error handler)

    }

}

export default rateLimiter