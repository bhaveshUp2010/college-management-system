import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const teacherSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      index: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    employeeId: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true
    },

    password: {
      type: String,
      required: [true, "Password is required"]
    },

    department: {
      type: String,
      enum: ["CSE", "ECE", "IT", "BCA"],
      required: true
    },

    subjects: [
      {
        type: Schema.Types.ObjectId,
        ref: "Course"
      }
    ],

    experience: {
      type: Number, // in years
      default: 0
    },

    refreshToken: {
      type: String
    }
  },
  {
    timestamps: true
  }
);

teacherSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  this.password = await bcrypt.hash(this.password, 10);
  next();
});

teacherSchema.methods.isPasswordCorrect = async function (password) {
  return await bcrypt.compare(password, this.password);
};


export const Teacher = mongoose.model("Teacher", teacherSchema)