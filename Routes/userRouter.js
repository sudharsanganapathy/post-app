const { Router } = require("express");
const { createUser, loginUser } = require("../Controller/userController");
const router = Router();

router.post("/users", createUser);
router.post("/login", loginUser);
module.exports = router;