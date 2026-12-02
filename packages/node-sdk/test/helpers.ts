import dotenv from "dotenv";
import jwt, { Algorithm } from "jsonwebtoken";

dotenv.config({ path: `.env.${process.env.NODE_ENV}` });
export const hasJwtPrivateKey = Boolean(process.env.JWT_PRIVATE_KEY);

export const generateIdToken = (email: string, alg: Algorithm) => {
  if (!process.env.JWT_PRIVATE_KEY) {
    throw new Error("JWT_PRIVATE_KEY is required for Node SDK integration tests.");
  }

  const jwtPrivateKey = `-----BEGIN PRIVATE KEY-----\n${process.env.JWT_PRIVATE_KEY}\n-----END PRIVATE KEY-----`;
  const iat = Math.floor(Date.now() / 1000);
  const payload = {
    iss: "torus-key-test",
    aud: "torus-key-test",
    name: email,
    email,
    scope: "email",
    iat,
    eat: iat + 120,
  };

  const algo = {
    expiresIn: 120,
    algorithm: alg,
  };

  return jwt.sign(payload, jwtPrivateKey, algo);
};
