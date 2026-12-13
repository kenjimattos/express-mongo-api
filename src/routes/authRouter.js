import express from "express";
import UsersService from "../services/usersService.js";
import AuthController from "../controllers/authController.js";
import AuthService from "../services/authService.js";

const authRouter = express.Router();

const usersService = new UsersService();
const authService = new AuthService(usersService);
const authController = new AuthController(authService);

authRouter.post("/auth/login", (req,res, next) => authController.login(req,res,next));

export default authRouter;

