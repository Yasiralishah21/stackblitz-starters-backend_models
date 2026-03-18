import mongoose from 'mongoose';
const userSchema = new mongoose.Schema(
  {
    // username: String,   //simple way
    username: {
      //Superpower way - used for validation
      type: String, //type mentioned.
      required: true, //username must be a required field.
      unique: true, //username must be unique.
      lowercase: true, //username must be lowercase
    },
    // email: String,
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },
    isActive: Boolean,
  },
  { timestamps: true } //defines createdAt, updatedAt
);
export const User = mongoose.model('User', userSchema);
