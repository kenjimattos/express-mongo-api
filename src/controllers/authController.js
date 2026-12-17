class AuthController {
  constructor(authService) {
    this.authService = authService;
  }
  async login(req, res, next) {
    try {
      const email = req.body.email;
      const password = req.body.password;
      
      const accessToken = await this.authService.login(email, password);

      res
        .status(200)
        .json({ message: "Login successfully", accessToken });
    } catch (error) {
      next(error);
    }
  }
}

export default AuthController;
