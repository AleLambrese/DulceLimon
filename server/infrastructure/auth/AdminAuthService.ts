import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';

export interface AdminSession {
  id: string;
  email: string;
  name?: string | null;
}

const TOKEN_EXPIRES_IN = '8h';

export class AdminAuthService {
  constructor(private db: PrismaClient | null) {}

  private getJwtSecret(): string {
    const secret = process.env.JWT_SECRET;
    if (secret && secret.length >= 32) return secret;
    if (process.env.NODE_ENV === 'production') {
      throw new Error('JWT_SECRET debe configurarse con al menos 32 caracteres en produccion.');
    }
    return 'development-only-secret-change-before-production';
  }

  async login(email: string, password: string): Promise<{ token: string; admin: AdminSession }> {
    const cleanEmail = email.trim().toLowerCase();
    const admin = await this.findAdmin(cleanEmail);
    if (!admin) {
      throw new Error('Credenciales invalidas.');
    }

    const isValidPassword = await bcrypt.compare(password, admin.passwordHash);
    if (!isValidPassword) {
      throw new Error('Credenciales invalidas.');
    }

    const session: AdminSession = {
      id: admin.id,
      email: admin.email,
      name: admin.name,
    };

    const token = jwt.sign(session, this.getJwtSecret(), {
      expiresIn: TOKEN_EXPIRES_IN,
      issuer: 'dulce-limon',
      audience: 'admin',
    });

    return { token, admin: session };
  }

  verifyToken(token: string): AdminSession {
    return jwt.verify(token, this.getJwtSecret(), {
      issuer: 'dulce-limon',
      audience: 'admin',
    }) as AdminSession;
  }

  private async findAdmin(email: string): Promise<(AdminSession & { passwordHash: string }) | null> {
    if (this.db) {
      const admin = await this.db.adminUser.findUnique({ where: { email } });
      if (!admin) return null;
      return {
        id: admin.id,
        email: admin.email,
        name: admin.name,
        passwordHash: admin.passwordHash,
      };
    }

    const envEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const envPassword = process.env.ADMIN_PASSWORD;
    if (!envEmail || !envPassword || email !== envEmail) return null;

    return {
      id: 'env-admin',
      email: envEmail,
      name: process.env.ADMIN_NAME || 'Dulce Limon Admin',
      passwordHash: await bcrypt.hash(envPassword, 4),
    };
  }
}
