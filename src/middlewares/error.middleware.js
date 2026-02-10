import { errorResponse } from "../utils/response.util.js";

export const errorHandler = (err, req, res, next) => {
  res.status(422).json(
    errorResponse(err.message)
  );
};
