import Fastify from 'fastify';
import fastifyWebsocket from '@fastify/websocket';

const PORT = Number(process.env.PORT ?? 3000);

async function buildServer() {
  const app = Fastify({
    logger: {
      level: 'info'
    }
  });

  await app.register(fastifyWebsocket);

  app.get('/health', async () => ({ status: 'ok' }));

  app.get('/ws', { websocket: true }, (connection) => {
    connection.socket.send(JSON.stringify({ type: 'welcome', message: 'CryptoBet Arena API' }));
  });

  return app;
}

async function start() {
  const app = await buildServer();
  try {
    await app.listen({ port: PORT, host: '0.0.0.0' });
    app.log.info(`API server listening on port ${PORT}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}

start();
