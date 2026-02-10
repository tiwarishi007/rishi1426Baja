const {
  generateFibonacci,
  filterPrimes,
  calculateLCM,
  calculateHCF
} = require("../utils/math.utils");

const { askAI } = require("../services/ai.service");
const { OFFICIAL_EMAIL } = require("../config/env");

exports.handleBFHL = async (req, res, next) => {
  try {
    const keys = Object.keys(req.body);

    if (keys.length !== 1) {
      return res.status(400).json({
        is_success: false,
        official_email: OFFICIAL_EMAIL,
        error: "Request must contain exactly one key"
      });
    }

    const key = keys[0];
    let data;

    switch (key) {
      case "fibonacci":
        if (!Number.isInteger(req.body.fibonacci)) {
          return res.status(422).json({
            is_success: false,
            official_email: OFFICIAL_EMAIL,
            error: "Fibonacci value must be an integer"
          });
        }
        data = generateFibonacci(req.body.fibonacci);
        break;

      case "prime":
        if (!Array.isArray(req.body.prime)) {
          return res.status(422).json({
            is_success: false,
            official_email: OFFICIAL_EMAIL,
            error: "Prime must be an integer array"
          });
        }
        data = filterPrimes(req.body.prime);
        break;

      case "lcm":
        if (!Array.isArray(req.body.lcm)) {
          return res.status(422).json({
            is_success: false,
            official_email: OFFICIAL_EMAIL,
            error: "LCM must be an integer array"
          });
        }
        data = calculateLCM(req.body.lcm);
        break;

      case "hcf":
        if (!Array.isArray(req.body.hcf)) {
          return res.status(422).json({
            is_success: false,
            official_email: OFFICIAL_EMAIL,
            error: "HCF must be an integer array"
          });
        }
        data = calculateHCF(req.body.hcf);
        break;

      case "AI":
        if (typeof req.body.AI !== "string") {
          return res.status(422).json({
            is_success: false,
            official_email: OFFICIAL_EMAIL,
            error: "AI input must be a string"
          });
        }
        data = await askAI(req.body.AI);
        break;

      default:
        return res.status(400).json({
          is_success: false,
          official_email: OFFICIAL_EMAIL,
          error: "Invalid key"
        });
    }

    res.status(200).json({
      is_success: true,
      official_email: OFFICIAL_EMAIL,
      data
    });
  } catch (err) {
    next(err);
  }
};
