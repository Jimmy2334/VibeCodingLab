// ====== SORTING ALGORITHMS ======

// Global stats tracker
let comparisons = 0;

// Iterative QuickSort
function quickSort(arr) {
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
    comparisons++;
    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }

  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}

// MergeSort
function mergeSort(arr) {
  if (arr.length <= 1) return arr;

  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));

  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let i = 0,
    j = 0;

  while (i < left.length && j < right.length) {
    comparisons++;
    if (left[i] <= right[j]) {
      result.push(left[i++]);
    } else {
      result.push(right[j++]);
    }
  }

  return result.concat(left.slice(i)).concat(right.slice(j));
}

// HeapSort
function heapSort(arr) {
  const n = arr.length;

  // Build max heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(arr, n, i);
  }

  // Extract elements from heap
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
    comparisons++;
    if (arr[left] > arr[largest]) largest = left;
  }

  if (right < n) {
    comparisons++;
    if (arr[right] > arr[largest]) largest = right;
  }

  if (largest !== i) {
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    heapify(arr, n, largest);
  }
}

// BubbleSort
function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      comparisons++;
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}

// InsertionSort
function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;

    while (j >= 0) {
      comparisons++;
      if (arr[j] > key) {
        arr[j + 1] = arr[j];
        j--;
      } else {
        break;
      }
    }

    arr[j + 1] = key;
  }
  return arr;
}

// Parallel QuickSort (simulated - uses setTimeout to yield)
function quickSortParallel(arr) {
  return new Promise((resolve) => {
    function quickSortAsync(arr) {
      if (arr.length <= 1) return arr;

      const stack = [];
      stack.push([0, arr.length - 1]);
      let iterations = 0;

      const processStack = () => {
        if (stack.length === 0) {
          resolve(arr);
          return;
        }

        for (let i = 0; i < 100 && stack.length > 0; i++) {
          const [low, high] = stack.pop();

          if (low < high) {
            const pivotIndex = partition(arr, low, high);
            stack.push([low, pivotIndex - 1]);
            stack.push([pivotIndex + 1, high]);
          }
        }

        setTimeout(processStack, 0);
      };

      processStack();
    }

    quickSortAsync([...arr]);
  });
}

// ====== VISUALIZATION ======

class SortingVisualizer {
  constructor(canvasId, arr) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext("2d");
    this.arr = arr;
    this.maxValue = Math.max(...arr);
    this.width = this.canvas.offsetWidth || 500;
    this.height = 300;
    this.canvas.width = this.width;
    this.canvas.height = this.height;
  }

  draw(highlighted = []) {
    this.ctx.fillStyle = "#f0f7ff";
    this.ctx.fillRect(0, 0, this.width, this.height);

    const barWidth = this.width / this.arr.length;

    this.arr.forEach((value, idx) => {
      const barHeight = (value / this.maxValue) * (this.height - 20);
      const x = idx * barWidth;
      const y = this.height - barHeight;

      if (highlighted.includes(idx)) {
        this.ctx.fillStyle = "#ff6b6b";
      } else {
        this.ctx.fillStyle = "#007bff";
      }

      this.ctx.fillRect(x, y, barWidth - 2, barHeight);
    });
  }
}

// ====== DOM INTERACTION ======

