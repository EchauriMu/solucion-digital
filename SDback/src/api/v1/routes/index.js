import { Router } from 'express';
import authRoutes from './authRoutes.js';
import productRoutes from './productRoutes.js';
import categoryRoutes from './categoryRoutes.js'; // Import category routes
import config from '../../../config/config.js';

const routerAPI = (app) => {
  const router = Router();
  const api = config.API_URL;

  app.use(api, router);

  router.use('/auth', authRoutes);
  router.use('/products', productRoutes);
  router.use('/categories', categoryRoutes); // Use category routes

  return router;
};

export default routerAPI;
