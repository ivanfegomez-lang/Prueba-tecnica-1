const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (data) => {
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = new User({
        ...data,
        password: hashedPassword
    });
    return await user.save();
};

exports.login = async (email, password) => {
    const user = await User.findOne({ email });

    if (!user) throw new Error("Usuario no encontrado");

    const valid = await bcrypt.compare(password, user.password);

    if (!valid) throw new Error("Contraseña incorrecta");

    const token = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET,
        { expiresIn: "1h"}
    );
    return{ user,token };
};
//  Get Users
exports.getUsers = async () => {
    return await User.find().select("-password");
};
// Get User By ID
exports.getUserById = async (id) => {
    return await User.findById(id).select("-password")
};
// Update User
exports.updateUser = async (id, data) => {
    return await User.findByIdAndUpdate(
        id,
        data,
        { new: true }
    ).select("-password");
};
// DELETE user
exports.deleteUser = async (id) =>{
    return await User.findByIdAndDelete(id);
};