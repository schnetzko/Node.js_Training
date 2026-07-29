import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';

// 1. WORKER THREAD LOGIC
if (!isMainThread) {
  // Simulate heavy computation
  const targetNumber = workerData as number;
  let sum = 0;
  for (let i = 0; i <= targetNumber; i++) sum += i;
  parentPort?.postMessage(sum); // Return data
  process.exit(0);
}

// 2. MAIN THREAD LOGIC
else {
  const runHeavyTask = (num: number): Promise<number> => {
    return new Promise((resolve, reject) => {
      // Pointing to __filename allows the current file to run in the worker
      const worker = new Worker(__filename, { workerData: num });
      worker.on('message', resolve);
      worker.on('error', reject);
    });
  };

  (async () => {
    console.log('Main thread: starting work...');
    const result = await runHeavyTask(1_000_000_000);
    console.log(`Result: ${result}`);
  })();
}
