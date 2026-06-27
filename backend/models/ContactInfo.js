const mongoose = require('mongoose');

const ContactInfoSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    default: 'kafiadoyow@gmail.com'
  },
  phone: {
    type: String,
    required: true,
    default: '+252 61 2345678'
  },
  address: {
    type: String,
    required: true,
    default: 'Mogadishu, Somalia'
  },
  workingHours: {
    type: String,
    required: true,
    default: 'Mon - Fri: 9AM - 6PM'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('ContactInfo', ContactInfoSchema);