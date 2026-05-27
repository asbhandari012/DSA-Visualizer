import type { SortStep, AlgorithmInfo, SortAlgorithm } from "../types";

function step(
  type: SortStep["type"],
  array: number[],
  sortedIndices: number[],
  comparisons: number,
  swaps: number,
  indices?: number[],
  message?: string
): SortStep {
  return { type, array: [...array], sortedIndices: [...sortedIndices], comparisons, swaps, indices, message };
}

export function generateBubbleSteps(arr: number[]): SortStep[] {
  const a = [...arr];
  const steps: SortStep[] = [];
  const sorted: number[] = [];
  let comps = 0, swps = 0;
  const n = a.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      comps++;
      steps.push(step("compare", a, sorted, comps, swps, [j, j + 1], `Comparing ${a[j]} and ${a[j + 1]}`));
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        swps++;
        steps.push(step("swap", a, sorted, comps, swps, [j, j + 1], `Swapped ${a[j + 1]} and ${a[j]}`));
      }
    }
    sorted.push(n - 1 - i);
  }
  sorted.push(0);
  steps.push(step("done", a, Array.from({ length: n }, (_, k) => k), comps, swps, [], "Sorted!"));
  return steps;
}

export function generateSelectionSteps(arr: number[]): SortStep[] {
  const a = [...arr];
  const steps: SortStep[] = [];
  const sorted: number[] = [];
  let comps = 0, swps = 0;
  const n = a.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      comps++;
      steps.push(step("compare", a, sorted, comps, swps, [minIdx, j], `Comparing ${a[minIdx]} and ${a[j]}`));
      if (a[j] < a[minIdx]) minIdx = j;
    }
    if (minIdx !== i) {
      [a[i], a[minIdx]] = [a[minIdx], a[i]];
      swps++;
      steps.push(step("swap", a, sorted, comps, swps, [i, minIdx], `Placed ${a[i]} at position ${i}`));
    }
    sorted.push(i);
  }
  sorted.push(n - 1);
  steps.push(step("done", a, Array.from({ length: n }, (_, k) => k), comps, swps, [], "Sorted!"));
  return steps;
}

export function generateInsertionSteps(arr: number[]): SortStep[] {
  const a = [...arr];
  const steps: SortStep[] = [];
  let comps = 0, swps = 0;
  const n = a.length;
  const sorted: number[] = [0];
  for (let i = 1; i < n; i++) {
    let j = i;
    while (j > 0) {
      comps++;
      steps.push(step("compare", a, [...sorted], comps, swps, [j - 1, j], `Comparing ${a[j]} with ${a[j - 1]}`));
      if (a[j] < a[j - 1]) {
        [a[j], a[j - 1]] = [a[j - 1], a[j]];
        swps++;
        steps.push(step("swap", a, [...sorted], comps, swps, [j, j - 1], `Shifted ${a[j - 1]} right`));
        j--;
      } else break;
    }
    sorted.push(i);
  }
  steps.push(step("done", a, Array.from({ length: n }, (_, k) => k), comps, swps, [], "Sorted!"));
  return steps;
}

export function generateMergeSteps(arr: number[]): SortStep[] {
  const a = [...arr];
  const steps: SortStep[] = [];
  let comps = 0, swps = 0;
  const n = a.length;

  function mergeSort(lo: number, hi: number) {
    if (lo >= hi) return;
    const mid = Math.floor((lo + hi) / 2);
    mergeSort(lo, mid);
    mergeSort(mid + 1, hi);
    merge(lo, mid, hi);
  }

  function merge(lo: number, mid: number, hi: number) {
    const left = a.slice(lo, mid + 1);
    const right = a.slice(mid + 1, hi + 1);
    let i = 0, j = 0, k = lo;
    while (i < left.length && j < right.length) {
      comps++;
      steps.push(step("compare", a, [], comps, swps, [lo + i, mid + 1 + j], `Merging: ${left[i]} vs ${right[j]}`));
      if (left[i] <= right[j]) { a[k++] = left[i++]; }
      else { a[k++] = right[j++]; swps++; }
      steps.push(step("set", a, [], comps, swps, [k - 1], `Placed ${a[k - 1]} at index ${k - 1}`));
    }
    while (i < left.length) { a[k++] = left[i++]; steps.push(step("set", a, [], comps, swps, [k - 1])); }
    while (j < right.length) { a[k++] = right[j++]; steps.push(step("set", a, [], comps, swps, [k - 1])); }
  }

  mergeSort(0, n - 1);
  steps.push(step("done", a, Array.from({ length: n }, (_, k) => k), comps, swps, [], "Sorted!"));
  return steps;
}

