import { compare } from "bcrypt";
import UnauthorizedError from "../middlewares/errors/unauthorizedError.js";
import jwt from "jsonwebtoken";

const { JWT_SECRET } = process.env;

class AuthService {
  constructor(usersService) {
    this.usersService = usersService;
  }
  async login(email, password) {
    const user = await this.usersService.findByEmailWithPassword(email);

    if (!user) {
      throw new UnauthorizedError("Can't authenticate: e-mail not registered");
    }

    const passwordMatches = await compare(password, user.password);

    if (!passwordMatches) {
      throw new UnauthorizedError("Can't authenticate: invalid password");
    }

    const accessToken = jwt.sign(
      { id: user._id, name: user.name, email: user.email },
      JWT_SECRET, {expiresIn: "24h", algorithm: "HS256" },
    );

    return accessToken;
  }
}

export default AuthService;
