import { Router } from "express";

import { AuthController } from "./auth.controller.js";
import { AuthService } from "../application/auth.service.js";
import { PrismaUserRepository } from "../../user/infrastructure/user.repository.impl.js";

const router = Router();

const userRepository = new PrismaUserRepository();
const authService = new AuthService(userRepository);
const authController = new AuthController(authService);

router.post("/register", authController.register);
router.post("/login", authController.login);

export default router;