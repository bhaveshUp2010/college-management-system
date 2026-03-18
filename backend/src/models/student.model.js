import mongoose, {Schema} from "mongoose";
import bcrypt from "bcrypt"

const userSchema = new Schema({
    name:{
        type: String,
        required: true,
        trim: true,
        index: true
    },
    email:{
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    enrollment:{
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password:{
        type: String,
        requied: [true, "Password is req"]
    },
    department:{
        type: String,
        enum: ["Cse", "Ece", "It", "Bca"]
    },
    year:{
        type: Number,
        required: true,
        max:4,
        min:1
    },
    courses:[{
        type: Schema.Types.ObjectId,
        ref:"Course"
    }],
    attendence:[{
        type: Schema.Types.ObjectId,
        ref: "Attendence"
    }],
    refreshToken:{
        type: String
    }
},{
    timestamps: true
})

userSchema.pre("save", async function (next) {
    
    if(!this.isModified("password")) return next();

    this.password = bcrypt.hash(this.password, 10)
    next()
})

userSchema.methods.isPasswordCorrect = async function (password) {
    return await bcrypt.compare(password, this.password )
}

export const User = mongoose.model("User", userSchema)