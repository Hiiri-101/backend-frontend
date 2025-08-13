const mongoose = require('mongoose')

const userSchema = mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Syötä nimesi'],
  },
  email: {
    type: String,
    require: [true, 'Syötä sähköposti'],
  },
  password: {
    type: String,
    require: [true, 'Syötä salasana']
  }
})

module.exports = mongoose.model('User', userSchema)