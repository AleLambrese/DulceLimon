import 'dotenv/config';
import express from 'express';
import path from 'path';
import cookieParser from 'cookie-parser';
import { createServer as createViteServer } from 'vite';
import { DependencyContainer } from './server/infrastructure/DependencyContainer';
import { AdminAuthService } from './server/infrastructure/auth/AdminAuthService';
import { prisma } from './server/infrastructure/prismaClient';
import {
  businessSettingsSchema,
  categoryCreateSchema,
  categoryUpdateSchema,
  landingTextsSchema,
  loginSchema,
  productSchema,
  productUpdateSchema,
} from './server/validation/schemas';

const PORT = Number(process.env.PORT || 3000);
const SESSION_COOKIE = 'dulce_limon_admin';
const isProductionRuntime =
  process.env.NODE_ENV === 'production' || Boolean(process.argv[1]?.includes(`${path.sep}dist${path.sep}`));

async function startServer() {
  const app = express();
  const container = DependencyContainer.getInstance();
  const authService = new AdminAuthService(process.env.DATABASE_URL ? prisma : null);

  app.use(express.json({ limit: '10mb' }));
  app.use(cookieParser());

  app.use((req, res, next) => {
    const requestOrigin = req.headers.origin;
    const allowedOrigin = process.env.FRONTEND_ORIGIN || requestOrigin || '';
    if (allowedOrigin) {
      res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
      res.setHeader('Vary', 'Origin');
    }
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.setHeader('Access-Control-Allow-Credentials', 'true');

    if (req.method === 'OPTIONS') {
      res.sendStatus(200);
      return;
    }
    next();
  });

  const adminAuth = (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const bearer = req.headers.authorization?.replace(/^Bearer\s+/i, '');
    const token = req.cookies?.[SESSION_COOKIE] || bearer;
    if (!token) {
      res.status(401).json({ error: 'No autorizado. Inicia sesion como administrador.' });
      return;
    }

    try {
      (req as any).admin = authService.verifyToken(token);
      next();
    } catch {
      res.status(401).json({ error: 'Sesion invalida o expirada.' });
    }
  };

  const setSessionCookie = (res: express.Response, token: string) => {
    res.cookie(SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 8 * 60 * 60 * 1000,
      path: '/',
    });
  };

  const parseBody = <T>(schema: { parse: (value: unknown) => T }, body: unknown): T => schema.parse(body);

  app.get('/api/health', (req, res) => {
    res.json({
      status: 'healthy',
      adminEnabled: true,
      architecture: 'Clean Architecture',
      persistence: process.env.DATABASE_URL ? 'postgresql' : 'json-development-fallback',
    });
  });

  app.post('/api/auth/login', async (req, res) => {
    try {
      const credentials = parseBody(loginSchema, req.body);
      const { token, admin } = await authService.login(credentials.email, credentials.password);
      setSessionCookie(res, token);
      res.json({ success: true, admin });
    } catch (err: any) {
      res.status(401).json({ success: false, error: err.message || 'Credenciales invalidas.' });
    }
  });

  app.post('/api/auth/logout', (req, res) => {
    res.clearCookie(SESSION_COOKIE, { path: '/' });
    res.json({ success: true });
  });

  app.get('/api/auth/me', adminAuth, (req, res) => {
    res.json({ admin: (req as any).admin });
  });

  app.get('/api/landing-texts', async (req, res) => {
    try {
      const texts = await container.getLandingTextsUseCase.execute();
      res.json(texts);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put('/api/landing-texts', adminAuth, async (req, res) => {
    try {
      const texts = parseBody(landingTextsSchema, req.body);
      const updated = await container.updateLandingTextsUseCase.execute(texts);
      res.json({ success: true, message: 'Textos de la landing guardados correctamente.', data: updated });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.get('/api/settings', async (req, res) => {
    try {
      const settings = await container.getBusinessSettingsUseCase.execute();
      res.json(settings);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put('/api/settings', adminAuth, async (req, res) => {
    try {
      const settings = parseBody(businessSettingsSchema, req.body);
      const updated = await container.updateBusinessSettingsUseCase.execute(settings);
      res.json({ success: true, data: updated });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.get('/api/categories', async (req, res) => {
    try {
      const categories = await container.getCategoriesUseCase.execute();
      res.json(categories);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/categories', adminAuth, async (req, res) => {
    try {
      const { name, description } = parseBody(categoryCreateSchema, req.body);
      const category = await container.createCategoryUseCase.execute(name, description);
      res.status(201).json(category);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.put('/api/categories/:id', adminAuth, async (req, res) => {
    try {
      const { id } = req.params;
      const { name, description } = parseBody(categoryUpdateSchema, req.body);
      const updated = await container.updateCategoryUseCase.execute(id, name, description);
      res.json(updated);
    } catch (err: any) {
      res.status(err.message.includes('encontrada') ? 404 : 400).json({ error: err.message });
    }
  });

  app.delete('/api/categories/:id', adminAuth, async (req, res) => {
    try {
      const { id } = req.params;
      await container.deleteCategoryUseCase.execute(id);
      res.json({ success: true, message: 'Categoria eliminada' });
    } catch (err: any) {
      res.status(404).json({ error: err.message });
    }
  });

  app.get('/api/products', async (req, res) => {
    try {
      const products = await container.getProductsUseCase.execute();
      res.json(products);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/products', adminAuth, async (req, res) => {
    try {
      const payload = parseBody(productSchema, req.body);
      const product = await container.createProductUseCase.execute(payload);
      res.status(201).json(product);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.put('/api/products/:id', adminAuth, async (req, res) => {
    try {
      const { id } = req.params;
      const payload = parseBody(productUpdateSchema, req.body);
      const updated = await container.updateProductUseCase.execute(id, payload);
      res.json(updated);
    } catch (err: any) {
      res.status(err.message.includes('catalogo') ? 404 : 400).json({ error: err.message });
    }
  });

  app.delete('/api/products/:id', adminAuth, async (req, res) => {
    try {
      const { id } = req.params;
      await container.deleteProductUseCase.execute(id);
      res.json({ success: true, message: 'Producto eliminado' });
    } catch (err: any) {
      res.status(404).json({ error: err.message });
    }
  });

  if (!isProductionRuntime) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Dulce Limon] Servidor corriendo en http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Error al inicializar el servidor:', err);
});
