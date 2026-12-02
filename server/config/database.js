import mongoose from "mongoose";

const connectToDatabase = async () => {
  mongoose.connection.on("connected", () => console.log("MongoDB connected!"));
  await mongoose.connect(process.env.MONGO_URI);
};

export default connectToDatabase;
