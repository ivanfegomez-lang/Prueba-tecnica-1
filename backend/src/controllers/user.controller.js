const userService = require("../services/user.service");

exports.register = async (req,res) => {
    try{
        const user = await userService.register(req.body);
        res.json(user);
    } catch (error) {
        res.status(400).json({ error: error.message});
    }
};

exports.login =async (req,res) => {
    try {
        const result = await userService.login(
            req.body.email,
            req.body.password
        );
        res.json(result);
    } catch (error) {
        res.status(401).json({ error: error.message });
    }
};
// Get Users
exports.getUsers = async (req, res) => {
    try {
        const users = await userService.getUsers();
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: error.message});
    }
};
// Get User By ID
exports.getUserById = async (req,res) => {
    try{
        const user = await userService.getUserById(req.params.id);

        if(!user) {
            return res.status(404).json({ error: "Usuario no encontrado"});
        }
        res.json(user);
    } catch (error) {
        res.status(500).json({ error: error.message});
    }
};  
// Update User
exports.updateUser = async (req,res) => {
    try {
        const user = await userService.updateUser(
            req.params.id,
            req.body
        );
        if (!user) {
            return res.status(404).json({ error: "Usuario no encontrado"});
        }
        res.json(user);
    } catch (error) {
        res.status(500).json({ error: error.message});
    }
};
// DELETE user
exports.deleteUser = async (req, res) => {
  try {
    const user = await userService.deleteUser(req.params.id);

    if (!user) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    res.json({ message: "Usuario eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};