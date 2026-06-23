import { desenvolvedora } from "../models/dev.js";

class DevController {
    
    static async listarDevs (req, res){
        try {
            const devs = await desenvolvedora.find({})
            res.status(200).json(devs)
        }
    catch(erro){
       res.status(500).json({message: `${erro.message} - Dev nao listado`})
    }} 


    static async listarDevporId (req,res) {
        try{
            const id = req.params.id
            const devEncontrado = await desenvolvedora.findById(id)
            res.status(200).json(devEncontrado)
        }
        catch(erro){
         res.status(500).json({message: `${erro.message} - Dev nao encontrado`})
        }
    }

    static async cadastrarNovoDev (req,res) {
      try{
        const novoDev = await desenvolvedora.create(req.body);
        res.status(201).json({message: 'criado com sucesso', desenvolvedora: novoDev})
      }
      catch(erro){
       res.status(500).json({message: `${erro.message} - erro ao cadastrar desenvolvedora`})
      }
    }

    static async atualizarDev (req,res){
        try{
            const id = req.params.id
            
         const update =  await desenvolvedora.findByIdAndUpdate(id, req.body, {new: true});
            res.status(200).json({message : 'desenvolvedora atualizada com sucesso'})
        }
        catch(erro){
           res.status(500).json({message: `${erro.message} - falha ao atualizar`})
        }
    }

    static async deletaDev (req,res){
        try{
            const id = req.params.id

            await desenvolvedora.findByIdAndDelete(id)
            res.status(200).json({message: 'deletado com sucesso'})
        }
        catch(erro){
            res.status(500).json({message : `${erro.message} - falha ao deletar`})
        }
    }
}


export default DevController;


