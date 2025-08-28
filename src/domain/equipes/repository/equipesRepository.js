const db = require("../../../config/db");
 
class EquipesRepository {
    async findAll() {
        const [row] = await db.query("SELECT * FROM equipes");
        return row;
    }
 
    async create(data) {
        const { nome, tempo, id_periodo } = data;
        const [result] = await db.query(
            "INSERT INTO equipes (nome, tempo, id_periodo) VALUES (?, ?, ?)",
            [nome, tempo, id_periodo]
        );
        return { id: result.insertId, ...data };
    }
 
    async findByTime(id_periodo) {
        const [row] = await db.query("SELECT * FROM equipes WHERE id_periodo = ? ORDER BY tempo ASC;",[id_periodo]);
        return row;
    }

    async updateTime(data){
        const {novoTempo,id_equipe}= data
        const [result] = await db.query(
            "UPDATE equipes SET tempo = ? WHERE id = ?",[novoTempo, id_equipe]);
        return { id: result.insertId, ...data };
    }

}
 
// // Teste de chamada automática
// (async () => {
//     const equipesRepo = new EquipesRepository();
//     try {
//         const data = await equipesRepo.findByTime(1);
//         console.log(data);
//     } catch (erro) {
//         console.error("Erro ao buscar classificações:", erro);
//     }
// })();
 
// Exportar corretamente a classe
module.exports = new EquipesRepository();