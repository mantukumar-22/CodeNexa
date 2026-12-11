const express = require('express');
const authRouter = express.Router();
const { userRegister, userLogin, userLogout, adminRegister } = require('../controllers/userAuthent');

const userMiddleware = require("../middleware/userMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");


// Register
authRouter.post('/register', userRegister);
authRouter.post("/admin/register", adminMiddleware, adminRegister);
// login
authRouter.post('/login', userLogin);
// logout
authRouter.post('/logout', userMiddleware, userLogout);
authRouter.get('/check', userMiddleware, (req, res) => {
    const reply  = {
        firstName : req.result.firstName,
        emailId : req.result.emailId,
        _id : req.result._id,
        // role:req.result.role
    }

    res.status(200).json({
        user : reply,
        message : 'Valid User'
    })
})

// GetProfile
// authRouter.get('/getProfile', getProfile);

module.exports = authRouter;