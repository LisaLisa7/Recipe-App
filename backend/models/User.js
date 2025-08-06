const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    username: {type: String, unique: true},
    password : String
});


userSchema.pre('save', async function(next) {
  if (!this.isModified('password'))
  {
    //console.log("next primul");
    return next();
  }

  this.password = await bcrypt.hash(this.password, 10);
  console.log(this.password);
  next();
});

userSchema.methods.comparePassword = function(password) {
  return bcrypt.compare(password, this.password);
};


module.exports = mongoose.model('User',userSchema);