export function generateQuickSteps(arr: number[]): SortStep[] {
  const a = [...arr];
  const steps: SortStep[] = [];
  let comps = 0, swps = 0;
  const n = a.length;

  function quickSort(lo: number, hi: number) {
    if (lo >= hi) return;
    const pi = partition(lo, hi);
    quickSort(lo, pi - 1);
    quickSort(pi + 1, hi);
  }

  function partition(lo: number, hi: number): number {
    const pivot = a[hi];
    steps.push(step("compare", a, [], comps, swps, [hi], `Pivot: ${pivot}`));
    let i = lo - 1;
    for (let j = lo; j < hi; j++) {
      comps++;
      steps.push(step("compare", a, [], comps, swps, [j, hi], `${a[j]} vs pivot ${pivot}`));
      if (a[j] <= pivot) {
        i++;
        [a[i], a[j]] = [a[j], a[i]];
        swps++;
        steps.push(step("swap", a, [], comps, swps, [i, j], `Swapped ${a[j]} and ${a[i]}`));
      }
    }
    [a[i + 1], a[hi]] = [a[hi], a[i + 1]];
    swps++;
    steps.push(step("swap", a, [], comps, swps, [i + 1, hi], `Pivot ${pivot} in final position ${i + 1}`));
    return i + 1;
  }

  quickSort(0, n - 1);
  steps.push(step("done", a, Array.from({ length: n }, (_, k) => k), comps, swps, [], "Sorted!"));
  return steps;
}

