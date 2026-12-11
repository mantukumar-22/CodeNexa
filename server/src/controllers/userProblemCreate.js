
const Problem = require('../model/problem');
const User = require('../model/user');
const Submission = require('../model/submission');
const { getLanguageById, submitBatch, submitToken } = require('../utils/ProblemUtility');

const createProblem = async (req, res) => { 

    const  { title, description, difficulty, tags, visibleTestCase, hiddenTestCase, startCode, referenceSolution, problemCreator } = req.body;

    try {

        for(const {language, completeCode } of referenceSolution) {

            // source_code :
            // language_id :
            // stdin :
            // expectedOutput : 

            const languageId = getLanguageById(language);
            
            // I am creating batch submission
            const submissions = visibleTestCase.map((testcase) => ({
                source_code : completeCode,
                language_id : languageId,
                stdin : testcase.input,
                expected_output : testcase.output
            }))

            console.log(submissions);


            const submitResult = await submitBatch(submissions);
            // console.log(submitResult);

            // const resultToken = submitResult.map((value) => value.token);
            const resultTokens = submitResult.map(
                (result) => result.token
            );
            // console.log("Result Tokens:", resultTokens);

            // [ "db54881d-bcf5-4c7b-a2e3-d33fe7e25de7", "ecc52a9b-ea80-4a00-ad50-4ab6cc3bb2a1", "1b35ec3b-5776-48ef-b646-d5522bdeb2cc"]

            const testResult = await submitToken(resultTokens);
            

            for(const test of testResult) {
                if(test.status_id != 3){
                    return res.status(400).send("Error Occured");
                }
            }

        }

        // We can store it in our DB

        const userProblem = await Problem.create({
            ...req.body,
            problemCreator: req.result._id
        })

        res.status(201).send("Problem created Successfully")
    }
    catch(err) {
        res.status(400).json("Error: " + err.message);
    }
}


const updateProblem =  async (req, res) => {
    const { id } = req.params;

    if(!id) {
        return res.status(400).send("Invalied Id");
    }

    const dsaProblem = await Problem.findById(id);
    if(!dsaProblem) {
        return res.status(404).send("ID is not persent in server")
    }

    const  { title, description, difficulty, tags, visibleTestCase, hiddenTestCase, startCode, referenceSolution, problemCreator } = req.body;

    try{

        for(const {language, completeCode } of referenceSolution) {

            // source_code :
            // language_id :
            // stdin :
            // expectedOutput : 

            const languageId = getLanguageById(language);
            
            // I am creating batch submission
            const submissions = visibleTestCase.map((testcase) => ({
                source_code : completeCode,
                language_id : languageId,
                stdin : testcase.input,
                expected_output : testcase.output
            }))

            const submitResult = await submitBatch(submissions);

            // const resultToken = submitResult.map((value) => value.token);
            const resultTokens = submitResult.map(
                (result) => result.token
            );
            // console.log("Result Tokens:", resultTokens);

            // [ "db54881d-bcf5-4c7b-a2e3-d33fe7e25de7", "ecc52a9b-ea80-4a00-ad50-4ab6cc3bb2a1", "1b35ec3b-5776-48ef-b646-d5522bdeb2cc"]

            const testResult = await submitToken(resultTokens);
            // console.log(testResult)
            

            for(const test of testResult) {
                if(test.status_id != 3){
                    return res.status(400).send("Error Occured");
                }
            }

        }

        const newProblem = await Problem.findByIdAndUpdate(id, {...req.body}, {runValidators : true, new : true});
        res.status(200).json({
            success : true,
            message : "Update problem successfully",
            newProblem
        })

        
    }catch(err) {
        res.status(404).send("Error" + err);
    }
}

const deleteProblem =  async (req, res) => {

    const { id } = req.params;

    try{
        if(!id) {
            return res.status(400).send("Invalided Id");
        }
        const deletedProblem = await Problem.findByIdAndDelete(id);

        if(!deletedProblem) {
            return res.status(404).send("Problem is missing");
        }

        return res.status(200).send("Successfully Deleted")
    }catch(err) {
        res.status(500).send("Error" + err)
    }
}

const getProblemById =  async (req, res) => {
     const { id } = req.params;

    try{
        if(!id) {
            return res.status(400).send("Invalided Id");
        }
        const getProblem = await Problem.findById(id).select('_id title description difficulty tags visibleTestCase startCode referenceSolution');

        if(!getProblem) {
            return res.status(404).send("Problem is missing");
        }

        return res.status(200).send(getProblem);
    }catch(err) {
        res.status(500).send("Error" + err.message);
    }
}

const getAllProblem =  async (req, res) => {

    try{
       
        const getProblem =  await Problem.find({}).select('_id title difficulty tags');
        if(getProblem.length == 0) {
            return res.status(404).send("Problem is missing");
        }
        return res.status(200).send(getProblem);
    }catch(err) {
        res.status(500).send("Error" + err.message);
    }
    
}

const solvedAllProblembyUser =  async (req, res) => {
    try{
        const userId = req.result._id;

        const user = await User.findById(userId).populate({path : 'problemSolved', select : '_id title difficulty tags'});

        res.status(200).send(user);
    }catch(err) {
        res.status(500).send("error" + err.message);
    }
}

const submittedProblem = async(req,res)=>{

  try{
     
    const userId = req.result._id;
    const problemId = req.params.pid;

   const ans = await Submission.find({userId,problemId});
  
  if(ans.length===0)
    res.status(200).send("No Submission is persent");

  res.status(200).send(ans);

  }
  catch(err){
     res.status(500).send("Internal Server Error");
  }
}




module.exports = { 
    createProblem,
    updateProblem,
    deleteProblem,
    getProblemById ,
    getAllProblem,
    solvedAllProblembyUser,
    submittedProblem
}