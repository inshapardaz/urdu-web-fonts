const { spawnSync } = require('child_process');

const args = process.argv.slice(2);
const portIndex = args.indexOf('--port');
const port = portIndex !== -1 ? args[portIndex + 1] : '4600';

const result = spawnSync(
  'npx',
  ['serve', 'src', '-l', port, '--cors'],
  { stdio: 'inherit', shell: true }
);

process.exit(result.status ?? 1);
