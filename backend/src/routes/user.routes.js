const express = require("express");
const router = express.Router();
const controller = require("../controllers/user.controller");
const auth = require("../middlewares/auth.middleware");

router.get("/profile", auth, (req, res) => {
    res.json({
        message:"Ruta protegida",
        user: req.user
    });
});

router.post("/register", controller.register);
router.post("/login", controller.login);

module.exports = router;
//  Get users
router.get("/", controller.getUsers);
//  Get User By ID
router.get("/:id", controller.getUserById);
// Update User
router.put("/:id", controller.updateUser);
// DELETE user
router.delete("/:id", controller.deleteUser);