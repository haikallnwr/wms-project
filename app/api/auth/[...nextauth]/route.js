import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        uname: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        try {
          const res = await fetch(`${process.env.NEXT_API_URL}/api/users/login`, {
            method: "POST",
            body: JSON.stringify({
              uname: credentials?.uname,
              password: credentials?.password,
            }),
            headers: { "Content-Type": "application/json" },
          });

          const data = await res.json();

      
          if (!res.ok) {
            throw new Error(data.err);
          }

          const token = data.data;

          const userRes = await fetch(`${process.env.NEXT_API_URL}/api/users/me`, {
            method: "GET",
            headers: { Authorization: token },
          });

          const getUser = await userRes.json();
          
          if (!userRes.ok) {
            throw new Error(getUser.err);
          }

          const user = getUser.data;
          if (user && token) {
            return {
              id: user.id || user.full_name,
              name: user.full_name,
              role: user.role,
              accessToken: token,
            };
          }
          return null;
        } catch (error) {

             throw new Error(error.message);
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = user.accessToken;
        token.role = user.role;
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.accessToken = token.accessToken;
        session.user.role = token.role;
        session.user.id = token.id;
      }
      return session;
    },
  },
  pages: {
    signIn: "/",
  },
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };