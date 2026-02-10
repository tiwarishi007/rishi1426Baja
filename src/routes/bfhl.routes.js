const router = require("express").Router();
const { handleBFHL } = require("../controllers/bfhl.controller");

router.post("/", handleBFHL);

module.exports = router;
