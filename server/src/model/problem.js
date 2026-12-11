const mongoose = require('mongoose');

const problemSchema = new mongoose.Schema({
    title : {
        type : String,
        required : true,
    },
    description : {
        type : String,
        required : true
    },
    difficulty : {
        type : String,
        enum : ["easy", "medium", "hard"],
        required : true
    },
    tags : {
        type : String,
        enum : ['array', 'linkedList', 'graph', 'dp'],
        required : true
    },
    visibleTestCase : [
        {
            input : {
                type : String,
                required : true,
            },
            output : {
                type : String,
                required : true
            },
            explanation : {
                type : String,
                required : true
            }
        }
    ],
    hiddenTestCase : [
        {
            input : {
                type : String,
                required : true,
            },
            output : {
                type : String,
                required : true
            }
        }
    ],
    startCode : [
        {
            language : {
                type : String,
                required : true,
            },
            initialCode : {
                type : String,
                required : true
            }
        }
    ],

    referenceSolution : [
        {
            language : {
                type : String,
                required : true,
            },
            completeCode : {
                type : String,
                required : true
            }
        }
    ],

    problemCreator : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User',
        requried : true
    }
})


const Problem = mongoose.model('Problem', problemSchema);
module.exports = Problem;

// "#include<iostream>\nusing namespace std ;\n\nint main () {\n  int a, b;\n  cin >> a >> b;\n  cout << a + b;\n  return 0;}"

// const input = require('fs').readFileSync(0, 'utf-8').trim();
// const [a, b] = input.split(' ').map(Number);
// console.log(a + b);


// import java.util.Scanner;

// The file name must be Main.java
// public class Main { 
//     public static void main(String[] args) { 
//         // Statements end with a semicolon
//         System.out.println("Hello, World!"); 
//     }
// }

