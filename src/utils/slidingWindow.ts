import type { SlidingWindowStep, Language } from '../types';

/**
 * Generates all animation steps for the Sliding Window algorithm
 * on the given array with the given window size.
 */
export function generateSlidingWindowSteps(arr: number[], k: number): SlidingWindowStep[] {
  const steps: SlidingWindowStep[] = [];

  const makeStep = (
    step: number,
    description: string,
    windowStart: number,
    windowEnd: number,
    windowSum: number,
    maxSum: number,
    operation: SlidingWindowStep['operation'],
    extra: Partial<SlidingWindowStep> = {}
  ): SlidingWindowStep => ({
    step,
    description,
    windowStart,
    windowEnd,
    windowSum,
    maxSum,
    operation,
    highlightedCodeLines: {
      python: [],
      javascript: [],
      java: [],
      cpp: [],
    },
    variables: {
      window_sum: windowSum,
      max_sum: maxSum,
      left: windowStart,
      right: windowEnd,
    },
    ...extra,
  });

  // Step 0: Initial state
  steps.push(makeStep(0, 'Initial state. Array ready. No window selected yet.', 0, -1, 0, 0, 'init'));

  // Step 1: Compute first window
  const firstWindowSum = arr.slice(0, k).reduce((a, b) => a + b, 0);
  steps.push({
    ...makeStep(
      1,
      `Computing first window [0..${k - 1}].\nSum = ${arr.slice(0, k).join(' + ')} = ${firstWindowSum}`,
      0,
      k - 1,
      firstWindowSum,
      firstWindowSum,
      'highlight'
    ),
    highlightedCodeLines: {
      python: [1, 2],
      javascript: [1, 2],
      java: [1, 2],
      cpp: [1, 2],
    },
  });

  let windowSum = firstWindowSum;
  let maxSum = firstWindowSum;
  let stepIdx = 2;

  for (let i = k; i < arr.length; i++) {
    const left = i - k;
    const removingVal = arr[left];
    const addingVal = arr[i];

    // Remove left element
    steps.push({
      ...makeStep(
        stepIdx++,
        `Remove arr[${left}] = ${removingVal} from window.\nWindow shrinks from left.`,
        left + 1,
        i - 1,
        windowSum,
        maxSum,
        'remove',
        { removingIndex: left }
      ),
      highlightedCodeLines: {
        python: [5],
        javascript: [5],
        java: [4],
        cpp: [4],
      },
    });
    windowSum -= removingVal;

    // Add right element
    steps.push({
      ...makeStep(
        stepIdx++,
        `Add arr[${i}] = ${addingVal} to window.\nNew element enters from right.`,
        left + 1,
        i,
        windowSum + addingVal,
        maxSum,
        'add',
        { addingIndex: i }
      ),
      highlightedCodeLines: {
        python: [4],
        javascript: [4],
        java: [3],
        cpp: [3],
      },
    });
    windowSum += addingVal;

    // Slide window
    const newLeft = i - k + 1;
    const updatedMax = Math.max(maxSum, windowSum);
    const isNewMax = windowSum > maxSum;
    maxSum = updatedMax;

    steps.push({
      ...makeStep(
        stepIdx++,
        `Window slides to [${newLeft}..${i}].\nCurrent Sum = ${windowSum}${isNewMax ? `\n🎉 New Maximum! Max Sum = ${maxSum}` : `\nMax Sum stays ${maxSum}`}`,
        newLeft,
        i,
        windowSum,
        maxSum,
        isNewMax ? 'update-max' : 'slide'
      ),
      highlightedCodeLines: {
        python: [6],
        javascript: [6],
        java: [5],
        cpp: [5],
      },
    });
  }

  // Final step
  steps.push({
    ...makeStep(
      stepIdx,
      `✅ Algorithm complete!\nMaximum Sum = ${maxSum}\nFound in subarray of size ${k}.`,
      arr.length - k,
      arr.length - 1,
      windowSum,
      maxSum,
      'final'
    ),
    highlightedCodeLines: {
      python: [7],
      javascript: [7],
      java: [6],
      cpp: [6],
    },
  });

  return steps;
}

