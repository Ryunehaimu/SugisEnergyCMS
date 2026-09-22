import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcrypt';
import { z } from 'zod';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(128),
});

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        // 🔒 SECURITY: Validate and parse inputs with Zod before any DB query
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const { email, password } = parsed.data;

        const user = await prisma.user.findUnique({ where: { email } });

        // 🔒 SECURITY: Use timing-safe comparison via bcrypt to prevent user enumeration
        if (!user) {
          await bcrypt.compare(password, '$2b$10$invalidhashtopreventtimingattacks');
          return null;
        }

        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) return null;

        // 🔒 SECURITY: Never return the password hash to the session
        return { id: user.id, email: user.email, role: user.role };
      },
    }),
  ],
  session: {
    strategy: 'jwt',
    // 🔒 SECURITY: Short-lived access tokens (8 hours)
    maxAge: 8 * 60 * 60,
  },
  cookies: {
    sessionToken: {
      options: {
        // 🔒 SECURITY: HttpOnly prevents XSS token theft
        httpOnly: true,
        // 🔒 SECURITY: SameSite prevents CSRF
        sameSite: 'lax',
        // 🔒 SECURITY: Secure ensures HTTPS-only in production
        secure: process.env.NODE_ENV === 'production',
        path: '/',
      },
    },
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role;
        token.id = (user as any).id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).role = token.role;
        (session.user as any).id = token.id;
      }
      return session;
    },
  },
  pages: {
    signIn: '/admin/login',
  },
});
