import pino from 'pino';

const logger = pino({ level: 'info' });
const intervalMs = Number(process.env.EVENT_INTERVAL_MS ?? 30000);

logger.info({ intervalMs }, 'Game orchestrator bootstrap complete (placeholder)');

setInterval(() => {
  logger.info('Orchestrator heartbeat tick');
}, intervalMs);
