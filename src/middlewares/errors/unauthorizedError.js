import BaseError from "./baseError.js";

class UnauthorizedError extends BaseError {
  constructor(message = "Invalid e-mail or password", type = "INVALID_CREDENTIALS") {
    super(message, 401, type);
  }
}

export default UnauthorizedError;