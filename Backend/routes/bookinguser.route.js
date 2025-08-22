const express = require("express");
const controller = require("../controllers/bookinguser.controller");
const router = express.Router();
router.get("/", controller.getAll);
router.post("/", controller.createUser);
router.put("/:id", controller.editUser);
router.delete("/:id", controller.deleteUser);
module.exports = router;
