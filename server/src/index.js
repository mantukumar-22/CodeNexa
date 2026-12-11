const express = require('express');
const app = express();
require('dotenv').config();
const db = require('./config/db');
const cookieParser = require('cookie-parser');
const authRouter = require('./routes/userAuth');
const problemRouter = require('./routes/problem');
const submitRouter = require('./routes/submit');
const redisClient = require('./config/redis');
const cors = require('cors');

app.use(cors({
    origin : "http://localhost:5173",
    credentials : true
}))

const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use('/user', authRouter);
app.use('/problem', problemRouter);
app.use('/submission', submitRouter);
app.get('/health', (req, res) => {
    res.status(200).json({ success: true, message: 'Server is running' });
});

app.use((req, res) => {
    res.status(404).json({ success: false, message: 'API route not found' });
});

const InitalizeConnection = async () => {

    try {
        await Promise.all([db(),redisClient.connect()]);
        console.log("DB Connected");
        app.listen(port, () => {
            console.log(`Server Listening at port number : ${port}`)
        })
    }catch(err) {
        console.log("Error" + err.message);
    }
}

InitalizeConnection();


// db()
// .then(async () => {
//     app.listen(port, () => {
//         console.log(`Server Listening at port number : ${port}`)
//     })
// })
// .catch(err=>console.log('Error Occurred : ' + err))
