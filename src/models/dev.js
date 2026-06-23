import mongoose from "mongoose";

const desenvolvedoraSchema = new mongoose.Schema({
  id: { type: mongoose.Schema.Types.ObjectId },
  nome: {
    type: String,
    required: true
  },
  pais: {
    type: String,
    required: true
  },
  anoFundacao: {
    type: Number
  }
}, { versionKey: false });

const desenvolvedora = mongoose.model(
  "desenvolvedoras",
  desenvolvedoraSchema
);

export { desenvolvedora, desenvolvedoraSchema };