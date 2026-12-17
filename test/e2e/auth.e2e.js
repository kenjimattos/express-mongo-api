import { describe, test, before, after } from "node:test";
import mongoose from "mongoose";
import request from "supertest";
import assert from "node:assert";
import app from "../../src/app.js";
import CreateHelper from "../helpers/createHelper.js";

const create = new CreateHelper(app);

const credentials = {
  email: "login.e2e@example.com", // email que nenhum outro arquivo de teste usa
  password: "password123",
};

before(async () => {
  await create.user({ name: "Login User", ...credentials });
});

after(async () => {
  await create.cleanup();
  await mongoose.disconnect();
});

describe("Auth routes", () => {
  test("Access route without requisition body", async () => {
    await request(app)
      .post("/auth/login")
      .send({})
      .expect(400)
      .expect((res) => {
        assert.strictEqual(res.body.type, "BAD_REQUEST");
      });
  });
  
  test("login with valid credentials returns a token", async () => {
    const response = await request(app)
      .post("/auth/login")
      .send(credentials)
      .expect(200);

    assert.strictEqual(typeof response.body.accessToken, "string");
  });

  test("login with wrong password", async () => {
    await request(app)
      .post("/auth/login")
      .send({ ...credentials, password: "wrong" })
      .expect(401)
      .expect((res) => {
        assert.strictEqual(res.body.type, "INVALID_CREDENTIALS");
      });
  });

  test("login with unexisting e-mail", async () => {
    await request(app)
      .post("/auth/login")
      .send({ ...credentials, email: "wrong@example.com" })
      .expect(401)
      .expect((res) => {
        assert.strictEqual(res.body.type, "INVALID_CREDENTIALS");
      });
  });

});