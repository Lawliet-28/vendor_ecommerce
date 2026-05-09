const User = require('../models/User');
const bcrypt = require('bcryptjs');

const updateProfile = async (req, res) => {
  try {
    const { name, email } = req.body;

    await User.update(
      { name, email },
      { where: { id: req.session.user.id } }
    );

    req.session.user.name = name;
    req.session.user.email = email;

    return res.redirect('/admin/settings');

  } catch (error) {
    console.log(error);
    return res.redirect('/admin/settings?error=server');
  }
};

const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findByPk(req.session.user.id);

    const isMatch = await bcrypt.compare(currentPassword, user.password);

    if (!isMatch) {
      return res.redirect('/admin/settings?error=wrong_password');
    }

    const hashed = await bcrypt.hash(newPassword, 10);

    await User.update(
      { password: hashed },
      { where: { id: user.id } }
    );

    return res.redirect('/admin/settings?success=updated');

  } catch (error) {
    console.log(error);
    return res.redirect('/admin/settings?error=server');
  }
};

module.exports = {
  updateProfile,
  changePassword
};