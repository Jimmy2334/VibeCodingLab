# 🚀 QuickSort Lab v2.0 - Quick Start Guide

## ⚡ 5-Minute Setup

### Step 1: Open Web Interface

```
Open: d:\JAN\ITI\21 - Vibe Coding\VibeCodingLab\index.html
```

### Step 2: Test Web UI

1. **Select Algorithm:** "QuickSort (Iterative)"
2. **Enter Numbers:** `9, 5, 2, 7, 1, 8`
3. **Click:** "Sort My Numbers!"
4. **Result:** `1, 2, 5, 7, 8, 9`

✅ **Web UI is working!**

---

## 📊 Try All 6 Algorithms

Test each algorithm with: `50, 23, 64, 12, 89, 35, 7`

### 1. QuickSort (Iterative)

- ✅ Fast, no recursion
- ✅ Average O(n log n)

### 2. QuickSort (Parallel)

- ✅ Non-blocking UI
- ✅ Async processing

### 3. MergeSort

- ✅ Always O(n log n)
- ✅ Stable sort

### 4. HeapSort

- ✅ In-place sorting
- ✅ Guaranteed O(n log n)

### 5. BubbleSort

- ⚠️ Very slow on large arrays
- 📚 Educational only

### 6. InsertionSort

- ✅ Great for small arrays
- 📚 Good to understand

---

## 🎨 Enable Visualization

1. **Check:** "Show Sorting Visualization"
2. **Select:** Any algorithm
3. **Enter:** `30, 15, 45, 10, 50`
4. **Click:** "Sort My Numbers!"
5. **Watch:** Blue bars rearrange, red bars show comparisons

---

## 🚀 Start REST API Server

### Terminal 1: Start Server

```bash
cd "d:\JAN\ITI\21 - Vibe Coding\VibeCodingLab"
npm install express cors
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

### Terminal 2: Test API

**Check Health:**

```bash
curl http://localhost:3000/api/health
```

**Sort Array:**

```bash
curl -X POST http://localhost:3000/api/sort ^
  -H "Content-Type: application/json" ^
  -d "{\"array\":[3,5,2,6,1],\"algorithm\":\"quicksort\"}"
```

**Benchmark:**

```bash
curl -X POST http://localhost:3000/api/benchmark ^
  -H "Content-Type: application/json" ^
  -d "{\"size\":1000}"
```

---

## 📈 Compare Algorithm Performance

### Using Web UI

1. Enter same numbers for each algorithm
2. Compare "Time Taken" and "Comparisons"
3. Notice differences for large arrays

### Using API Benchmark

```bash
# Test with 10,000 elements
curl -X POST http://localhost:3000/api/benchmark ^
  -H "Content-Type: application/json" ^
  -d "{\"size\":10000}"
```

**Results Show:**

- QuickSort: Fastest average
- MergeSort: Always O(n log n)
- HeapSort: Guaranteed performance

---

## 🎯 Common Tasks

### Task 1: Sort from JavaScript Code

```javascript
// Import algorithms
const { quickSort, mergeSort, heapSort } = require("./script.js");

// Sort using different algorithms
const arr = [5, 2, 8, 1, 9];
const result1 = quickSort([...arr]); // [1, 2, 5, 8, 9]
const result2 = mergeSort([...arr]); // [1, 2, 5, 8, 9]
const result3 = heapSort([...arr]); // [1, 2, 5, 8, 9]
```

### Task 2: Sort from Python

```python
import requests

data = {
    'array': [64, 34, 25, 12, 22],
    'algorithm': 'quicksort'
}

response = requests.post('http://localhost:3000/api/sort', json=data)
print(response.json()['sorted'])  # [12, 22, 25, 34, 64]
```

### Task 3: Run Tests

```bash
npm test
```

**Output:**

```
PASS script.test.js
  ✓ should return empty array
  ✓ should sort unsorted array
  ✓ should handle arrays with duplicates
  ... (14+ tests pass)

Tests:    14 passed, 14 total
```

---

## 📚 Documentation Files

| File                                         | Purpose                 |
| -------------------------------------------- | ----------------------- |
| [API_DOCUMENTATION.md](API_DOCUMENTATION.md) | Complete API reference  |
| [FEATURES_GUIDE.md](FEATURES_GUIDE.md)       | Advanced features guide |
| [README.md](README.md)                       | Project overview        |
| [index.html](index.html)                     | Web interface           |
| [server.js](server.js)                       | REST API server         |

---

## 🎓 Learning Path

### Beginner

1. ✅ Sort numbers using web UI
2. ✅ Try BubbleSort to understand basics
3. ✅ Read README.md

### Intermediate

1. ✅ Compare all 6 algorithms
2. ✅ Enable visualization
3. ✅ Read FEATURES_GUIDE.md

### Advanced

1. ✅ Run API server
2. ✅ Use benchmark endpoint
3. ✅ Analyze performance metrics
4. ✅ Modify algorithms and test

### Expert

1. ✅ Implement new sorting algorithm
2. ✅ Add Web Workers for true parallelization
3. ✅ Extend API with more features

---

## 🐛 Troubleshooting

### Issue: "Cannot GET /api/health"

**Solution:** Start server first

```bash
npm run server
```

### Issue: "Algorithm not found"

**Solution:** Use lowercase algorithm names

```bash
# Correct
{"algorithm": "quicksort"}

# Incorrect
{"algorithm": "QuickSort"}
```

### Issue: Visualization not showing

**Solution:** Check the checkbox

```
[ ] Show Sorting Visualization  ← Check this
```

### Issue: Large array takes too long

**Solution:** Use QuickSort (Parallel)

```
Select: "QuickSort (Parallel - Web Worker)"
```

---

## 💡 Pro Tips

### Tip 1: Compare Two Algorithms

1. Sort with Algorithm A, note time
2. Sort with Algorithm B, note time
3. Compare metrics

### Tip 2: Find Breaking Point

- QuickSort beats others on random data
- MergeSort more consistent
- BubbleSort becomes unusable at 1000+ elements

### Tip 3: Benchmark Different Sizes

```
100 elements   → All fast
1,000 elements → Differences visible
10,000 elements → Major differences
100,000 elements → BubbleSort fails
```

### Tip 4: API Integration

Use REST API to integrate sorting into other projects:

```javascript
fetch("http://localhost:3000/api/sort", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    array: yourArray,
    algorithm: "quicksort",
  }),
})
  .then((res) => res.json())
  .then((data) => console.log(data.sorted));
```

---

## 🎉 You're Ready!

You now have:

- ✅ 6 sorting algorithms
- ✅ Beautiful web interface
- ✅ Real-time visualization
- ✅ REST API for integration
- ✅ Performance metrics
- ✅ Comprehensive testing

**Next Steps:**

1. Explore each algorithm
2. Experiment with visualization
3. Test the API endpoints
4. Run the test suite
5. Benchmark different sizes

**Happy Sorting! 🚀**
