import { Router } from "express";
import { renderinicio } from "../controllers/inicio.controller.js";
import { isNotLoggedIn } from "../middlewares/protectedRoutes.js";

const router = Router();

router.get("/inicio", isNotLoggedIn, renderinicio);

export default router;