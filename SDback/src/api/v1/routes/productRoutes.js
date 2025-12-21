<<<<<<< HEAD
// src/api/v1/routes/productRoutes.js
import { Router } from 'express';
import { 
    getProducts, 
    getProductById, 
    getAllProductsSimple,
    createProduct,
    updateProduct,
    deleteProduct
} from '../controllers/product.Controller.js';
import { authenticateToken } from '../middlewares/authMiddleware.js';

import { uploadSingleImage } from '../middlewares/multer.middleware.js';

const router = Router();

// --- Public or General Routes ---
router.get('/', authenticateToken, getProducts);
router.get('/simple', authenticateToken, getAllProductsSimple);
router.get('/:id', authenticateToken, getProductById);

// --- Admin CRUD Routes ---
router.post(
    '/', 
    [authenticateToken,  uploadSingleImage], 
    createProduct
);

router.put(
    '/:id', 
    [authenticateToken, uploadSingleImage], 
    updateProduct
);

router.delete(
    '/:id', 
    [authenticateToken], 
    deleteProduct
);


export default router;
=======
const { Router } = require('express');
const {
  getAllProducts,
  getProductById
} = require('../controllers/product.Controller');

const router = Router();

router.get('/', getAllProducts);
router.get('/:id', getProductById);

module.exports = router;
>>>>>>> e70a61756a9f4dad045d20d2df1bd0a828184dcb
