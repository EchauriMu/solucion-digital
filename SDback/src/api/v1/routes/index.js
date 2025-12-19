import { Router } from 'express';
import authRoutes from './authRoutes';  // Rutas de autenticación
import config from '../../../config/config';  // Configuración para el URL base

const routerAPI = (app) => {
  const router = Router();
  const api = config.API_URL;  // Obtener la URL base desde la configuración

  // Aplicamos el prefijo base a todas las rutas
  app.use(api, router);

  router.use('/auth', authRoutes);  // Ruta base es /api/v1/auth/login, /api/v1/auth/register

  return router;
};

export default routerAPI;
