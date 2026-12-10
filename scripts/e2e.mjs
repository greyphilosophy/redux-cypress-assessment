import cypress from 'cypress';
import { preview } from 'vite';

const server = await preview({
  preview: {
    host: '127.0.0.1',
    port: 3000,
    strictPort: true,
    open: false,
  },
});

try {
  const result = await cypress.run({
    browser: 'electron',
    config: { baseUrl: 'http://127.0.0.1:3000' },
  });

  if (result.failures) {
    console.error(result.message);
    process.exitCode = 1;
  } else {
    const passed = result.totalFailed === 0 &&
      result.totalPassed > 0 &&
      result.runs.every((run) => !run.error);
    process.exitCode = passed ? 0 : 1;
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await new Promise((resolve, reject) => {
    server.httpServer.close((error) => (error ? reject(error) : resolve()));
  });
}
