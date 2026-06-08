const { get, create , deleteCategory, update, editData, updateData} = require('../controller/brandController');

const brandRouter = require("express").Router();
brandRouter.post('/create', create);
brandRouter.get('/', get);
brandRouter.delete('/delete/:_id', deleteCategory);
brandRouter.patch('/update/:_id', update);
brandRouter.get('/edit/:id',editData);
brandRouter.put('/updateData/:id',updateData);


module.exports = brandRouter;
