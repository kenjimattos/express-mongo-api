import { compare, hash } from "bcrypt";
import jwt from "jsonwebtoken";
import UnauthorizedError from "../middlewares/errors/unauthorizedError.js";
import BadRequestError from "../middlewares/errors/badRequestError.js";
import { jwtConfig } from "../config/auth.js";

const DUMMY_HASH = await hash("dummy-password", 10);

class AuthService {
  constructor(usersService) {
    this.usersService = usersService;
  }
  async login(email, password) {
    if (!email || !password) {
      throw new BadRequestError("E-mail and password are required");
    }
    
    const user = await this.usersService.findByEmailWithPassword(email);
    const passwordMatches = await compare(password, user?.password ?? DUMMY_HASH);

    if (!user || !passwordMatches) {
      throw new UnauthorizedError();
    }

    return jwt.sign(
      { id: user._id, name: user.name, email: user.email },
      jwtConfig.secret,
      {
        subject: user.id,
        expiresIn: jwtConfig.expiresIn,
        algorithm: jwtConfig.algorithm,
      },
    );
  }
}

export default AuthService;
