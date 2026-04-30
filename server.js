/**
 * QuickSort Lab - REST API Server
 * Provides sorting algorithm endpoints
 * Run: node server.js
 * Server runs on http://localhost:3000
 */

const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// ====== SORTING ALGORITHMS ======

let globalComparisons = 0;

function quickSort(arr) {
  globalComparisons = 0;
  if (arr.length <= 1) return arr;
  
  const stack = [];
  stack.push([0, arr.length - 1]);
  
  while (stack.length > 0) {
    const [low, high] = stack.pop();
    
    if (low < high) {
      const pivotIndex = partition(arr, low, high);
      stack.push([low, pivotIndex - 1]);
      stack.push([pivotIndex + 1, high]);
    }
  }
  
  return arr;
}

function partition(arr, low, high) {
  const pivot = arr[high];
  let i = low - 1;
  
  for (let j = low; j < high; j++) {
    globalComparisons++;
    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}

function mergeSort(arr) {
  globalComparisons = 0;
  if (arr.length <= 1) return arr;
  
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  
  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let i = 0, j = 0;
  
  while (i < left.length && j < right.length) {
    globalComparisons++;
    if (left[i] <= right[j]) {
      result.push(left[i++]);
    } else {
      result.push(right[j++]);
    }
  }
  
  return result.concat(left.slice(i)).concat(right.slice(j));
}

function heapSort(arr) {
  globalComparisons = 0;
  const n = arr.length;
  
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(arr, n, i);
  }
  
  for (let i = n - 1; i > 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];
    heapify(arr, i, 0);
  }
  
  return arr;
}

function heapify(arr, n, i) {
  let largest = i;
  const left = 2 * i + 1;
  const right = 2 * i + 2;
  
  if (left < n) {
    globalComparisons++;
    if (arr[left] > arr[largest]) largest = left;
  }
  
  if (right < n) {
    globalComparisons++;
    if (arr[right] > arr[largest]) largest = right;
  }
  
  if (largest !== i) {
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    heapify(arr, n, largest);
  }
}

// ====== API ROUTES ======

/**
 * POST /api/sort
 * Sorts an array using specified algorithm
 */
app.post('/api/sort', (req, res) => {
  try {
    const { array, algorithm } = req.body;
    
    if (!array || !Array.isArray(array)) {
      return res.status(400).json({ error: 'Invalid array provided' });
    }
    
    if (array.length === 0) {
      return res.status(400).json({ error: 'Array cannot be empty' });
    }
    
    if (!algorithm || typeof algorithm !== 'string') {
      return res.status(400).json({ error: 'Algorithm not specified' });
    }
    
    const startTime = performance.now();
    let sorted;
    
    switch (algorithm.toLowerCase()) {
      case 'quicksort':
        sorted = quickSort([...array]);
        break;
      case 'mergesort':
        sorted = mergeSort([...array]);
        break;
      case 'heapsort':
        sorted = heapSort([...array]);
        break;
      default:
        return res.status(400).json({ error: `Unknown algorithm: ${algorithm}` });
    }
    
    const endTime = performance.now();
    
    res.json({
      success: true,
      original: array,
      sorted: sorted,
      algorithm: algorithm,
      timeTaken: parseFloat((endTime - startTime).toFixed(3)),
      comparisons: globalComparisons,
      arraySize: array.length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/algorithms
 * Returns list of available algorithms
 */
app.get('/api/algorithms', (req, res) => {
  res.json({
    algorithms: [
      { name: 'quicksort', description: 'O(n log n) average, iterative implementation' },
      { name: 'mergesort', description: 'O(n log n) guaranteed, stable sort' },
      { name: 'heapsort', description: 'O(n log n) guaranteed, in-place sort' }
    ]
  });
});

/**
 * POST /api/benchmark
 * Benchmarks algorithm performance
 */
app.post('/api/benchmark', (req, res) => {
  try {
    const { size = 100, algorithm = 'quicksort' } = req.body;
    
    if (size < 1 || size > 100000) {
      return res.status(400).json({ error: 'Size must be between 1 and 100000' });
    }
    
    // Generate random array
    const array = Array.from({ length: size }, () => Math.floor(Math.random() * 10000));
    
    const results = {};
    
    // Benchmark QuickSort
    const startQS = performance.now();
    quickSort([...array]);
    const timeQS = performance.now() - startQS;
    results.quickSort = { time: timeQS.toFixed(3), comparisons: globalComparisons };
    
    // Benchmark MergeSort
    const startMS = performance.now();
    mergeSort([...array]);
    const timeMS = performance.now() - startMS;
    results.mergeSort = { time: timeMS.toFixed(3), comparisons: globalComparisons };
    
    // Benchmark HeapSort
    const startHS = performance.now();
    heapSort([...array]);
    const timeHS = performance.now() - startHS;
    results.heapSort = { time: timeHS.toFixed(3), comparisons: globalComparisons };
    
    res.json({
      arraySize: size,
      results: results,
      fastest: Object.keys(results).reduce((a, b) => 
        parseFloat(results[a].time) < parseFloat(results[b].time) ? a : b
      )
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/health
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', service: 'QuickSort Lab API', timestamp: new Date().toISOString() });
});

// ====== ERROR HANDLING ======

app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

// ====== START SERVER ======

app.listen(PORT, () => {
  console.log(`✅ QuickSort Lab API running on http://localhost:${PORT}`);
  console.log(`📚 API Documentation:`);
  console.log(`   POST /api/sort - Sort an array`);
  console.log(`   GET  /api/algorithms - List available algorithms`);
  console.log(`   POST /api/benchmark - Benchmark algorithms`);
  console.log(`   GET  /api/health - Health check`);
});

module.exports = app;
