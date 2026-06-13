import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { DependencyContainer } from './server/infrastructure/DependencyContainer';

const PORT = 3000;
const ADMIN_PIN = '1234'; // Default PIN code for management

async function startServer() {
  const app = express();
  const container = DependencyContainer.getInstance();

  // Basic Middlewares
  app.use(express.json({ limit: '10mb' })); // Allows base64 image uploads up to 10MB

  // Custom CORS middleware to allow cross-origin requests
  app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-admin-pin');
    
    if (req.method === 'OPTIONS') {
      res.sendStatus(200);
    } else {
      next();
    }
  });

  // Authentication Middleware for Write Endpoints
  const adminAuth = (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const pin = req.headers['x-admin-pin'] as string;
    if (pin === ADMIN_PIN) {
      next();
    } else {
      res.status(401).json({ error: 'No autorizado. PIN incorrecto.' });
    }
  };

  // --- API ROUTES FIRST (Clean Architecture Controllers) ---

  // Health check and environment telemetry info
  app.get('/api/health', (req, res) => {
    res.json({ status: 'healthy', adminEnabled: true, architecture: 'Clean Architecture' });
  });

  // Verify PIN
  app.post('/api/auth/verify', (req, res) => {
    const { pin } = req.body;
    if (pin === ADMIN_PIN) {
      res.json({ success: true, message: 'Autenticado' });
    } else {
      res.status(400).json({ success: false, error: 'Código PIN inválido' });
    }
  });

  // Landing Page Texts Router/Controllers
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
      const texts = req.body;
      const updated = await container.updateLandingTextsUseCase.execute(texts);
      res.json({ success: true, message: 'Textos de la landing guardados correctamente.', data: updated });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  // Categories Router/Controllers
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
      const { name, description } = req.body;
      const category = await container.createCategoryUseCase.execute(name, description);
      res.status(201).json(category);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.put('/api/categories/:id', adminAuth, async (req, res) => {
    try {
      const { id } = req.params;
      const { name, description } = req.body;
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
      res.json({ success: true, message: 'Categoría eliminada' });
    } catch (err: any) {
      res.status(404).json({ error: err.message });
    }
  });

  // Products Router/Controllers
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
      const product = await container.createProductUseCase.execute(req.body);
      res.status(201).json(product);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.put('/api/products/:id', adminAuth, async (req, res) => {
    try {
      const { id } = req.params;
      const updated = await container.updateProductUseCase.execute(id, req.body);
      res.json(updated);
    } catch (err: any) {
      res.status(err.message.includes('catálogo') ? 404 : 400).json({ error: err.message });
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

  // --- VITE AND FRONTEND ROUTING ---

  if (process.env.NODE_ENV !== 'production') {
    // Development server using Vite middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Production serving static files
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Full-stack Clean Arch] Servidor corriendo en http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Error al inicializar el servidor:', err);
});
