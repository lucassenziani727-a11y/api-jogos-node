import jogo from '../models/jogo.js'

class JogoController {
    
    static async listarJogos (req, res){
        try {
            const listarJogos = await jogo.find({})
            res.status(200).json(listarJogos)
        }
    catch(erro){
       res.status(500).json({message: `${erro.message} - jogo nao listado`})
    }} 


    static async listarJogoPorId (req,res) {
        try{
            const id = req.params.id
            const jogoEncontrado = await jogo.findById(id)
            res.status(200).json(jogoEncontrado)
        }
        catch(erro){
        if(!jogoEncontrado){
            return res.status(404).json({message: 'jogo nao encontrado'})
        }
         res.status(500).json({message: `${erro.message} - jogo nao encontrado`})
        }
    }

    static async cadastrarNovoJogo (req,res) {
      try{
        const novoJogo = await jogo.create(req.body);
        res.status(201).json({message: 'criado com sucesso', jogo: novoJogo})
      }
      catch(erro){
       res.status(500).json({message: `${erro.message} - erro ao cadastrar jogo`})
      }
    }

    static async atualizarJogo(req, res) {
    try {
        const id = req.params.id;

        const jogoAtualizado = await jogo.findByIdAndUpdate(
            id,
            req.body,
            { new: true } 
        );

        if (!jogoAtualizado) {
            return res.status(404).json({ message: 'Jogo não encontrado' });
        }

        res.status(200).json({
            message: 'Jogo atualizado com sucesso',
            jogo: jogoAtualizado
        });

    } catch (erro) {
        res.status(500).json({
            message: `${erro.message} - falha ao atualizar`
        });
    }
}

    static async deletaJogo (req,res){
        try{
            const id = req.params.id

            await jogo.findByIdAndDelete(id)
            res.status(200).json({message: 'deletado com sucesso'})
        }
        catch(erro){
            res.status(500).json({message : `${erro.message} - falha ao deletar`})
        }
    }
}


export default JogoController;