export function generateHeapSteps(arr: number[]): SortStep[] {
  const a = [...arr];
  const steps: SortStep[] = [];
  let comps = 0, swps = 0;
  const n = a.length;

  function heapify(size: number, root: number) {
    let largest = root;
    const l = 2 * root + 1, r = 2 * root + 2;
    if (l < size) { comps++; steps.push(step("compare", a, [], comps, swps, [l, largest])); if (a[l] > a[largest]) largest = l; }
    if (r < size) { comps++; steps.push(step("compare", a, [], comps, swps, [r, largest])); if (a[r] > a[largest]) largest = r; }
    if (largest !== root) {
      [a[root], a[largest]] = [a[largest], a[root]];
      swps++;
      steps.push(step("swap", a, [], comps, swps, [root, largest]));
      heapify(size, largest);
    }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(n, i);
  const sorted: number[] = [];
  for (let i = n - 1; i > 0; i--) {
    [a[0], a[i]] = [a[i], a[0]];
    swps++;
    sorted.push(i);
    steps.push(step("swap", a, [...sorted], comps, swps, [0, i], `Moved max ${a[i]} to end`));
    heapify(i, 0);
  }
  sorted.push(0);
  steps.push(step("done", a, Array.from({ length: n }, (_, k) => k), comps, swps, [], "Sorted!"));
  return steps;
}

export function getStepsForAlgorithm(algo: SortAlgorithm, arr: number[]): SortStep[] {
  switch (algo) {
    case "bubble": return generateBubbleSteps(arr);
    case "selection": return generateSelectionSteps(arr);
    case "insertion": return generateInsertionSteps(arr);
    case "merge": return generateMergeSteps(arr);
    case "quick": return generateQuickSteps(arr);
    case "heap": return generateHeapSteps(arr);
    default: return generateBubbleSteps(arr);
  }
}

export const SORT_INFO: Record<SortAlgorithm, AlgorithmInfo> = {
  bubble: {
    name: "Bubble Sort",
    timeComplexity: { best: "O(n)", average: "O(n²)", worst: "O(n²)" },
    spaceComplexity: "O(1)",
    stable: true,
    description: "Repeatedly compares adjacent elements and swaps them if in the wrong order. Each pass \"bubbles\" the largest unsorted element to its correct position.",
    useCases: ["Educational purposes", "Nearly sorted arrays", "Small datasets"],
    code: {
      javascript: `function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }
    if (!swapped) break; // Already sorted
  }
  return arr;
}`,
      python: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        swapped = False
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:
            break
    return arr`,
      java: `void bubbleSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n - 1; i++) {
        boolean swapped = false;
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}`,
    },
  },
  selection: {
    name: "Selection Sort",
    timeComplexity: { best: "O(n²)", average: "O(n²)", worst: "O(n²)" },
    spaceComplexity: "O(1)",
    stable: false,
    description: "Finds the minimum element in the unsorted portion and places it at the beginning. Makes at most n-1 swaps, which is useful when writes are expensive.",
    useCases: ["Memory-limited environments", "When number of swaps must be minimized", "Small datasets"],
    code: {
      javascript: `function selectionSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) minIdx = j;
    }
    if (minIdx !== i)
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
  }
  return arr;
}`,
      python: `def selection_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr`,
      java: `void selectionSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++)
            if (arr[j] < arr[minIdx]) minIdx = j;
        int temp = arr[minIdx];
        arr[minIdx] = arr[i];
        arr[i] = temp;
    }
}`,
    },
  },
  insertion: {
    name: "Insertion Sort",
    timeComplexity: { best: "O(n)", average: "O(n²)", worst: "O(n²)" },
    spaceComplexity: "O(1)",
    stable: true,
    description: "Builds the sorted array one element at a time by inserting each element into its correct position. Very efficient for small or nearly sorted datasets.",
    useCases: ["Nearly sorted data", "Online sorting (streaming)", "Small datasets", "As subroutine in hybrid sorts"],
    code: {
      javascript: `function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
  return arr;
}`,
      python: `def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr`,
      java: `void insertionSort(int[] arr) {
    for (int i = 1; i < arr.length; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`,
    },
  },
  merge: {
    name: "Merge Sort",
    timeComplexity: { best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)" },
    spaceComplexity: "O(n)",
    stable: true,
    description: "Divide-and-conquer algorithm that splits the array in half, recursively sorts each half, then merges them. Guarantees O(n log n) in all cases.",
    useCases: ["Large datasets", "Linked lists", "External sorting", "Stable sort required"],
    code: {
      javascript: `function mergeSort(arr) {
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
    if (left[i] <= right[j]) result.push(left[i++]);
    else result.push(right[j++]);
  }
  return [...result, ...left.slice(i), ...right.slice(j)];
}`,
      python: `def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)

def merge(left, right):
    result, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i]); i += 1
        else:
            result.append(right[j]); j += 1
    return result + left[i:] + right[j:]`,
      java: `int[] mergeSort(int[] arr) {
    if (arr.length <= 1) return arr;
    int mid = arr.length / 2;
    int[] left = mergeSort(Arrays.copyOfRange(arr, 0, mid));
    int[] right = mergeSort(Arrays.copyOfRange(arr, mid, arr.length));
    return merge(left, right);
}`,
    },
  },
  quick: {
    name: "Quick Sort",
    timeComplexity: { best: "O(n log n)", average: "O(n log n)", worst: "O(n²)" },
    spaceComplexity: "O(log n)",
    stable: false,
    description: "Picks a pivot element and partitions the array around it, then recursively sorts each partition. Very fast in practice despite O(n²) worst case.",
    useCases: ["General purpose sorting", "Arrays (cache efficient)", "When average-case performance matters"],
    code: {
      javascript: `function quickSort(arr, lo = 0, hi = arr.length - 1) {
  if (lo < hi) {
    const pi = partition(arr, lo, hi);
    quickSort(arr, lo, pi - 1);
    quickSort(arr, pi + 1, hi);
  }
  return arr;
}

