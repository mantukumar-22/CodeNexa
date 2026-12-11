// const mongoose = require('mongoose');

// async function main() {
//     mongoose.connect(process.env.MONGO_URI)
// }

// module.exports = main;



const mongoose = require('mongoose');

async function main() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected successfully');
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
        process.exit(1);
    }
}

module.exports = main;
