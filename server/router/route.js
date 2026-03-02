const express = require("express");
const router = express.Router();

// import controllers
const controller = require("../controllers/controller");

// Questions Route API
router.route('/questions')
    .get(controller.getQuestions)
    .post(controller.insertQuestions)
    .delete(controller.dropQuestions)

router.route('/result')
    .get(controller.getResult)
    .post(controller.storeResult)
    .delete(controller.dropResult)

module.exports = router;
