import type { SearchStep, AlgorithmInfo, SearchAlgorithm } from "../types";

export function generateLinearSearchSteps(arr: number[], target: number): SearchStep[] {
  const steps: SearchStep[] = [];
  const visited: number[] = [];
  for (let i = 0; i < arr.length; i++) {
    visited.push(i);
    if (arr[i] === target) {
      steps.push({ index: i, visited: [...visited], eliminated: [], message: `Found ${target} at index ${i}!`, found: true, done: true });
      return steps;
    }
    steps.push({ index: i, visited: [...visited], eliminated: [], message: `Index ${i}: ${arr[i]} ≠ ${target}, continue...`, found: false });
  }
  steps.push({ index: -1, visited: [...visited], eliminated: [], message: `${target} not found in array.`, found: false, notFound: true, done: true });
  return steps;
}

export function generateBinarySearchSteps(arr: number[], target: number): SearchStep[] {
  const steps: SearchStep[] = [];
  let lo = 0, hi = arr.length - 1;
  const eliminated: number[] = [];
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    steps.push({ index: mid, low: lo, high: hi, eliminated: [...eliminated], visited: [], message: `lo=${lo}, hi=${hi}, mid=${mid} → arr[mid]=${arr[mid]}`, found: false });
    if (arr[mid] === target) {
      steps.push({ index: mid, low: lo, high: hi, eliminated: [...eliminated], visited: [], message: `Found ${target} at index ${mid}!`, found: true, done: true });
      return steps;
    }
    if (arr[mid] < target) {
      for (let k = lo; k <= mid; k++) if (!eliminated.includes(k)) eliminated.push(k);
      steps.push({ index: mid, low: mid + 1, high: hi, eliminated: [...eliminated], visited: [], message: `${arr[mid]} < ${target} → search right half [${mid + 1}..${hi}]`, found: false });
      lo = mid + 1;
    } else {
      for (let k = mid; k <= hi; k++) if (!eliminated.includes(k)) eliminated.push(k);
      steps.push({ index: mid, low: lo, high: mid - 1, eliminated: [...eliminated], visited: [], message: `${arr[mid]} > ${target} → search left half [${lo}..${mid - 1}]`, found: false });
      hi = mid - 1;
    }
  }
  steps.push({ index: -1, low: lo, high: hi, eliminated: [...eliminated], visited: [], message: `${target} not found in array.`, found: false, notFound: true, done: true });
  return steps;
}

export function getSearchSteps(algo: SearchAlgorithm, arr: number[], target: number): SearchStep[] {
  if (algo === "binary") return generateBinarySearchSteps(arr, target);
  return generateLinearSearchSteps(arr, target);
}

export const SEARCH_INFO: Record<SearchAlgorithm, AlgorithmInfo> = {
  linear: {
    name: "Linear Search",
    timeComplexity: { best: "O(1)", average: "O(n)", worst: "O(n)" },
    spaceComplexity: "O(1)",
    stable: true,
    description: "Scans every element from left to right until the target is found or the end is reached. Works on any array — sorted or unsorted.",
    useCases: ["Unsorted arrays", "Small datasets", "Linked lists", "When simplicity matters"],
    code: {
      javascript: `function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1; // not found
}`,
      python: `def linear_search(arr, target):
    for i, val in enumerate(arr):
        if val == target:
            return i
    return -1`,
      java: `int linearSearch(int[] arr, int target) {
    for (int i = 0; i < arr.length; i++)
        if (arr[i] == target) return i;
    return -1;
}`,
    },
  },
  binary: {
    name: "Binary Search",
    timeComplexity: { best: "O(1)", average: "O(log n)", worst: "O(log n)" },
    spaceComplexity: "O(1)",
    stable: true,
    description: "Works only on sorted arrays. Repeatedly halves the search space by comparing the target with the middle element. Extremely efficient for large sorted datasets.",
    useCases: ["Sorted arrays", "Large datasets", "Dictionary lookups", "Finding insertion points"],
    code: {
      javascript: `function binarySearch(arr, target) {
  let lo = 0, hi = arr.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
      python: `def binary_search(arr, target):
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
      java: `int binarySearch(int[] arr, int target) {
    int lo = 0, hi = arr.length - 1;
    while (lo <= hi) {
        int mid = (lo + hi) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
    },
  },
};
