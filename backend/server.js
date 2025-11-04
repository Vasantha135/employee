
import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import http from 'http';
import cors from 'cors';
import bodyParser from 'body-parser';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { makeExecutableSchema } from '@graphql-tools/schema';
import { connectDB } from './db.js';
import { typeDefs } from './schema.js';
import { resolvers } from './resolvers.js';

const PORT = process.env.PORT || 4000;

async function start() {
  const db = await connectDB();

  const schema = makeExecutableSchema({ typeDefs, resolvers });
  const server = new ApolloServer({ schema });
  await server.start();

  const app = express();
  app.use(cors());
  app.use(bodyParser.json());

  app.use('/graphql', expressMiddleware(server, {
    context: async ({ req }) => ({ db })
  }));

  const httpServer = http.createServer(app);
  httpServer.listen(PORT, () => {
    console.log(`🚀 Apollo Server (GraphQL) running at http://localhost:${PORT}/graphql`);
  });
}

start().catch(err => { console.error(err); process.exit(1); });
