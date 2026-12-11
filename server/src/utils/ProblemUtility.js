const axios = require('axios');

const getLanguageById = (lang) => {

    const language = {
        "c++" : 54,
        "java" : 62,
        "javascript" : 63
    }

    return language[lang.toLowerCase()];
}

const submitBatch = async(submissions) => {


    const options = {
        method: 'POST',
        url: 'https://judge0-ce.p.rapidapi.com/submissions/batch',
        params: {
            base64_encoded: 'false' 
        },
        headers: {
            'x-rapidapi-key': process.env.RAPIDAPI_KEY_POST,
            'x-rapidapi-host': 'judge0-ce.p.rapidapi.com',
            'Content-Type': 'application/json'
        },
        data: {
            submissions
        }
    };

    async function fetchData() {
        try {
            const response = await axios.request(options);
            // console.log("API Response:", response.data);
            return response.data;
        } catch (error) {
            // console.error(error);
            return error.response.data;
        }
    }

    return await fetchData();
}

const waiting = async(timer) => {
    setTimeout(() => {
        return 1;
    }, timer)
}


const submitToken = async(resultToken) => {

    const options = {
        method: 'GET',
        url: 'https://judge0-ce.p.rapidapi.com/submissions/batch',
        params: {
            tokens: resultToken.join(","),
            // dce7bbc5-a8c9-4159-a28f-ac264e48c371,1ed737ca-ee34-454d-a06f-bbc73836473e,9670af73-519f-4136-869c-340086d406db
            base64_encoded: 'false',
            fields: '*'
        },
        headers: {
            'x-rapidapi-key': process.env.RAPIDAPI_KEY_GET,
            'x-rapidapi-host': 'judge0-ce.p.rapidapi.com'
        }
    };

    async function fetchData() {
        try {
            const response = await axios.request(options);
            // console.log(response.data);
            return response.data
        } catch (error) {
            // // console.error(error);
            // return error.response.data;
            console.log("Judge0 Error:", error.response?.data || error.message);
            throw error;
        }
    }

    while(true) {

        const result = await fetchData();
        // console.log(result);
        const IsResultObtained = result.submissions.every((r) => r.status_id > 2);

        // if(IsResultObtained)
        //     return result.submissions;

        if(IsResultObtained) {
            return result.submissions;
        }

        await waiting(1000);

    }
}



module.exports = { getLanguageById, submitBatch, submitToken }





