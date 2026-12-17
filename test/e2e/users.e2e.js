import { describe, test, after } from "node:test";
import mongoose from "mongoose";
import request from "supertest";
import app from "../../src/app.js";
import assert from "node:assert";
import CreateHelper from "../helpers/createHelper.js";
import authHelper from "../helpers/authHelper.js";

const create = new CreateHelper(app);

after(async () => {
  await mongoose.disconnect();
});

describe("Users Routes", () => {
  after(async () => {
    await create.cleanup();
  });

  test("create a new user", async () => {
    const { response, user } = await create.user({
      name: "John Doe",
      email: "johndoe.e2e@example.com",
      password: "password123",
    });

    assert.strictEqual(response.status, 201);
    assert.strictEqual(user.name, "John Doe");
    assert.strictEqual(user.email, "johndoe.e2e@example.com");
  });

  test("creating a user with empty fields", async () => {
    await request(app)
      .post("/users")
      .set(authHelper)
      .send({
        name: "",
        email: "",
        password: "",
      })
      .expect(400)
      .expect((response) => {
        assert.strictEqual(response.body.type, "VALIDATION_ERROR");
      });
  });

  test("get a user by id", async () => {
    const { user } = await create.user({
      name: "Jane Doe",
      email: "janedoe.e2e@example.com",
      password: "password123",
    });

    await request(app)
      .get(`/users/${user._id}`)
      .set(authHelper)
      .expect(200)
      .expect((response) => {
        assert.strictEqual(response.body.name, "Jane Doe");
      });
  });

  test("delete a user by id", async () => {
    const { user } = await create.user({
      name: "Jim Doe",
      email: "jimdoe.e2e@example.com",
      password: "password123",
    });

    await request(app)
      .delete(`/users/${user._id}`)
      .set(authHelper)
      .expect(201)
      .expect((response) => {
        assert.strictEqual(response.body.user.name, "Jim Doe");
      });

    await request(app).get(`/users/${user._id}`).set(authHelper).expect(404);
  });

  test("get a user by id that does not exist", async () => {
    await request(app)
      .get("/users/abcabcabcabcabcabcabc123")
      .set(authHelper)
      .expect(404)
      .expect((response) => {
        assert.strictEqual(response.body.type, "NOT_FOUND");
      });
  });
});
