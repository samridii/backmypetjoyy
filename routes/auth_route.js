import express from 'express';
import { registerUser, loginUser } from '../controllers/auth_controller.js';
import { asyncHandler } from '../middleware/async.js';

const router = express.Router();

router.post('/register', asyncHandler(registerUser));
router.post('/login', asyncHandler(loginUser));

export default router;
