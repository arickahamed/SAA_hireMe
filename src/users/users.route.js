const express = require("express");
const { register, login, getting } = require("../users/users.controller");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/getting", getting);

module.exports = router;
