import Fastify from 'fastify';

const PORT = Number(process.env.PORT ?? 4500);
const webhookUrl = process.env.API_WEBHOOK_URL ?? 'http://localhost:3001/api/payments/webhook';

const app = Fastify({
  logger: {
    level: 'info'
  }
});

app.post('/payments/start', async (request, reply) => {
  const { amount, userId } = request.body as { amount: number; userId: string };
  const txId = `tx_${Date.now()}`;
  app.log.info({ txId, amount, userId }, 'Initiated mock payment');
  return { txId, redirectUrl: `/payments/confirm?txId=${txId}&userId=${userId}&amount=${amount}` };
});

app.get('/payments/confirm', async (request, reply) => {
  const { txId, userId, amount } = request.query as { txId: string; userId: string; amount: string };
  app.log.info({ txId }, 'Confirming mock payment');
  // В реальной реализации здесь был бы POST на API. Пока выводим инструкцию.
  return {
    message: 'POST to webhook manually for now',
    webhookUrl,
    payload: {
      txId,
      userId,
      amount: Number(amount),
      status: 'SUCCESS'
    }
  };
});

app.get('/health', async () => ({ status: 'ok' }));

app
  .listen({ port: PORT, host: '0.0.0.0' })
  .then(() => app.log.info(`Payments mock listening on port ${PORT}`))
  .catch((err) => {
    app.log.error(err);
    process.exit(1);
  });
