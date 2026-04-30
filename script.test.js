// Jest unit tests for QuickSort function
const { quickSort, partition } = require("./script.js");

describe("QuickSort", () => {
  // Test 1: Empty array
  test("should return empty array when input is empty", () => {
    const arr = [];
    const result = quickSort([...arr]);
    expect(result).toEqual([]);
  });

  // Test 2: Single element
  test("should return single element array unchanged", () => {
    const arr = [5];
    const result = quickSort([...arr]);
    expect(result).toEqual([5]);
  });

  // Test 3: Sorted array (already sorted)
  test("should handle already sorted array", () => {
    const arr = [1, 2, 3, 4, 5];
    const result = quickSort([...arr]);
    expect(result).toEqual([1, 2, 3, 4, 5]);
  });

  // Test 4: Reverse sorted array
  test("should handle reverse sorted array", () => {
    const arr = [5, 4, 3, 2, 1];
    const result = quickSort([...arr]);
    expect(result).toEqual([1, 2, 3, 4, 5]);
  });

  // Test 5: Unsorted array
  test("should correctly sort unsorted array", () => {
    const arr = [3, 1, 4, 1, 5, 9, 2, 6];
    const result = quickSort([...arr]);
    expect(result).toEqual([1, 1, 2, 3, 4, 5, 6, 9]);
  });

  // Test 6: Array with duplicates
  test("should handle array with many duplicates", () => {
    const arr = [5, 2, 5, 2, 1, 2, 5, 1];
    const result = quickSort([...arr]);
    expect(result).toEqual([1, 1, 2, 2, 2, 5, 5, 5]);
  });

  // Test 7: All same elements
  test("should handle array with all identical elements", () => {
    const arr = [7, 7, 7, 7, 7];
    const result = quickSort([...arr]);
    expect(result).toEqual([7, 7, 7, 7, 7]);
  });

  // Test 8: Negative numbers
  test("should handle array with negative numbers", () => {
    const arr = [3, -1, 4, -5, 0, 2];
    const result = quickSort([...arr]);
    expect(result).toEqual([-5, -1, 0, 2, 3, 4]);
  });

  // Test 9: Mixed positive and negative
  test("should handle mixed positive and negative numbers", () => {
    const arr = [-10, 5, -3, 8, 0, -1, 3];
    const result = quickSort([...arr]);
    expect(result).toEqual([-10, -3, -1, 0, 3, 5, 8]);
  });

  // Test 10: Floating point numbers
  test("should handle floating point numbers", () => {
    const arr = [3.5, 1.2, 4.1, 2.7, 1.1];
    const result = quickSort([...arr]);
    expect(result).toEqual([1.1, 1.2, 2.7, 3.5, 4.1]);
  });

  // Test 11: Large array of random numbers
  test("should correctly sort large array of random numbers", () => {
    const arr = Array.from({ length: 1000 }, () =>
      Math.floor(Math.random() * 10000),
    );
    const result = quickSort([...arr]);

    // Verify it's sorted
    for (let i = 0; i < result.length - 1; i++) {
      expect(result[i]).toBeLessThanOrEqual(result[i + 1]);
    }
  });

  // Test 12: Very large array
  test("should handle very large array (10000 elements)", () => {
    const arr = Array.from({ length: 10000 }, () =>
      Math.floor(Math.random() * 100000),
    );
    const result = quickSort([...arr]);

    // Verify sorted and length preserved
    expect(result.length).toBe(10000);
    for (let i = 0; i < result.length - 1; i++) {
      expect(result[i]).toBeLessThanOrEqual(result[i + 1]);
    }
  });

  // Test 13: Two elements
  test("should sort array with two elements", () => {
    expect(quickSort([2, 1])).toEqual([1, 2]);
    expect(quickSort([1, 2])).toEqual([1, 2]);
    expect(quickSort([5, 5])).toEqual([5, 5]);
  });

  // Test 14: Verify original array is modified (in-place)
  test("should modify array in-place", () => {
    const arr = [3, 1, 4];
    quickSort(arr);
    expect(arr).toEqual([1, 3, 4]);
  });
});

describe("Partition Helper Function", () => {
  test("should partition array correctly", () => {
    const arr = [3, 1, 4, 2, 5];
    const pivotIndex = partition(arr, 0, arr.length - 1);

    // All elements before pivot should be smaller
    for (let i = 0; i < pivotIndex; i++) {
      expect(arr[i]).toBeLessThan(arr[pivotIndex]);
    }

    // All elements after pivot should be larger or equal
    for (let i = pivotIndex + 1; i < arr.length; i++) {
      expect(arr[i]).toBeGreaterThanOrEqual(arr[pivotIndex]);
    }
  });
});
