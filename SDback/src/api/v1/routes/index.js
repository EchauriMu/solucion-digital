import { Router } from 'express';
<<<<<<< HEAD
import authRoutes from './authRoutes.js';
import productRoutes from './productRoutes.js';
import categoryRoutes from './categoryRoutes.js'; // Import category routes
import config from '../../../config/config.js';
=======
import authRoutes from './authRoutes';  // Rutas de autenticación
const productRoutes = require('./productRoutes');  // Rutas de productos
import config from '../../../config/config';  // Configuración para el URL base
>>>>>>> e70a61756a9f4dad045d20d2df1bd0a828184dcb

const routerAPI = (app) => {
  const router = Router();
  const api = config.API_URL;

  app.use(api, router);

<<<<<<< HEAD
  router.use('/auth', authRoutes);
  router.use('/products', productRoutes);
  router.use('/categories', categoryRoutes); // Use category routes
=======
  router.use('/auth', authRoutes);  // Ruta base es /api/v1/auth/login, /api/v1/auth/register
  router.use('/products', productRoutes);  // Ruta base es /api/v1/products
>>>>>>> e70a61756a9f4dad045d20d2df1bd0a828184dcb

  return router;
};

export default routerAPI;
