const equipesRepository = require("../repository/equipesRepository")
 
class EquipesControllers{
 
    async findAll(req,res){
 
        try{
            const dados = await equipesRepository.findAll();
            res.status(200).json(dados)
        }catch(err){
            res.status(500).json({mensagem:"Erro ao buscar equipes"})
        }
    }
 
    async create(req,res){ //para criar
 
        try{
            const date= req.body;
            const dado=await equipesRepository.create(date);
            res.status(201).json(dado);
        }catch(err){
            res.status(500).json({erro:"Erro em criar a equipe."});
 
        }
    }
 
    async findByTime(req,res){
 
        try{
            const id_periodo=(req.params.id_periodo)
            const dados = await equipesRepository.findByTime(id_periodo);
            res.status(200).json(dados)
        }catch(err){
            res.status(500).json({mensagem:"Erro ao buscar melhores equipes"})
        }
    }
   
   async updateTime(req,res){
    try{
        const time = req.body
        const newDado = await equipesRepository.updateTime(time)
        res.status(201).json(newDado)
    }catch(err){
        res.status(500).json({alerta:"Erro"})
    }
   }
 
}
 
module.exports = new EquipesControllers()