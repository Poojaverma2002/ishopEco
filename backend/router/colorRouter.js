const { get, create, deleteColor,editData,updateData,update} = require('../controller/colorController');

const colorRouter = require("express").Router();
colorRouter.post('/create', create);
colorRouter.get('/', get);
colorRouter.delete('/delete/:_id', deleteColor);
colorRouter.patch('/update/:_id', update);
colorRouter.get('/edit/:id',editData);
colorRouter.put('/updateData/:id',updateData);


module.exports = colorRouter;
