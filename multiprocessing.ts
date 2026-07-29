import cluster from 'node:cluster';
import { availableParallelism } from 'node:os';
import process from 'node:process';

// Get total number of CPU cores available
const numCPUs = availableParallelism();

if (cluster.isPrimary) {
  console.log(`Primary process ${process.pid} is running.`);
  console.log(`Forking ${numCPUs} worker processes...\n`);

  // Fork a process for each CPU core
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }

  // Handle worker exit events
  cluster.on('exit', (worker, code, signal) => {
    console.log(`Worker process ${worker.process.pid} died. Signal: ${signal}`);
  });

} else {
  // WORKER PROCESS: This block runs independently in each child process
  const workerId = process.pid;
  console.log(`Worker process ${workerId} started.`);

  // Simulate a heavy CPU-bound computation task
  let sum = 0;
  for (let i = 0; i < 1e8; i++) {
    sum += Math.sqrt(i);
  }

  console.log(`Worker ${workerId} finished task. Result snippet: ${sum.toFixed(2)}`);
  
  // Exit cleanly when finished
  process.exit(0);
}
