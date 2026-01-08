import mongoose from "mongoose";

const { Schema, model } = mongoose;

const userSchema = new Schema({
  name: {
    type: String,
    required: [true, "Your name is required"],
        validate: {
    validator: function (value) {
      return /^[A-Za-z ]+$/.test(value);
    },
    message: "Name must contain only letters",
  }
  },
  age: {
    type: Number,
    required: true,
  },
  gender: {
    type: String,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    match: [
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      "Please enter a valid email address",
    ],
  },
});

const User = model("User", userSchema);

export default User;
