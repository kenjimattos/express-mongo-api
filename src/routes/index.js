import express from "express";
import authorsRouter from "./authorsRouter.js";
import booksRouter from "./booksRouter.js";
import usersRouter from "./usersRouter.js";
import salesRouter from "./salesRouter.js";
import authRouter from "./authRouter.js";
import publicRouter from "./publicRouter.js";
import authenticate from "../middlewares/authenticate.js";

const routes = (app) => {
  app.route("/").get((req, res) => {
    res.status(200).send({ title: "Node API" });
  });

  app.use(express.json(), authRouter, publicRouter, authenticate, authorsRouter, booksRouter, usersRouter, salesRouter );
};

export default routes;