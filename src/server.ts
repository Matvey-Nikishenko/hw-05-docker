import { createApp } from './app.js';
import { config } from './config.js';

const server = createApp().listen(config.port, config.host, () => {
  console.log(`listening on http://${config.host}:${config.port} (pid ${process.pid}, uid ${process.getuid?.()})`);
});

// Docker шле SIGTERM і чекає 10 с — без обробника процес помирає по SIGKILL
for (const signal of ['SIGTERM', 'SIGINT'] as const) {
  process.on(signal, () => {
    console.log(`${signal} received, shutting down`);
    server.close(() => process.exit(0));
  });
}
