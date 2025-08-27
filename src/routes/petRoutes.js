const petController = require ('../controllers/petController.js');
const express = require ('express');

const router = express.Router();

router.get('/',petController.getAllPets);
router.post('/',petController.createPet);
router.get('/:id',petController.getpetById);
router.put('/:id',petController.updatepet);
router.delete('/:id',petController.deletepet);
router.get('/user_id/:id',petController.getpetByUserId);
module.exports = router;