const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();


module.exports = {
    async createPet(req, res) {
        const { name,apelido,profile,idade,id_pet} = req.body;

        try {
            const newPet = await prisma.pet.create({
                data: {
                    name,
                    apelido,
                    profile,
                    idade,
                    id_pet,
                },
            });
            res.status(201).json(newPet);
        } catch (error) {
            res.status(500).json({ error: 'Falha ao adicionar Pet' });
        }
    },

    async getAllPets (req, res) {
        try {
            const pets = await prisma.pet.findMany();
            res.status(200).json(pets);
        } catch (error) {
            res.status(500).json({ error: 'Falha ao achar pet' });
        }
    },

    
    async getpetByUserId (req, res) {
        const { user_id } = req.params;

        try {
            const pets = await prisma.pet.findMany({
                where: { id_pet: parseInt(user_id) },
            });
            res.status(200).json(pets);
        } catch (error) {
            res.status(500).json({ error: 'Falha ao achar pet pelo dono' });
        }
    },

    async getpetById (req, res) {
        const { id } = req.params;

        try {
            const pets = await prisma.pet.findUnique({
                where: { id: parseInt(id) },
            });
            if (!pets) {
                return res.status(404).json({ error: 'pet not found' });
            }
            res.status(200).json(pets);
        } catch (error) {
            res.status(500).json({ error: 'Failed to retrieve pet' });
        }
    },

    async updatepet (req, res) {
        const { id } = req.params;
        const { name,apelido,profile,idade,id_pet } = req.body;

        try {
            const updatedpet = await prisma.pet.update({
                where: { id: parseInt(id) },
                data: {
                    name,
                    apelido,
                    profile,
                    idade,
                    id_pet,
                },
            });
            res.status(200).json(updatedpet);
        } catch (error) {
            res.status(500).json({ error: 'Falha ao atualizar informações do pet!' });
        }
    },

    async deletepet (req, res) {
        const { id } = req.params;

        try {
            await prisma.pet.delete({
                where: { id: parseInt(id) },
            });
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ error: 'Falha ao deletar pet :(' });
        }
    }


};
    