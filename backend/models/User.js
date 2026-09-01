const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: {
      type: String,
      select: false,
    },
    // Kept select:false for accounts created by the previous schema.
    // New registrations always write passwordHash and remove this field.
    password: {
      type: String,
      select: false,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    telegramUsername: {
      type: String,
      required: true,
      trim: true,
    },
    isEmailVerified: {
      type: Boolean,
      default: false,
    },
    verificationCodeHash: {
      type: String,
      select: false,
    },
    verificationCodeExpiresAt: {
      type: Date,
      select: false,
    },
    verificationAttempts: {
      type: Number,
      default: 0,
      select: false,
    },
    lastVerificationSentAt: {
      type: Date,
      select: false,
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  { timestamps: true }
);

userSchema.pre("validate", function validatePassword(next) {
  if (!this.passwordHash && !this.password) {
    this.invalidate("passwordHash", "A password hash is required");
  }
  next();
});

module.exports = mongoose.model("User", userSchema);