export const SLIDING_WINDOW_CODE: Record<Language, { code: string; lineMap: Record<number, string> }> = {
  python: {
    code: `def max_sum_subarray(arr, k):
    window_sum = sum(arr[:k])   # Calculate first window
    max_sum = window_sum        # Initialize max sum
    for i in range(k, len(arr)):
        window_sum += arr[i]    # Add new right element
        window_sum -= arr[i-k]  # Remove old left element
        max_sum = max(max_sum, window_sum)  # Update max
    return max_sum              # Return the result`,
    lineMap: {
      1: 'Calculate first window sum',
      2: 'Initialize max sum',
      3: 'Slide window: add right',
      4: 'Slide window: remove left',
      5: 'Update maximum sum',
      6: 'Update maximum sum',
      7: 'Return result',
    },
  },
  javascript: {
    code: `function maxSumSubarray(arr, k) {
  let windowSum = arr.slice(0, k).reduce((a,b) => a+b, 0);
  let maxSum = windowSum;      // Initialize max sum
  for (let i = k; i < arr.length; i++) {
    windowSum += arr[i];       // Add new right element
    windowSum -= arr[i - k];   // Remove old left element
    maxSum = Math.max(maxSum, windowSum);
  }
  return maxSum;
}`,
    lineMap: {
      1: 'Calculate first window sum',
      2: 'Initialize max sum',
      4: 'Slide window: add right',
      5: 'Slide window: remove left',
      6: 'Update maximum sum',
      7: 'Return result',
    },
  },
  java: {
    code: `public int maxSumSubarray(int[] arr, int k) {
  int windowSum = 0;
  for (int i = 0; i < k; i++) windowSum += arr[i];
  int maxSum = windowSum;      // Initialize max sum
  for (int i = k; i < arr.length; i++) {
    windowSum += arr[i];       // Add new right element
    windowSum -= arr[i - k];   // Remove old left element
    maxSum = Math.max(maxSum, windowSum);
  }
  return maxSum;
}`,
    lineMap: {
      1: 'Calculate first window sum',
      3: 'Initialize max sum',
      5: 'Slide window: add right',
      6: 'Slide window: remove left',
      7: 'Update maximum sum',
      9: 'Return result',
    },
  },
  cpp: {
    code: `int maxSumSubarray(vector<int>& arr, int k) {
  int windowSum = 0;
  for (int i = 0; i < k; i++) windowSum += arr[i];
  int maxSum = windowSum;      // Initialize max sum
  for (int i = k; i < arr.size(); i++) {
    windowSum += arr[i];       // Add right element
    windowSum -= arr[i - k];   // Remove left element
    maxSum = max(maxSum, windowSum);
  }
  return maxSum;
}`,
    lineMap: {
      1: 'Calculate first window sum',
      3: 'Initialize max sum',
      5: 'Slide window: add right',
      6: 'Slide window: remove left',
      7: 'Update maximum sum',
      9: 'Return result',
    },
  },
};

export const INTERVIEW_EXAMPLES = [
  { arr: [2, 1, 5, 1, 3, 2], k: 3, label: 'Classic Example' },
  { arr: [1, 4, 2, 9, 7, 3, 8, 2], k: 4, label: 'Medium Challenge' },
  { arr: [5, -1, 3, 2, -4, 6, 1], k: 3, label: 'With Negatives' },
  { arr: [1, 2, 3, 4, 5], k: 2, label: 'Ascending Array' },
];

export function generateRandomArray(length: number = 6, min: number = 1, max: number = 9): number[] {
  return Array.from({ length }, () => Math.floor(Math.random() * (max - min + 1)) + min);
}
