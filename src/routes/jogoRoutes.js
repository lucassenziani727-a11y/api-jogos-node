import express from 'express';
import jogoController from '../controllers/jogoController.js';

const router = express.Router();

router.get('/jogo', jogoController.listarJogos);
router.get('/jogo/:id', jogoController.listarJogoPorId);
router.post('/jogo', jogoController.cadastrarNovoJogo);
router.put('/jogo/:id', jogoController.atualizarJogo);
router.delete('/jogo/:id', jogoController.deletaJogo);

export default router;