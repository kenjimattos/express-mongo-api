const { JWT_SECRET } = process.env;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET environment variable is not defined");
}

export const jwtConfig = {
  secret: JWT_SECRET,
  algorithm: "HS256",
  expiresIn: "24h",
};