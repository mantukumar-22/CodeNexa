
const mongoose = require("mongoose");


const submissionSchema = new mongoose.Schema({
    userId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true
    },
    problemId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'Problem',
        required : true
    },
    code : {
        type : String,
        required : true
    },
    language : {
        type : String,
        required : true,
        enum : ['JavaScript', 'C++', 'Java']
    },
    status : {
        type : String,
        enum : ['pending', 'accepted', 'wrong', 'error'],
        default : 'pending'
    },
    runting : {
        type :Number,
        default : 0
    },
    memory : {
        type : String,
        default : 0
    },
    errorMessage : {
        type : String,
        default : ''
    },
    testCasesPassed : {
        type : Number,
        default : 0
    },
    testCasesTotal : {
        type : Number,
        default : 0
    }
}, {
    timestamps : true
});


const Submission = mongoose.model('submission', submissionSchema);
module.exports = Submission;