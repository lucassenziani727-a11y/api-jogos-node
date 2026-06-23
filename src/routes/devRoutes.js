import express, { Router } from 'express'
import devController from '../controllers/devController.js'

const router = express.Router();

router.get('/devs', devController.listarDevs);
router.get('/devs/:id', devController.listarDevporId);
router.post('/devs', devController.cadastrarNovoDev);
router.put('/devs/:id', devController.atualizarDev);
router.delete('/devs/:id', devController.deletaDev);

export default router;