
import { authorize } from "./authMiddleware.js";

const adminMiddleware = authorize("admin");

export default adminMiddleware;
