import mongoose from "mongoose";
import { desenvolvedoraSchema } from "./dev.js";

const jogoSchema = new mongoose.Schema({
  id: { type: mongoose.Schema.Types.ObjectId },

  nome: {
    type: String,
    required: true
  },

  genero: {
    type: String,
    required: true
  },

  preco: {
    type: Number,
    required: true
  },

  anoLancamento: {
    type: Number
  },

  desenvolvedora: desenvolvedoraSchema

}, { versionKey: false });

const jogo = mongoose.model("jogos", jogoSchema);

export default jogo;