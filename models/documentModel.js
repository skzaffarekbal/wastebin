const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema(
  {
    value: {
      type: String,
      require: true,
      trim: true,
      minlength: 2,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model('Document', documentSchema)
