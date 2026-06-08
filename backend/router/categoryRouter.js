

const { get, create, deleteCategory, update, editData, updateData } = require('../controller/categoryController');

const categoryRouter = require("express").Router();

categoryRouter.post('/create', create);
categoryRouter.get('/',get);
categoryRouter.delete('/delete/:_id', deleteCategory);
categoryRouter.patch('/update/:_id', update);
categoryRouter.get('/edit/:id',editData);
categoryRouter.put('/updateData/:id',updateData);


module.exports = categoryRouter;
