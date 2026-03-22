import express from "express";
import { executeQueries } from "../controllers/queryController.js";

const router = express.Router();

router.post("/execute", executeQueries);

export default router;


