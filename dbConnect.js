import mongoose from "mongoose";

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    console.log("MongoDB conectado");
  } catch (error) {
    console.log("Erro ao conectar MongoDB:", error);
  }
}

export default connectDB;