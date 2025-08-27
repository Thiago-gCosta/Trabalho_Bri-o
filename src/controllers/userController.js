const {PrismaClient} = require('@prisma/client');
const prisma = new PrismaClient();
module.exports = {
async createUser(req, res) {
    const {name, email, password, profile} = req.body;

    try {
        const newUser = await prisma.user.create({
            data: {
                name,
                email,
                password,
                profile,
            },
        });
        res.status(201).json(newUser);

    } catch (error) {
        res.status(500).json({ error: "Falha ao criar usuario!"})
    }
},
async getAllUsers(req, res) {
    try {
        const users = await prisma.user.findMany();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ error: "Falha ao achar usuario!"})
    }
},

async getUserById(req, res) {
    const {id} =  req.params;
    try{
        const user = await prisma.user.findUnique({
            where: { id:parseInt(id)},
        });
        if(!user){
            return res.status(404).json({error:"Usuário não econtrado"});
        }
        res.status(200).json(user)
    }catch (error) {
        res.status(500).json({ error: "Falha ao achar usuario!"})
    }
},

async updateUser(req, res) {
    const { id } = req.params;
    const {name, email, password, profile} = req.body;

    try {
      const updatedUser = await prisma.user.update({
        where: { id: parseInt(id) },
        data: {
                name,
                email,
                password,
                profile,
            },
      });
      res.status(200).json(updatedUser);
    } catch (error) {
      res.status(500).json({ error: 'Falha ao atualizar usuario' });
    }
  },


  async deleteUser(req, res) {
    const { id } = req.params;

    try {
      await prisma.user.delete({
        where: { id: parseInt(id) },
      });
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: 'Falha ao deletar usuário!' });
    }
  }
}