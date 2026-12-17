import express from "express";
import AuthorsController from "../controllers/authorsController.js";
import AuthorsService from "../services/authorsService.js";
import BooksService from "../services/booksService.js";
import BooksController from "../controllers/booksController.js";
import pagination from "../middlewares/pagination.js";

const publicRouter = express.Router();

const authorsService = new AuthorsService();
const authorsController = new AuthorsController(authorsService);

publicRouter.get("/authors", (req,res, next) => authorsController.getAuthors(req, res, next), pagination);
publicRouter.get("/authors/:id", (req,res, next) => authorsController.getAuthorById(req, res, next));

const booksService = new BooksService();
const booksController = new BooksController(booksService);

publicRouter.get("/books", (req, res, next) => booksController.getBooks(req, res, next), pagination);
publicRouter.get("/books/query", (req, res, next) => booksController.queryBooks(req, res, next), pagination);
publicRouter.get("/books/:id", (req, res, next) => booksController.getBookById(req, res, next));

export default publicRouter;