document.addEventListener("DOMContentLoaded", function () {
  const inputField = document.getElementById("numberInput");
  const algorithmSelect = document.getElementById("algorithmSelect");
  const visualizationToggle = document.getElementById("visualizationToggle");
  const sortBtn = document.getElementById("sortBtn");
  const resultArea = document.getElementById("resultArea");
  const sortedOutput = document.getElementById("sortedOutput");
  const errorArea = document.getElementById("errorArea");
  const errorMessage = document.getElementById("errorMessage");
  const statsArea = document.getElementById("statsArea");
  const algorithmName = document.getElementById("algorithmName");
  const timeTaken = document.getElementById("timeTaken");
  const comparisonsDisplay = document.getElementById("comparisons");
  const sortingCanvas = document.getElementById("sortingCanvas");

  const algorithms = {
    quickSort: { name: "QuickSort (Iterative)", fn: quickSort },
    quickSortParallel: { name: "QuickSort (Parallel)", fn: quickSortParallel },
    mergeSort: { name: "MergeSort", fn: mergeSort },
    heapSort: { name: "HeapSort", fn: heapSort },
    bubbleSort: { name: "BubbleSort", fn: bubbleSort },
    insertionSort: { name: "InsertionSort", fn: insertionSort },
  };

  function showError(message) {
    errorMessage.textContent = "❌ " + message;
    errorArea.classList.remove("hidden");
    resultArea.classList.add("hidden");
    statsArea.classList.add("hidden");
  }

  function clearError() {
    errorArea.classList.add("hidden");
    errorMessage.textContent = "";
  }

  sortBtn.addEventListener("click", async function () {
    const inputValue = inputField.value.trim();

    if (!inputValue) {
      showError("Please enter numbers separated by commas");
      return;
    }

    const numberArray = inputValue
      .split(",")
      .map((num) => {
        const parsed = parseFloat(num.trim());
        return isNaN(parsed) ? null : parsed;
      })
      .filter((num) => num !== null);

    if (numberArray.length === 0) {
      showError(
        "Invalid input! Please enter valid numbers (letters are not allowed)",
      );
      return;
    }

    clearError();

    if (visualizationToggle.checked) {
      sortingCanvas.style.display = "block";
      const visualizer = new SortingVisualizer("sortingCanvas", numberArray);
      visualizer.draw();
    } else {
      sortingCanvas.style.display = "none";
    }

    const selectedAlgorithm = algorithmSelect.value;
    const algorithm = algorithms[selectedAlgorithm];

    comparisons = 0;

    const startTime = performance.now();
    let sorted;

    if (selectedAlgorithm === "quickSortParallel") {
      sorted = await algorithm.fn([...numberArray]);
    } else {
      sorted = algorithm.fn([...numberArray]);
    }

    const endTime = performance.now();

    sortedOutput.textContent = sorted.join(", ");
    algorithmName.textContent = algorithm.name;
    timeTaken.textContent = (endTime - startTime).toFixed(3);
    comparisonsDisplay.textContent = comparisons;

    resultArea.classList.remove("hidden");
    statsArea.classList.remove("hidden");
  });

  visualizationToggle.addEventListener("change", function () {
    if (!this.checked) {
      sortingCanvas.style.display = "none";
    }
  });

  inputField.addEventListener("input", clearError);
  inputField.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      sortBtn.click();
    }
  });
});

// Export for Jest
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    quickSort,
    partition,
    mergeSort,
    heapSort,
    bubbleSort,
    insertionSort,
  };
}

// Input: `[3, 1, 4, 1, 5, 9]`

// ```
// 1. Pivot = 9, left=[3,1,4,1,5], right=[]
//    ├─ Sort left=[3,1,4,1,5], Pivot=5, left=[3,1,4,1], right=[]
//    │  ├─ Sort left=[3,1,4,1], Pivot=1, left=[], right=[3,4,1]
//    │  └─ Continue recursively...
//    └─ Combine results: [1,1,3,4,5,9]
// ```

// ######################## quickSort ########################

// function quickSort(arr) {
//   if (arr.length <= 1) return arr;

//   let pivot = arr[arr.length - 1]; // Choosing the last element as pivot
//   let left = [];
//   let right = [];

//   for (let i = 0; i < arr.length - 1; i++) {
//     if (arr[i] < pivot) left.push(arr[i]);
//     else right.push(arr[i]);
//   }

//   return [...quickSort(left), pivot, ...quickSort(right)];
// }

// ######################## Explanation ########################

// # QuickSort Algorithm Explanation

// This is a **recursive implementation of QuickSort**, one of the most efficient sorting algorithms. Here's how it works:

