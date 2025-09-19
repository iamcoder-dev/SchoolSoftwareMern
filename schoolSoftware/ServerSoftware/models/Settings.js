const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
  schoolInfo: {
    name: { type: String, default: 'Pushpanjali S.B.R.S. School' },
    code: { type: String, default: '564000' },
    address: { type: String, default: 'Udayapur T.N.P.-11 , Gaighat' },
    phone: { type: String, default: '+977 123-4567' },
    email: { type: String, default: 'info@puspanjali.edu' },
    website: { type: String, default: 'www.psbrss.edu' },
  },
  academic: {
    year: { type: String, default: '2025-2030' },
    gradingSystem: { type: String, default: 'Letter Grades (A-F)' },
  },
  theme: {
    color: { type: String, default: '#10B981' },
    appearance: { type: String, default: 'light' },
  },
  account: {
    name: { type: String, default: 'Admin User' },
    email: { type: String, default: 'admin@school.edu' },
    avatar: { type: String, default: '' },
  }
});

module.exports = mongoose.model('Settings', settingsSchema);