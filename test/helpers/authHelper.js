import jwt from "jsonwebtoken";

const { JWT_SECRET } = process.env;

const accessToken = jwt.sign(
  { id: "test-user", name: "Test", email: "test@test.com" },
  JWT_SECRET,
  { algorithm: "HS256" },
);

export default { Authorization: `Bearer ${accessToken}`};