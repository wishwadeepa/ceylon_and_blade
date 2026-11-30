import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import net from 'node:net';
import path from 'node:path';

const require = createRequire(import.meta.url);

const rawArgs = process.argv.slice(2);
let port = '3000';
let hostname = '0.0.0.0';
const passthroughArgs = [];

for (let i = 0; i < rawArgs.length; i += 1) {
  const arg = rawArgs[i];
  if (arg === '--port' || arg === '-p') {
    if (rawArgs[i + 1]) {
      port = rawArgs[i + 1];
      i += 1;
    }
  } else if (arg.startsWith('--port=')) {
    port = arg.slice('--port='.length);
  } else if (arg === '--host' || arg === '-H') {
    if (rawArgs[i + 1]) {
      hostname = rawArgs[i + 1];
      i += 1;
    }
  } else if (arg.startsWith('--host=')) {
    hostname = arg.slice('--host='.length);
  } else {
    passthroughArgs.push(arg);
  }
}

function isPortListening(portNum) {
  return new Promise((resolve) => {
    const socket = net.createConnection({ port: Number(portNum), host: '127.0.0.1' });
    socket.once('connect', () => {
      socket.destroy();
      resolve(true);
    });
    socket.once('error', () => {
      socket.destroy();
      resolve(false);
    });
    socket.setTimeout(300, () => {
      socket.destroy();
      resolve(false);
    });
  });
}

const nextBinFallback = path.resolve(process.cwd(), 'node_modules', 'next', 'dist', 'bin', 'next');
if (!fs.existsSync(nextBinFallback)) {
  const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm';
  execFileSync(npmCmd, ['install', '--prefer-offline', '--no-audit', '--no-fund'], {
    stdio: 'inherit',
  });
}

const portInUse = await isPortListening(port);
if (!portInUse) {
  const lockPath = path.resolve(process.cwd(), '.next', 'dev', 'lock');
  if (fs.existsSync(lockPath)) {
    fs.rmSync(lockPath, { force: true });
  }
}

const nextEntry = require.resolve('next/dist/bin/next');
const child = spawn(
  process.execPath,
  [nextEntry, 'dev', '-p', port, '-H', hostname, ...passthroughArgs],
  { stdio: 'inherit' }
);

const forwardSignal = (signal) => {
  if (!child.killed) {
    child.kill(signal);
  }
};

process.on('SIGINT', () => forwardSignal('SIGINT'));
process.on('SIGTERM', () => forwardSignal('SIGTERM'));

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 0);
});
