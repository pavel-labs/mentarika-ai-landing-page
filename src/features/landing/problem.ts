// The problem on the home page is a real one from the app: "Running Maximum" in
// apps/backend/src/domain/assessment/problem-bank/ of the main repository. Problems are written in
// English in every language of the app. The solutions pass its examples and its hidden tests.
export const PROBLEM = {
  title: 'Running Maximum',
  topic: 'Arrays',
  statement:
    'Given an array of integers, return an array where each position holds the largest value seen so far from the left.',
  signature: 'running_max(nums: int[]) → int[]',
  constraints: ['1 <= n <= 100000', '-10^9 <= nums[i] <= 10^9'],
  examples: [
    { input: '[3, 1, 4, 1, 5]', output: '[3, 3, 4, 4, 5]' },
    { input: '[-2, -5, -1, -7]', output: '[-2, -2, -1, -1]' },
    { input: '[42]', output: '[42]' },
  ],
  hiddenTests: 3,
  // Tests count for 60 of the 100 points, these three parts share the rest: 60 + 36 = 96.
  review: [90, 100, 80],
} as const;

export const SOLUTIONS = [
  {
    language: 'Python',
    code: `def running_max(nums: List[int]) -> List[int]:
    result = []

    for num in nums:
        highest = max(result[-1], num) if result else num
        result.append(highest)

    return result`,
  },
  {
    language: 'TypeScript',
    code: `function runningMax(nums: number[]): number[] {
  let highest = -Infinity;

  return nums.map((num) => {
    highest = Math.max(highest, num);
    return highest;
  });
}`,
  },
  {
    language: 'Go',
    code: `func runningMax(nums []int) []int {
    result := make([]int, len(nums))

    for i, num := range nums {
        result[i] = num
        if i > 0 {
            result[i] = max(result[i-1], num)
        }
    }

    return result
}`,
  },
] as const;

const TOKEN = /([A-Za-z_]\w*)|(\d+)/g;
const KEYWORDS = new Set(
  'def for in if else return function let func range make'.split(' '),
);

/** Splits a line of code for colouring: keywords, called functions, numbers and the rest. */
export const highlight = (line: string): { text: string; kind?: 'keyword' | 'call' | 'number' }[] => {
  const parts: ReturnType<typeof highlight> = [];
  let end = 0;

  for (const match of line.matchAll(TOKEN)) {
    const [text, word] = match;
    const kind = !word
      ? 'number'
      : KEYWORDS.has(word)
        ? 'keyword'
        : line[match.index + text.length] === '('
          ? 'call'
          : undefined;
    if (!kind) continue;

    if (match.index > end) parts.push({ text: line.slice(end, match.index) });
    parts.push({ text, kind });
    end = match.index + text.length;
  }

  if (end < line.length) parts.push({ text: line.slice(end) });

  return parts;
};
