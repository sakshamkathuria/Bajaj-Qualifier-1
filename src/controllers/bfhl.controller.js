import { validateSingleKey } from "../utils/validation.util.js";
import { successResponse } from "../utils/response.util.js";
import * as MathService from "../services/math.service.js";
import { askAI } from "../services/ai.service.js";

export const bfhlHandler = async (req, res, next) => {
  try {
    const key = validateSingleKey(req.body);
    const value = req.body[key];
    let result;

    switch (key) {
      case "fibonacci":
        result = MathService.fibonacci(value);
        break;
      case "prime":
        result = MathService.primes(value);
        break;
      case "lcm":
        result = MathService.lcm(value);
        break;
      case "hcf":
        result = MathService.hcf(value);
        break;
      case "AI":
        result = await askAI(value);
        break;
      default:
        throw new Error("Invalid key");
    }

    res.status(200).json(successResponse(result));
  } catch (err) {
    next(err);
  }
};
