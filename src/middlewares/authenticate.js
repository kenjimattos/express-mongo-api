import jwt from "jsonwebtoken";
import UnauthorizedError from "./errors/unauthorizedError.js";

const { JWT_SECRET } = process.env;

async function authenticate (req, res, next) {
  const token = req.headers.authorization;

  if (!token) {
    return next(
      new UnauthorizedError(
        "Can't proceed: access token is required",
        "TOKEN_REQUIRED",
      ),
    );
  }
  const [, accessToken] = token.split(" ");

  try {
    const { id, name, email } = jwt.verify(accessToken, JWT_SECRET);

    req.user = { id, name, email };

    return next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return next(
        new UnauthorizedError("Can't proceed: expired token", "EXPIRED_TOKEN"),
      );
    }
    return next(
      new UnauthorizedError("Can't proceed: invalid token", "INVALID_TOKEN"),
    );
  }
}

export default authenticate;