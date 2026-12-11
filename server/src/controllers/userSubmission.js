const Problem = require('../model/problem');
const Submission = require('../model/submission');
const User = require('../model/user');
const { getLanguageById, submitBatch, submitToken } = require('../utils/ProblemUtility')

const submitCode = async(req, res) => {
    try{
        const userId = req.result._id;
        const problemId = req.params.id;
        const { code, language } = req.body;

        // console.log(userId);
        // console.log(problemId);

        if(!userId || !code || !problemId || !language){
            return res.status(400).send("some field missing");
        }

        // Fetch the problem from databse
        const problem = await Problem.findById(problemId);
        // if (!problem) {
        //     return res.status(404).send("Problem not found. Invalid Problem ID");
        // }
        // console.log(problem)
        // test cases(Hidden)
        

        // kya apne submission store kar du pehle....
        const submittedResult = await Submission.create({
            userId,
            problemId,
            code,
            language,
            status : 'pending',
            testCasesTotal : problem.hiddenTestCase.length
        })

        // Judge0 code ko submit karna hai

        const languageId = getLanguageById(language);

        const submissions = problem.hiddenTestCase.map((testcase) => ({
            source_code : code,
            language_id : languageId,
            stdin : testcase.input,
            expected_output : testcase.output
        }))

        const submitResult = await submitBatch(submissions);

        const resultTokens = submitResult.map((result) => result.token);

        const testResult = await submitToken(resultTokens);

        // submittedResult update
        let testCasesPassed = 0;
        let runtime = 0;
        let memory = 0;
        let status = 'accepted';
        let errorMessage = null;
        for(const test of testResult){
            if(test.status_id == 3){
                testCasesPassed++;
                runtime = runtime + parseFloat(test.time);
                memory = Math.max(memory, test.memory);
            }
            else {
                if(test.status_id == 4){
                    status = 'error'
                    errorMessage = test.stderr
                }
                else {
                    status = 'wrong'
                    errorMessage = test.stderr
                }
            }
        }

        // store the result in db
        submittedResult.status = status;
        submittedResult.testCasesPassed = testCasesPassed;
        submittedResult.errorMessage = errorMessage;
        submittedResult.runtime = runtime;
        submittedResult.memory = memory;

        await submittedResult.save();

        // ProblemId insert karenge userSchema ke problemSolved mein if it is not persent there.
                
        if(!req.result.problemSolved.includes(problemId)) {
            req.result.problemSolved.push(problemId);
            await req.result.save();
        }


        res.status(201).send(submittedResult);

    }catch(err) {
        res.status(500).send("Error" + err.message)
    }
}

const runCode = async(req, res) => {
    try{
        const userId = req.result.id;
        const problemId = req.params.id;
        const { code, language } = req.body;

        if(!userId || !code || !problemId || !language){
            return res.status(400).send("some field missing");
        }

        // Fetch the problem from databse
        const problem = await Problem.findById(problemId);
        // test cases(Hidden)
        

        // Judge0 code ko submit karna hai

        const languageId = getLanguageById(language);

        const submissions = problem.visibleTestCase.map((testcase) => ({
            source_code : code,
            language_id : languageId,
            stdin : testcase.input,
            expected_output : testcase.output
        }))

        const submitResult = await submitBatch(submissions);

        const resultTokens = submitResult.map((result) => result.token);

        const testResult = await submitToken(resultTokens);


        res.status(201).send(testResult);

    }catch(err) {
        res.status(500).send("Error" + err.message)
    }
}

module.exports = { submitCode, runCode }