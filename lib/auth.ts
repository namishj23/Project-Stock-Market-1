import NextAuth, { type DefaultSession } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
    } & DefaultSession["user"];
  }
}

export const {
  handlers: { GET, POST },
  auth,
  signIn,
  signOut,
} = NextAuth({
  adapter: PrismaAdapter(prisma) as any,
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: "database",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  pages: {
    signIn: "/",
  },
  callbacks: {
    async signIn({ user, account }) {
      try {
        // Allow sign-in if user has email
        if (!user.email) return false;
        
        // PrismaAdapter handles user creation/update automatically
        // But we can initialize user stats if needed
        if (account?.provider === "google") {
          try {
            await prisma.user.upsert({
              where: { email: user.email },
              update: {
                name: user.name || undefined,
                image: user.image || undefined,
                googleId: account.providerAccountId,
              },
              create: {
                email: user.email,
                name: user.name || undefined,
                image: user.image || undefined,
                googleId: account.providerAccountId,
                is18PlusConfirmed: false,
                totalWins: 0,
                totalPredictions: 0,
                correctPredictions: 0,
              },
            });
          } catch (error) {
            // User might already exist, that's fine
            console.error("Error upserting user:", error);
          }
        }
        
        return true;
      } catch (error) {
        console.error("Sign in error:", error);
        return false;
      }
    },
    async session({ session, user }) {
      try {
        if (session.user && user) {
          session.user.id = user.id;
          session.user.email = user.email;
          session.user.name = user.name;
          session.user.image = user.image;
        }
        return session;
      } catch (error) {
        console.error("Session callback error:", error);
        return session;
      }
    },
  },
  debug: process.env.NODE_ENV === "development",
});
