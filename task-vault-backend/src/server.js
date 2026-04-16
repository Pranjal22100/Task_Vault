require('dotenv').config();
const app = require('./app');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await prisma.$connect();
    console.log('Database connection established successfully');

    app.listen(PORT, () => {
      console.log(`TaskVault server running on port ${PORT} in ${process.env.NODE_ENV} mode`);
      console.log(`API docs available at http://localhost:${PORT}/api/v1/docs`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});
