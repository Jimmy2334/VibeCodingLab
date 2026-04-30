# QuickSort Lab - REST API Documentation

## Overview

The QuickSort Lab REST API provides endpoints to sort arrays using various algorithms and benchmark their performance.

**Base URL:** `http://localhost:3000`

---

## Endpoints

### 1. Sort an Array

**POST** `/api/sort`

Sorts an array using the specified algorithm.

#### Request Body

```json
{
  "array": [3, 5, 2, 6, 1, 9],
  "algorithm": "quicksort"
}
```

**Parameters:**

- `array` (required): Array of numbers to sort
- `algorithm` (required): One of `quicksort`, `mergesort`, `heapsort`

#### Response (Success - 200)

```json
{
  "success": true,
  "original": [3, 5, 2, 6, 1, 9],
  "sorted": [1, 2, 3, 5, 6, 9],
  "algorithm": "quicksort",
  "timeTaken": 0.123,
  "comparisons": 12,
  "arraySize": 6
}
```

#### Error Responses

- **400**: Invalid array or missing algorithm
- **500**: Server error

#### Examples

**Using cURL:**

```bash
curl -X POST http://localhost:3000/api/sort \
  -H "Content-Type: application/json" \
  -d '{"array":[3,5,2,6,1],"algorithm":"quicksort"}'
```

**Using JavaScript/Fetch:**

```javascript
fetch("http://localhost:3000/api/sort", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    array: [3, 5, 2, 6, 1],
    algorithm: "quicksort",
  }),
})
  .then((res) => res.json())
  .then((data) => console.log(data));
```

**Using Python/Requests:**

```python
import requests

response = requests.post('http://localhost:3000/api/sort', json={
    'array': [3, 5, 2, 6, 1],
    'algorithm': 'quicksort'
})
print(response.json())
```

---

### 2. List Available Algorithms

**GET** `/api/algorithms`

Returns a list of all available sorting algorithms.

#### Response (200)

```json
{
  "algorithms": [
    {
      "name": "quicksort",
      "description": "O(n log n) average, iterative implementation"
    },
    {
      "name": "mergesort",
      "description": "O(n log n) guaranteed, stable sort"
    },
    {
      "name": "heapsort",
      "description": "O(n log n) guaranteed, in-place sort"
    }
  ]
}
```

#### Example

```bash
curl http://localhost:3000/api/algorithms
```

---

### 3. Benchmark Algorithms

**POST** `/api/benchmark`

Benchmarks all algorithms on a randomly generated array of specified size.

#### Request Body

```json
{
  "size": 1000,
  "algorithm": "quicksort"
}
```

**Parameters:**

- `size` (optional): Array size (1-100000, default: 100)
- `algorithm` (optional): Specific algorithm to benchmark

#### Response (200)

```json
{
  "arraySize": 1000,
  "results": {
    "quickSort": {
      "time": "0.542",
      "comparisons": 8234
    },
    "mergeSort": {
      "time": "0.623",
      "comparisons": 9127
    },
    "heapSort": {
      "time": "0.789",
      "comparisons": 10456
    }
  },
  "fastest": "quickSort"
}
```

#### Examples

**Benchmark with 10,000 elements:**

```bash
curl -X POST http://localhost:3000/api/benchmark \
  -H "Content-Type: application/json" \
  -d '{"size":10000}'
```

**Using JavaScript:**

```javascript
fetch("http://localhost:3000/api/benchmark", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ size: 5000 }),
})
  .then((res) => res.json())
  .then((data) => console.log("Fastest:", data.fastest));
```

---

### 4. Health Check

**GET** `/api/health`

Checks if the API server is running and responsive.

#### Response (200)

```json
{
  "status": "OK",
  "service": "QuickSort Lab API",
  "timestamp": "2026-04-30T12:34:56.789Z"
}
```

#### Example

```bash
curl http://localhost:3000/api/health
```

---

## Setup & Installation

### Prerequisites

- Node.js v14+ installed
- npm package manager

### Installation Steps

1. **Install dependencies:**

```bash
npm install express cors
```

2. **Update package.json** (add to scripts section):

```json
{
  "scripts": {
    "server": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

3. **Run the server:**

```bash
npm run server
```

**Output:**

```
✅ QuickSort Lab API running on http://localhost:3000
📚 API Documentation:
   POST /api/sort - Sort an array
   GET  /api/algorithms - List available algorithms
   POST /api/benchmark - Benchmark algorithms
   GET  /api/health - Health check
```

---

## Algorithm Performance Comparison

| Algorithm | Best Case  | Average Case | Worst Case | Space    |
| --------- | ---------- | ------------ | ---------- | -------- |
| QuickSort | O(n log n) | O(n log n)   | O(n²)      | O(log n) |
| MergeSort | O(n log n) | O(n log n)   | O(n log n) | O(n)     |
| HeapSort  | O(n log n) | O(n log n)   | O(n log n) | O(1)     |

---

## Error Handling

### Common Errors

**400 - Invalid Array:**

```json
{
  "error": "Invalid array provided"
}
```

**400 - Unknown Algorithm:**

```json
{
  "error": "Unknown algorithm: bubblesort"
}
```

**400 - Empty Array:**

```json
{
  "error": "Array cannot be empty"
}
```

**404 - Endpoint Not Found:**

```json
{
  "error": "Endpoint not found"
}
```

**500 - Server Error:**

```json
{
  "error": "Internal server error"
}
```

---

## Testing with Postman

### Create a new request:

1. **POST** `http://localhost:3000/api/sort`
2. Go to **Body** tab → **raw** → **JSON**
3. Paste:

```json
{
  "array": [64, 34, 25, 12, 22, 11, 90],
  "algorithm": "quicksort"
}
```

4. Click **Send**

---

## Rate Limiting & Performance Notes

- **Maximum array size**: 100,000 elements
- **No built-in rate limiting** (add in production)
- **Single-threaded**: Processes one request at a time
- **Memory usage**: Increases with array size

---

## Future Enhancements

- [ ] Add rate limiting
- [ ] Implement WebSocket for real-time sorting visualization
- [ ] Add more algorithms (TimSort, CountingSort, RadixSort)
- [ ] Database for storing sorting history
- [ ] User authentication
- [ ] API key management

---

**Last Updated:** April 30, 2026
