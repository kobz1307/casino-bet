import Fastify from 'fastify';
import crypto from 'node:crypto';

const PORT = Number(process.env.PORT ?? 4000);

const app = Fastify({
  logger: {
    level: 'info'
  }
});

type CommitResponse = {
  eventId: string;
  commitHash: string;
};

type RevealResponse = {
  eventId: string;
  server_seed: string;
  salt: string;
  result: Record<string, unknown>;
};

const events = new Map<string, { seed: Buffer; salt: Buffer; result: Record<string, unknown> }>();

function deriveCommit(seed: Buffer, salt: Buffer) {
  const hash = crypto.createHash('sha256');
  hash.update(seed);
  hash.update(Buffer.from(':'));
  hash.update(salt);
  return hash.digest('hex');
}

function generateOutcome(seed: Buffer, salt: Buffer): Record<string, unknown> {
  const hash = crypto.createHash('sha256').update(Buffer.concat([seed, Buffer.from(':'), salt])).digest();
  const roll = hash.readUInt32BE(0) % 37;
  return { discipline: 'ROULETTE', value: roll };
}

app.post<{ Body: { eventId: string } }>('/rng/commit', async (request): Promise<CommitResponse> => {
  const { eventId } = request.body;
  const seed = crypto.randomBytes(32);
  const salt = crypto.randomBytes(16);
  const commitHash = deriveCommit(seed, salt);
  const result = generateOutcome(seed, salt);
  events.set(eventId, { seed, salt, result });
  return { eventId, commitHash };
});

app.post<{ Body: { eventId: string } }>('/rng/reveal', async (request): Promise<RevealResponse> => {
  const { eventId } = request.body;
  const payload = events.get(eventId);

  if (!payload) {
    throw app.httpErrors.notFound('Unknown eventId');
  }

  const { seed, salt, result } = payload;
  return {
    eventId,
    server_seed: seed.toString('hex'),
    salt: salt.toString('hex'),
    result
  };
});

app.get('/health', async () => ({ status: 'ok' }));

app
  .listen({ port: PORT, host: '0.0.0.0' })
  .then(() => app.log.info(`RNG operator listening on port ${PORT}`))
  .catch((err) => {
    app.log.error(err);
    process.exit(1);
  });
