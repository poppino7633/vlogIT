import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    select: false
  },

  phone: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    select: false
  },

  password: {
    type: String,
    required: true,
    select: false
  },

  avatar: {
    type: String,
    default: null,
  },
}, {timestamps: true} );

export default mongoose.model("User", userSchema);
