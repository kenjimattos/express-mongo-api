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

describe("Authors Routes", () => {
  after(async () => {
    await create.cleanup();
  });

  test("create a new author", async () => {
    const { response, author } = await create.author({
      name: "John Doe",
      nationality: "Brazilian",
    });

    assert.strictEqual(response.status, 201);
    assert.strictEqual(author.name, "John Doe");
    assert.strictEqual(author.nationality, "Brazilian");
  });

  test("creating an author with empty fields", async () => {
    await request(app)
      .post("/authors")
      .set(authHelper)
      .send({
        name: "",
        nationality: ""
      })
      .expect(400)
      .expect((response) => {
        assert.strictEqual(response.body.type, "VALIDATION_ERROR");
      });
  });

  test("get an author by id", async () => {
    const { author } = await create.author({
      name: "Jane Doe",
      nationality: "Brazilian",
    });

    await request(app)
      .get(`/authors/${author._id}`)
      .expect(200)
      .expect((response) => {
        assert.strictEqual(response.body.name, "Jane Doe");
      });
  });

  test("delete an author by id", async () => {
    const { author } = await create.author({
      name: "Jim Doe",
      nationality: "Brazilian",
    });

    await request(app)
      .delete(`/authors/${author._id}`)
      .set(authHelper)
      .expect(201)
      .expect((response) => {
        assert.strictEqual(response.body.author.name, "Jim Doe");
      });

    await request(app).get(`/authors/${author._id}`).expect(404);
  });

  test("get an author by id that does not exist", async () => {
    await request(app)
      .get("/authors/abcabcabcabcabcabcabc123")
      .expect(404)
      .expect((response) => {
        assert.strictEqual(response.body.type, "NOT_FOUND");
      });
  });
});
