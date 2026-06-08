const { create, get , editData, updateData, add_images, deleteImgs, deleteProduct,} = require('../controller/productController');

const productRouter = require("express").Router();
productRouter.post('/create', create);
productRouter.get('/', get);
productRouter.delete('/delete/:_id', deleteProduct);
// brandRouter.patch('/update/:_id', update);
productRouter.get('/edit/:id',editData);
productRouter.put('/updateData/:id',updateData);
productRouter.post('/add-images/:id', add_images)
productRouter.put("/remove-img/:id", deleteImgs)



module.exports = productRouter;
