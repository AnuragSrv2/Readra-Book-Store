import mongoose from "mongoose";

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is not configured");
    }

    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log(" MongoDB connected successfully to database ");
    return true;
  } catch (err) {
    const atlasNetworkIssue =
      err.message.includes(
        "Could not connect to any servers in your MongoDB Atlas cluster"
      ) ||
      err.message.includes("Server selection timed out");

    console.error(" MongoDB connection error:", err.message);

    if (atlasNetworkIssue) {
      console.error(
        " Atlas access check: add your current public IP in MongoDB Atlas Network Access, and confirm the cluster allows client connections."
      );
      console.error(
        " Atlas URI check: confirm the username, password, and cluster host in backend/.env are correct."
      );
    }

    throw err;
  }
};

export default connectDB;