function partition(arr, lo, hi) {
  const pivot = arr[hi];
  let i = lo - 1;
  for (let j = lo; j < hi; j++) {
    if (arr[j] <= pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  [arr[i + 1], arr[hi]] = [arr[hi], arr[i + 1]];
  return i + 1;
}`,
      python: `def quick_sort(arr, lo=0, hi=None):
    if hi is None: hi = len(arr) - 1
    if lo < hi:
        pi = partition(arr, lo, hi)
        quick_sort(arr, lo, pi - 1)
        quick_sort(arr, pi + 1, hi)
    return arr

def partition(arr, lo, hi):
    pivot, i = arr[hi], lo - 1
    for j in range(lo, hi):
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    arr[i+1], arr[hi] = arr[hi], arr[i+1]
    return i + 1`,
      java: `void quickSort(int[] arr, int lo, int hi) {
    if (lo < hi) {
        int pi = partition(arr, lo, hi);
        quickSort(arr, lo, pi - 1);
        quickSort(arr, pi + 1, hi);
    }
}
int partition(int[] arr, int lo, int hi) {
    int pivot = arr[hi], i = lo - 1;
    for (int j = lo; j < hi; j++) {
        if (arr[j] <= pivot) {
            i++;
            int t = arr[i]; arr[i] = arr[j]; arr[j] = t;
        }
    }
    int t = arr[i+1]; arr[i+1] = arr[hi]; arr[hi] = t;
    return i + 1;
}`,
    },
  },
  heap: {
    name: "Heap Sort",
    timeComplexity: { best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)" },
    spaceComplexity: "O(1)",
    stable: false,
    description: "Builds a max-heap from the array, then repeatedly extracts the maximum element. Combines the speed of Quick Sort with the guaranteed O(n log n) of Merge Sort.",
    useCases: ["Guaranteed O(n log n)", "In-place sorting required", "Priority queue operations"],
    code: {
      javascript: `function heapSort(arr) {
  const n = arr.length;
  for (let i = Math.floor(n/2)-1; i >= 0; i--)
    heapify(arr, n, i);
  for (let i = n-1; i > 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];
    heapify(arr, i, 0);
  }
  return arr;
}
function heapify(arr, n, i) {
  let largest = i;
  const l = 2*i+1, r = 2*i+2;
  if (l < n && arr[l] > arr[largest]) largest = l;
  if (r < n && arr[r] > arr[largest]) largest = r;
  if (largest !== i) {
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    heapify(arr, n, largest);
  }
}`,
      python: `def heap_sort(arr):
    n = len(arr)
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)
    for i in range(n - 1, 0, -1):
        arr[0], arr[i] = arr[i], arr[0]
        heapify(arr, i, 0)
    return arr

def heapify(arr, n, i):
    largest, l, r = i, 2*i+1, 2*i+2
    if l < n and arr[l] > arr[largest]: largest = l
    if r < n and arr[r] > arr[largest]: largest = r
    if largest != i:
        arr[i], arr[largest] = arr[largest], arr[i]
        heapify(arr, n, largest)`,
      java: `void heapSort(int[] arr) {
    int n = arr.length;
    for (int i = n/2-1; i >= 0; i--) heapify(arr, n, i);
    for (int i = n-1; i > 0; i--) {
        int t = arr[0]; arr[0] = arr[i]; arr[i] = t;
        heapify(arr, i, 0);
    }
}`,
    },
  },
};
