 const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  location: String,
  description: String,
  imageUrl: String,
  status: {
    type: String,
    enum: ['Reported', 'Rescued', 'Resolved'],
    default: 'Reported',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Report', reportSchema);
