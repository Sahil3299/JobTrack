const mongoose = require('mongoose')

const PreferencesSchema = new mongoose.Schema({
  theme: { type: String, enum: ['light', 'dark', 'system'], default: 'light' },
  dateFormat: { type: String, default: 'DD MMM YYYY', trim: true },
  timezone: { type: String, default: 'Asia/Kolkata', trim: true }
}, { _id: false })

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 254 },
  passwordHash: { type: String, required: true, select: false },
  profileImage: { type: String, trim: true, maxlength: 2048, default: '' },
  preferences: { type: PreferencesSchema, default: () => ({}) }
}, { timestamps: true, versionKey: false })

UserSchema.methods.toSafeObject = function toSafeObject() {
  return { id: this._id.toString(), name: this.name, email: this.email, profileImage: this.profileImage, preferences: this.preferences, createdAt: this.createdAt, updatedAt: this.updatedAt }
}

module.exports = mongoose.model('User', UserSchema)
