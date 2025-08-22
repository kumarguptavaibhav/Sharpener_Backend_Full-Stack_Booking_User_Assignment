const BookingUser = require("../models/bookinguser.model");
const getAll = async (req, res) => {
  try {
    const result = await BookingUser.findAll();
    res.status(200).json({ error: false, data: result });
  } catch (err) {
    res.status(err.statusCode || 500).json({ error: true, data: err.message });
  }
};

const createUser = async (req, res) => {
  try {
    const { username, name, email } = req.body;
    if (!username || !name || !email) {
      let err = new Error("Invalid Payload");
      err.statusCode = 400;
      throw err;
    }
    const result = await BookingUser.create({
      username: username,
      name: name,
      email: email,
    });
    res.status(200).json({ error: false, data: result });
  } catch (err) {
    res.status(err.statusCode || 500).json({ error: true, data: err.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const curr_user = await BookingUser.findByPk(id);
    if (!curr_user) {
      let err = new Error("User not found");
      err.statusCode = 404;
      throw err;
    }
    await BookingUser.destroy({
      where: {
        id: id,
      },
    });
    res.status(200).json({ error: false, data: "User deleted successfully" });
  } catch (err) {
    res.status(err.statusCode || 500).json({ error: true, data: err.message });
  }
};

const editUser = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { username, name, email } = req.body;
    if (!username && !name && !email) {
      let err = new Error("Invalid Payload");
      err.statusCode = 400;
      throw err;
    }
    const curr_user = await BookingUser.findByPk(id);
    if (!curr_user) {
      let err = new Error("User not found");
      err.statusCode = 404;
      throw err;
    }
    if (username) curr_user.username = username;
    if (name) curr_user.name = name;
    if (email) curr_user.email = email;
    const update_result = await curr_user.save();
    res.status(200).json({ error: false, data: update_result });
  } catch (err) {
    res.status(err.statusCode || 500).json({ error: true, data: err.message });
  }
};

module.exports = { getAll, createUser, deleteUser, editUser };
