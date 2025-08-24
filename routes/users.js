var mongoose = require('mongoose');
const plm = require('passport-local-mongoose');
const GoogleStrategy = require('passport-google-oauth20').Strategy;

const userSchema = new mongoose.Schema({
  username: { type: String, unique: true, sparse: true }, // Make username optional and unique
  googleId: { type: String, unique: true, sparse: true }, // Google ID for OAuth
  password: { type: String },
  posts: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Post' }],
  profileImage: { type: String, default: '' },
  email: { type: String, required: true, unique: true },
  fullname: { type: String, required: true }
});

userSchema.plugin(plm);

// Serialize and deserialize user for Google OAuth
userSchema.statics.serializeGoogleUser = function(user, done) {
  done(null, user.id);
};

userSchema.statics.deserializeGoogleUser = function(id, done) {
  this.findById(id, function(err, user) {
    done(err, user);
  });
};

module.exports = mongoose.model('User', userSchema);
// This schema defines the structure of a User document in MongoDB using Mongoose.