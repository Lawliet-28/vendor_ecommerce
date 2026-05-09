const bcrypt = require('bcryptjs');
const User = require('../models/User');

/* =========================
   REGISTER
========================= */
const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const existingUser = await User.findOne({
      where: { email }
    });

    if (existingUser) {
      return res.redirect('/register?error=email_exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      name,
      email,
      password: hashedPassword,
      role
    });

    return res.redirect('/login');

  } catch (error) {
    console.log('REGISTER ERROR:', error);
    return res.redirect('/register?error=server');
  }
};


/* =========================
   LOGIN
========================= */
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({
      where: { email }
    });

    if (!user) {
      return res.redirect('/login?error=not_found');
    }

    if (user.status === 'suspended') {
      return res.redirect('/login?error=suspended');
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.redirect('/login?error=invalid_password');
    }

    // SAVE SESSION
    req.session.user = {
      id: user.id,
      name: user.name,
      role: user.role
    };

    console.log('✅ SESSION SAVED:', req.session.user);

    req.session.save((err) => {
      if (err) {
        console.log('SESSION ERROR:', err);
        return res.redirect('/login?error=session');
      }

      return res.redirect('/dashboard');
    });

  } catch (error) {
    console.log('LOGIN ERROR:', error);
    return res.redirect('/login?error=server');
  }
};


/* =========================
   LOGOUT
========================= */
const logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.log('LOGOUT ERROR:', err);
      return res.redirect('/dashboard');
    }

    res.clearCookie('user_session');
    return res.redirect('/login');
  });
};


/* =========================
   EXPORTS
========================= */
module.exports = {
  register,
  login,
  logout
};