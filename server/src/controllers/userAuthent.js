const redisClient = require('../config/redis');
const User = require('../model/user');
const Validated = require('../utils/validator');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const userRegister = async(req, res) => {
    try{

        // Validator the data
        Validated(req.body);
        

        const {firstName, emailId, password} = req.body;
        req.body.password = await bcrypt.hash(password, 10);
        req.body.role = 'user';

        const user = await User.create(req.body);

        const token = jwt.sign({_id:user._id, emailId: emailId, role: 'user'}, process.env.JWT_KEY, {expiresIn : '7d'});

        const reply = {
            firstName : user.firstName,
            emailId : user.emailId,
            _id : user._id
        }

        res.cookie('token', token, {
            httpOnly: true,
            secure: false, // Production HTTPS mein true
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        res.status(201).json({
            user : reply,
            message : "User Register Successafully"
        })

        
    }catch(error) {
        res.status(400).send("Error" + error);
    }
}

const userLogin = async (req, res) => {
    try{
        const { emailId, password } = req.body;

        if(!emailId) {
            throw new Error("Invalid Credentails");
        }
        if(!password) {
            throw new Error("Invalid Credentials");
        }

        const user = await User.findOne({emailId});
        
        if (!user) {
            throw new Error("Invalid Credentails");
        }

        const match = await bcrypt.compare(password, user.password);

        if(!match) {
            throw new Error("Invalid Credentails")
        }
        const reply = {
            firstName : user.firstName,
            emailId : user.emailId,
            _id : user._id
        }

        const token = jwt.sign({_id:user._id, emailId:emailId, role: user.role}, process.env.JWT_KEY, {expiresIn : 60*60});
        res.cookie('token', token, {maxAge : 60*60*1000})

        res.status(200).json({
            user : reply,
            message : "Loggin Successfully"
        })
    }
    catch(err){
        res.status(401).send("Error" + err);

    }
}


const userLogout = async (req, res) => {
    try {

        // validate the token
        const { token } = req.cookies;
        
        const payload = jwt.decode(token);

        await redisClient.set(`token:${token}`, 'Blocked');
        await redisClient.expireAt(`token:${token}`, payload.exp);
        // token add kar dung Redis ke blockList

        res.cookie('token', null, {expires: new Date(Date.now())});
        res.status(200).send("Logged Out Successfully");

    }catch(err) {
        res.status(503).send("Error: " + err.message);
    }
}

const adminRegister = async (req, res) => {
    try{

        // Validator the data
        Validated(req.body);
        

        const {firstName, emailId, password} = req.body;
        req.body.password = await bcrypt.hash(password, 10);
        req.body.role = 'admin';

        const user = await User.create(req.body);

        const token = jwt.sign({_id:user._id, emailId: emailId, role: 'user'}, process.env.JWT_KEY, {expiresIn : 60*60});

        res.cookie('token', token, {
            maxAge: 60 * 60 * 1000,
            httpOnly: true
        });

        res.status(201).send("User Register Successfully");

        
    }catch(error) {
        res.status(400).send("Error" + error);
    }
}

module.exports = { userRegister, userLogin, userLogout, adminRegister }