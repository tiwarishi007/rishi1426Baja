const router = require("express").Router();
const { OFFICIAL_EMAIL } = require("../config/env");

router.get("/", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: OFFICIAL_EMAIL
  });
});

module.exports = router;
