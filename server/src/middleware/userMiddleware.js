const jwt = require('jsonwebtoken');
const User = require('../model/user');
const redisClient = require('../config/redis');


const userMiddleware = async(req, res, next) => {

    try{
        const { token } = req.cookies;

        if(!token) {
            throw new Error("Token is not persent");
        }

        const payload = jwt.verify(token, process.env.JWT_KEY);

        const { _id } = payload;

        if(!_id) {
            throw new Error("Id is missing");
        }

        const result = await User.findById(_id);

        if(!result) {
            throw new Error("User Doesn't exist");
        }

        const IsBlocked = await redisClient.exists(`token:${token}`);

        if(IsBlocked) {
            throw new Error("Invalid Token");
        }

        // IMPORTANT: Attach user to request
        req.result = result;

        next();
    }
    catch(err) {
        res.status(401).send("Error: " + err.message)
    }
}


module.exports = userMiddleware;




// const jwt = require('jsonwebtoken');
// const User = require('../model/user');
// const redisClient = require('../config/redis');

// const userMiddleware = async (req, res, next) => {
//     try {
//         const token = req.cookies?.token;

//         if (!token) {
//             return res.status(401).json({
//                 success: false,
//                 message: "Token is not present"
//             });
//         }

//         const payload = jwt.verify(token, process.env.JWT_KEY);

//         const { _id } = payload;

//         if (!_id) {
//             return res.status(401).json({
//                 success: false,
//                 message: "ID is missing"
//             });
//         }

//         const result = await User.findById(_id);

//         if (!result) {
//             return res.status(401).json({
//                 success: false,
//                 message: "User doesn't exist"
//             });
//         }

//         // Check whether token is blocked
//         const isBlocked = await redisClient.exists(`token:${token}`);

//         if (isBlocked) {
//             return res.status(401).json({
//                 success: false,
//                 message: "Invalid Token"
//             });
//         }

//         // IMPORTANT: Attach user to request
//         req.result = result;

//         next();

//     } catch (err) {
//         return res.status(401).json({
//             success: false,
//             message: err.message
//         });
//     }
// };

// module.exports = userMiddleware;

