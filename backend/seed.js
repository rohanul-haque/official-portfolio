import "dotenv/config";
import bcrypt from "bcrypt";
import mongoose from "mongoose";

import ConnectDB from "./src/db/ConnectDB.js";
import User from "./src/models/User.js";

const seedAdmin = async () => {
  try {
    await ConnectDB();

    const name = process.env.ADMIN_NAME || "Admin";
    const email = process.env.ADMIN_EMAIL || "admin@portfolio.com";
    const password = process.env.ADMIN_PASSWORD || "admin123";
    const image =
      process.env.ADMIN_IMAGE ||
      "https://ui-avatars.com/api/?name=Admin&background=0D8ABC&color=fff";

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log(`ℹ️ Admin user already exists: ${email}`);
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      name,
      email,
      password: hashedPassword,
      image,
    });

    console.log("✅ Admin user seeded successfully!");
    console.log(`   Email: ${email}`);
    console.log(`   Password: ${password}`);
  } catch (error) {
    console.error("❌ Failed to seed admin user:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seedAdmin();