// ## Key Components

// **1. Base Case (Lines 2-3)**
// ```javascript
// if (arr.length <= 1) {
//   return arr;
// }
// ```
// - Stops recursion when array has 0 or 1 element (already sorted)

// **2. Pivot Selection (Line 4)**
// ```javascript
// const pivot = arr[arr.length - 1];
// ```
// - Chooses the last element as the pivot point for partitioning

// **3. Partition Phase (Lines 5-13)**
// - Creates two empty arrays: `left` and `right`
// - Iterates through all elements except the pivot
// - Elements **smaller than pivot** → go to `left` array
// - Elements **greater/equal to pivot** → go to `right` array

// **4. Recursive Sorting & Combine (Line 14)**
// ```javascript
// return [...quickSort(left), pivot, ...quickSort(right)];
// ```
// - Recursively sorts the `left` and `right` subarrays
// - Uses spread operator (`...`) to concatenate: `sorted_left + pivot + sorted_right`
// - Results in a fully sorted array

// ## Step-by-Step Example

// Input: `[3, 1, 4, 1, 5, 9]`

// ```
// 1. Pivot = 9, left=[3,1,4,1,5], right=[]
//    ├─ Sort left=[3,1,4,1,5], Pivot=5, left=[3,1,4,1], right=[]
//    │  ├─ Sort left=[3,1,4,1], Pivot=1, left=[], right=[3,4,1]
//    │  └─ Continue recursively...
//    └─ Combine results: [1,1,3,4,5,9]
// ```

// ## Time Complexity
// - **Average case**: O(n log n)
// - **Worst case**: O(n²) - when pivot is always smallest/largest
// - **Space**: O(log n) - due to recursion stack

// ######################## Comparison ########################

// # Sorting Algorithms Comparison Table

// | Aspect | QuickSort | MergeSort | HeapSort |
// |--------|-----------|-----------|----------|
// | **Best Case** | O(n log n) | O(n log n) | O(n log n) |
// | **Average Case** | O(n log n) | O(n log n) | O(n log n) |
// | **Worst Case** | O(n²) | O(n log n) | O(n log n) |
// | **Space Complexity** | O(log n) | O(n) | O(1) |
// | **Stable?** | ❌ No | ✅ Yes | ❌ No |
// | **In-Place?** | ✅ Yes (iterative) | ❌ No | ✅ Yes |
// | **Cache Friendly** | ✅ Yes | ⚠️ Medium | ❌ Poor |
// | **Best For** | General purpose, average datasets | When stability matters | When space is critical |

// ## Detailed Analysis

// ### QuickSort
// - **Pivot-based dividing**: Picks a pivot and partitions around it
// - **Worst case**: O(n²) when pivot is always smallest/largest (bad data or unlucky)
// - **Advantage**: Fast average performance, in-place (iterative version)
// - **Disadvantage**: Unstable sort, O(n²) worst case

// ### MergeSort
// - **Divide-and-conquer**: Recursively splits array in half
// - **Guaranteed**: Always O(n log n), even worst case
// - **Advantage**: Predictable performance, stable sort
// - **Disadvantage**: Requires O(n) extra space, poor cache locality

// ### HeapSort
// - **Heap-based**: Builds max heap and repeatedly extracts max
// - **Guaranteed**: Always O(n log n)
// - **Advantage**: O(1) space, no worst case surprise
// - **Disadvantage**: Slowest in practice due to poor cache behavior, unstable

// ## When to Use Each

// | Scenario | Best Choice | Why |
// |----------|-------------|-----|
// | General purpose sorting | QuickSort | Fast average case |
// | Need guaranteed performance | MergeSort | No worst-case surprises |
// | Memory severely limited | HeapSort | Constant space |
// | Need stable sort | MergeSort | Preserves equal element order |
// | Large dataset, good hardware | QuickSort | Cache friendly |
// | Real-time systems | MergeSort | Predictable O(n log n) |
