const Questions = require("../models/questionSchema");
const Results = require("../models/resultSchema");
const { questions, answers } = require("../database/data");

async function getQuestions(req, res) {
    try {
        const q = await Questions.find();
        res.json(q);
    }
    catch (err) {
        res.json({ err })
    }
}
async function insertQuestions(req, res) {
    try {
        const data = await Questions.insertMany(questions);

        res.json({
            msg: "Data Saved Successfully....!",
            data
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}
async function dropQuestions(req, res) {
    await Questions.deleteMany();
    res.json({ msg: "Question Deleted Successfully....!" })
}

// get all result
async function getResult(req, res) {
    try {
        const r = await Results.find()
            .sort({ createdAt: -1 });  // newest first
        res.json(r);
    }
    catch (err) {
        res.json({ err });
    }
}

async function storeResult(req, res) {
    try {

        const { username, result } = req.body;

        if (!username || !Array.isArray(result)) {
            throw new Error('Invalid Data Provided...!');
        }

        // 🔥 Fetch answers from DB (Best Practice)
        const allQuestions = await Questions.find();
        const answers = allQuestions.map(q => q.answers);

        const points = result.reduce((total, item, index) => {
            if (
                item !== undefined &&
                answers[index] !== undefined &&
                item === answers[index]
            ) {
                return total + 1;
            }
            return total;
        }, 0);

        const achieved = points >= (answers.length / 2)
            ? "Passed"
            : "Failed";

        const data = await Results.create({
            username,
            result,
            attempts: result.filter(r => r !== undefined).length,
            points,
            achieved
        });

        res.status(200).json({
            msg: "Result Saved Successfully....!",
            data
        });

    } catch (err) {
        console.log("Store Error:", err.message);
        res.status(500).json({ error: err.message });
    }
}
async function dropResult(req, res) {
    try {
        await Results.deleteMany();
        res.json({ msg: "Result Deleted Succesfully...!" })
    }
    catch (err) {
        res.json({ err })
    }
}
module.exports = {
    getQuestions,
    insertQuestions,
    dropQuestions,
    getResult,
    storeResult,
    dropResult
};