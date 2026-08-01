const bcrypt = require("bcryptjs");
const User = require("../models/user");

/**
 * Ensures a default admin account always exists so the Admin Panel is
 * accessible immediately after setup, without a manual DB edit.
 * Credentials are read from .env, with sane fallbacks for local dev.
 * IMPORTANT: change these in production via environment variables.
 */
const seedDefaultAdmin = async () => {
  try {
    const adminEmail = process.env.DEFAULT_ADMIN_EMAIL || "admin@shopmern.com";
    const adminPassword = process.env.DEFAULT_ADMIN_PASSWORD || "Admin@123";

    const existingAdmin = await User.findOne({ email: adminEmail });
    if (existingAdmin) {
      // Make sure the account keeps admin privileges even if it was edited
      if (existingAdmin.role !== "admin") {
        existingAdmin.role = "admin";
        await existingAdmin.save();
      }
      return;
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(adminPassword, salt);

    await User.create({
      name: "Admin",
      email: adminEmail,
      password: hashedPassword,
      role: "admin",
    });

    console.log(`Default admin created -> email: ${adminEmail} | password: ${adminPassword}`);
    console.log("Change these credentials via DEFAULT_ADMIN_EMAIL / DEFAULT_ADMIN_PASSWORD in .env for production.");
  } catch (error) {
    console.error("Failed to seed default admin:", error.message);
  }
};

module.exports = seedDefaultAdmin;
