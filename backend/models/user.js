const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  userId: { type: Number, unique: true }, // Auto-increment custom ID
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
   mobile: { type: String, required: true }, // ✅ new field added
  password: { type: String, required: true },
  businessCategory: { type: String, default: "" },
  businessName: { type: String, default: "" },
  dob: { type: String, default: "" },
  address: { type: String, default: "" },
  role: { type: String, enum: ["Member", "Leader"], default: "Member" } // optional
});

// ✅ Auto-increment userId before saving
UserSchema.pre("save", async function (next) {
  if (this.isNew) {
    const lastUser = await mongoose.model("User").findOne().sort("-userId");
    this.userId = lastUser ? lastUser.userId + 1 : 1;
  }
  next();
});

module.exports = mongoose.model("User", UserSchema);
