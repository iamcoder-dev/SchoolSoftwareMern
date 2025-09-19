const Admin = require('../models/Admin');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { OAuth2Client } = require('google-auth-library');

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '1d' });
};

// Create default admin helper
const createDefaultAdmin = async () => {
  const email = process.env.DEFAULT_ADMIN_EMAIL || 'admin@school.edu';
  const password = process.env.DEFAULT_ADMIN_PASSWORD || 'admin';

  let admin = await Admin.findOne({ email });
  if (!admin) {
    const hashedPassword = await bcrypt.hash(password, 10);
    admin = await Admin.create({
      name: 'Admin User',
      email,
      password: hashedPassword,
      avatar: '',
    });
    console.log(`✅ Default admin created: ${email} / ${password}`);
  } else {
    console.log(`ℹ️ Default admin already exists: ${email}`);
  }
};
exports.createDefaultAdmin = createDefaultAdmin;

// Regular login
exports.loginAdmin = async (req, res) => {
  const { email, password } = req.body;

  try {
    let admin = await Admin.findOne({ email });
    if (!admin) return res.status(401).json({ message: 'Invalid credentials' });

    const isMatch = await admin.matchPassword(password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

    res.json({
      _id: admin._id,
      name: admin.name,
      email: admin.email,
      avatar: admin.avatar,
      token: generateToken(admin._id),
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Register new admin
exports.registerAdmin = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const adminExists = await Admin.findOne({ email });
    if (adminExists) {
      return res.status(400).json({ message: 'Admin already exists' });
    }

    const admin = await Admin.create({
      name,
      email,
      password,
      avatar: '',
    });

    res.status(201).json({
      _id: admin._id,
      name: admin.name,
      email: admin.email,
      avatar: admin.avatar,
      token: generateToken(admin._id),
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Google OAuth login
exports.googleLogin = async (req, res) => {
  const { token } = req.body;

  try {
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const { email, name, picture } = payload;

    let admin = await Admin.findOne({ email });

    if (!admin) {
      // Create new admin with Google data
      admin = await Admin.create({
        name,
        email,
        password: await bcrypt.hash(Math.random().toString(36), 10), // Random password
        avatar: picture,
      });
    }

    res.json({
      _id: admin._id,
      name: admin.name,
      email: admin.email,
      avatar: admin.avatar,
      token: generateToken(admin._id),
    });

  } catch (error) {
    console.error(error);
    res.status(401).json({ message: 'Invalid Google token' });
  }
};