import app from './app.js';
import { config } from './config.js';
import { prisma } from './prisma.js';

async function bootstrap() {
  try {
    await prisma.$connect();
    app.listen(config.port, () => console.log(`API running on port ${config.port}`));
  } catch (error) {
    console.error('Failed to start server', error);
    process.exit(1);
  }
}

bootstrap();
