import { Router } from "express";

import { getUsers, deleteUser } from "../controllers/adminController.js";

import { authMiddleware } from "../middlewares/authMiddleware.js";
import { adminMiddleware } from "../middlewares/adminMiddleware.js";

const router = Router();

router.use(authMiddleware);
router.use(adminMiddleware);

router.get('/users', getUsers);
router.delete('/users/:id', deleteUser);

export default router;