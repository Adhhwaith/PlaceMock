const { spawn } = require('child_process');
const path = require('path');

console.log('====================================================');
console.log(' 🚀 STARTING SMART PLACEMENT TRAINING & MOCK SYSTEM');
console.log('====================================================');
console.log(' • Backend Server:  http://localhost:5000');
console.log(' • Frontend Client:  http://localhost:5173');
console.log('====================================================\n');

const isWindows = process.platform === 'win32';
const npmCmd = isWindows ? 'npm.cmd' : 'npm';

// 1. Start Backend Server
const serverProcess = spawn(npmCmd, ['run', 'dev'], {
  cwd: path.join(__dirname, 'server'),
  stdio: 'inherit',
  shell: true,
});

serverProcess.on('error', (err) => {
  console.error('[Server Error]:', err.message);
});

// 2. Start Frontend Client
const clientProcess = spawn(npmCmd, ['run', 'dev'], {
  cwd: path.join(__dirname, 'client'),
  stdio: 'inherit',
  shell: true,
});

clientProcess.on('error', (err) => {
  console.error('[Client Error]:', err.message);
});

function cleanup() {
  console.log('\nStopping servers...');
  try {
    serverProcess.kill();
    clientProcess.kill();
  } catch (e) {}
  process.exit(0);
}

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);
