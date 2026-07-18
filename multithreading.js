const { Worker, isMainThread, parentPort, workerData } = require('node:worker_threads');

if (isMainThread) {
  // --- MAIN THREAD ---
  console.log('Main thread: Starting a background worker...');

  // Spawn a new worker thread executing this same file
  const worker = new Worker(__filename, {
    workerData: { num: 40 }
  });

  // Listen for messages back from the worker thread
  worker.on('message', (result) => {
    console.log(`Main thread: Received final result from worker -> ${result}`);
  });

  // Listen for potential errors inside the worker thread
  worker.on('error', (err) => {
    console.error('Main thread: Worker encountered an error:', err);
  });

  // Listen for when the worker thread finishes executing completely
  worker.on('exit', (code) => {
    console.log(`Main thread: Worker stopped executing with exit code ${code}`);
  });

  console.log('Main thread: I am free to execute other code while the worker runs!');

} else {
  // --- WORKER THREAD ---
  console.log(`Worker thread: Received data: ${workerData.num}. Starting heavy calculation...`);

  // Simulate a CPU-heavy task (Fibonacci calculation)
  function fibonacci(n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
  }

  const result = fibonacci(workerData.num);

  // Send the computed result back to the main thread
  parentPort.postMessage(result);
}
