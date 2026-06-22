# JavaScript String Coding Questions

## What It Means

String problems test loops, indexes, frequency counters, arrays, and edge-case thinking.

## Why Interviewers Ask It

String questions are common in screening rounds because they are small but reveal problem-solving clarity.

## Reverse a String

`reverseString()` is not a built-in JavaScript method. It is a custom function created below.

JavaScript has `.reverse()`, but it works on arrays, not directly on strings.

```js
function reverseString(str) {
  let result = "";

  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i];
  }

  return result;
}

console.log(reverseString("karteek")); // keetrak
```

Another way is to convert the string to an array, reverse it, and join it back.

```js
function reverseStringUsingArray(str) {
  return str.split("").reverse().join("");
}

console.log(reverseStringUsingArray("karteek")); // keetrak
```

## Check Palindrome

A palindrome reads the same forward and backward.

`toLowerCase()` makes the comparison case-insensitive. `replaceAll(" ", "")` removes spaces, so a value like `"nurses run"` becomes `"nursesrun"`.

```js
function isPalindrome(str) {
  const normalized = str.toLowerCase().replaceAll(" ", "");
  return normalized === reverseString(normalized);
}

console.log(isPalindrome("madam")); // true
console.log(isPalindrome("hello")); // false
console.log(isPalindrome("nurses run")); // true
```

You can also check palindrome using `split("").reverse().join("")`.

```js
function isPalindromeUsingArray(str) {
  const normalized = str.toLowerCase().replaceAll(" ", "");
  return normalized === normalized.split("").reverse().join("");
}

console.log(isPalindromeUsingArray("madam")); // true
console.log(isPalindromeUsingArray("hello")); // false
```

Another interview-friendly method is the two-pointer method.

```js
function isPalindromeTwoPointer(str) {
  const normalized = str.toLowerCase().replaceAll(" ", "");
  let left = 0;
  let right = normalized.length - 1;

  while (left < right) {
    if (normalized[left] !== normalized[right]) {
      return false;
    }

    left++;
    right--;
  }

  return true;
}

console.log(isPalindromeTwoPointer("madam")); // true
console.log(isPalindromeTwoPointer("hello")); // false
```

## Count Characters

```js
function charCount(str) {
  const count = {};

  for (const char of str) {
    count[char] = (count[char] || 0) + 1;
  }

  return count;
}

console.log(charCount("karteek")); // { k: 2, a: 1, r: 1, t: 1, e: 2 }
```

## Count Word Occurrences

```js
function wordOccurence(str) {
  return str.split(" ").reduce((count, word) => {
    count[word] = (count[word] || 0) + 1;
    return count;
  }, {});
}

console.log(
  wordOccurence("the quick brown fox jumps over the lazy dog jumps over the fence")
);
// {
//   the: 3,
//   quick: 1,
//   brown: 1,
//   fox: 1,
//   jumps: 2,
//   over: 2,
//   lazy: 1,
//   dog: 1,
//   fence: 1
// }
```

## Find Duplicate Characters

```js
function findDup(str) {
  let result = "";
  let dupes = "";

  for (const char of str) {
    if (!result.includes(char)) {
      result += char;
    } else if (!dupes.includes(char)) {
      dupes += char;
    }
  }

  return dupes;
}

console.log(findDup("karteek kesav")); // eka
```

## Remove Duplicate Characters

```js
function removeDuplicateChars(str) {
  let result = "";

  for (const char of str) {
    if (!result.includes(char)) {
      result += char;
    }
  }

  return result;
}

console.log(removeDuplicateChars("karteek")); // karte
```

This function keeps only the first occurrence of each character.

For `"karteek"`:

```txt
k -> not in result, add it
a -> not in result, add it
r -> not in result, add it
t -> not in result, add it
e -> not in result, add it
e -> already exists, skip it
k -> already exists, skip it
```

Final output is `"karte"`.

## First Non-Repeating Character

```js
function firstNonRepeatingChar(str) {
  const count = charCount(str);

  for (const char of str) {
    if (count[char] === 1) {
      return char;
    }
  }

  return null;
}

console.log(firstNonRepeatingChar("aabbcde")); // c
console.log(firstNonRepeatingChar("aabb")); // null
```

This function finds the first character that appears only once in a string.

For example, in `"aabbcde"`:

```txt
a -> appears 2 times
b -> appears 2 times
c -> appears 1 time
d -> appears 1 time
e -> appears 1 time
```

`c` is the first character that appears only once, so the function returns `c`.

First, this line calls the earlier `charCount()` function:

```js
const count = charCount(str);
```

For `"aabbcde"`, it creates this object:

```js
{
  a: 2,
  b: 2,
  c: 1,
  d: 1,
  e: 1
}
```

Then the loop checks the original string order:

```js
for (const char of str) {
  if (count[char] === 1) {
    return char;
  }
}
```

It checks `a`, `a`, `b`, `b`, then `c`. Because `count["c"]` is `1`, it returns `c`.

If every character repeats, no unique character exists, so the function returns `null`.

## Most Frequent Character

```js
function mostFrequentChar(str) {
  const count = charCount(str);
  let maxChar = "";
  let maxCount = 0;

  for (const char in count) {
    if (count[char] > maxCount) {
      maxChar = char;
      maxCount = count[char];
    }
  }

  return maxChar;
}

console.log(mostFrequentChar("javascript")); // a
```

This function first counts every character, then finds the character with the highest count.

For `"javascript"`:

```txt
j -> 1
a -> 2
v -> 1
s -> 1
c -> 1
r -> 1
i -> 1
p -> 1
t -> 1
```

`a` appears most often, so the function returns `"a"`.

## Find Vowels in a String

```js
function findVowels(str) {
  const vowels = "aeiouAEIOU";
  let result = "";

  for (const char of str) {
    if (vowels.includes(char)) {
      result += char;
    }
  }

  return result;
}

console.log(findVowels("karteek")); // aee
```

## Check Anagram

```js
function isAnagram(first, second) {
  if (first.length !== second.length) {
    return false;
  }

  const count = charCount(first);

  for (const char of second) {
    if (!count[char]) {
      return false;
    }

    count[char]--;
  }

  return true;
}

console.log(isAnagram("listen", "silent")); // true
console.log(isAnagram("listen", "silenz")); // false
```

In this line:

```js
if (!count[char])
```

`char` does not manually check the whole object one by one. It directly checks whether that character exists as a key in the `count` object.

Example:

```js
const count = {
  l: 1,
  i: 1,
  s: 1,
  t: 1,
  e: 1,
  n: 1
};

const char = "s";

console.log(count[char]); // 1
```

Here, `count[char]` means `count["s"]`.

For `"silent"`, the loop checks:

```js
count["s"];
count["i"];
count["l"];
count["e"];
count["n"];
count["t"];
```

If the value is missing or already `0`, this condition becomes true:

```js
if (!count[char])
```

For example:

```js
isAnagram("listen", "silenz");
```

When `char` is `"z"`:

```js
count["z"]; // undefined
!count["z"]; // true
```

So the function returns `false`.

## Group Anagrams

```js
function groupAnagrams(words) {
  const groups = {};

  for (const word of words) {
    const key = word.split("").sort().join("");

    if (!groups[key]) {
      groups[key] = [];
    }

    groups[key].push(word);
  }

  return Object.values(groups);
}

console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
// [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]
```

This function groups words that are anagrams.

Anagrams are words made from the same letters in a different order.

For example:

```txt
eat, tea, ate
```

All three words contain the same letters:

```txt
a, e, t
```

So they belong in the same group.

The function starts by creating an empty object:

```js
const groups = {};
```

This object will store each group of anagrams.

Then the function loops through every word:

```js
for (const word of words) {
```

The most important idea is this line:

```js
const key = word.split("").sort().join("");
```

It converts each word into a sorted key.

For example, for `"eat"`:

```js
"eat".split(""); // ["e", "a", "t"]
["e", "a", "t"].sort(); // ["a", "e", "t"]
["a", "e", "t"].join(""); // "aet"
```

So these words all become the same key:

```txt
eat -> aet
tea -> aet
ate -> aet
```

Because they all become `"aet"`, they are placed in the same group.

This part checks whether a group already exists for that key:

```js
if (!groups[key]) {
  groups[key] = [];
}
```

If the group does not exist yet, it creates an empty array.

Then this line adds the current word to that group:

```js
groups[key].push(word);
```

Step by step, the object becomes:

```js
// word = "eat", key = "aet"
groups = {
  aet: ["eat"],
};
```

```js
// word = "tea", key = "aet"
groups = {
  aet: ["eat", "tea"],
};
```

```js
// word = "tan", key = "ant"
groups = {
  aet: ["eat", "tea"],
  ant: ["tan"],
};
```

```js
// word = "ate", key = "aet"
groups = {
  aet: ["eat", "tea", "ate"],
  ant: ["tan"],
};
```

Other examples of sorted keys:

```txt
tan -> ant
nat -> ant
bat -> abt
```

Finally:

```js
return Object.values(groups);
```

returns only the arrays from the object:

```js
[
  ["eat", "tea", "ate"],
  ["tan", "nat"],
  ["bat"],
];
```

In simple words, the function sorts each word's letters, uses that sorted word as a group name, and puts all words with the same sorted letters together.

## Capitalize Each Word

```js
function capitalLetter(str) {
  return str
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

console.log("upper case:", capitalLetter("karteek kesav")); // upper case: Karteek Kesav
```

This function capitalizes the first letter of each word in a sentence.

First, `split(" ")` splits the sentence into words:

```js
"karteek kesav".split(" "); // ["karteek", "kesav"]
```

Then `.map()` loops through each word and changes it.

For the word `"karteek"`:

```txt
k  a  r  t  e  e  k
0  1  2  3  4  5  6
```

This line gets the first letter and converts it to uppercase:

```js
word.charAt(0).toUpperCase(); // "K"
```

This line gets the remaining letters from index `1` to the end:

```js
word.slice(1); // "arteek"
```

So this expression:

```js
word.charAt(0).toUpperCase() + word.slice(1);
```

becomes:

```js
"K" + "arteek"; // "Karteek"
```

For `"kesav"`:

```js
"K" + "esav"; // "Kesav"
```

After `.map()`, the array becomes:

```js
["Karteek", "Kesav"]
```

Finally, `.join(" ")` converts the array back into a sentence:

```js
["Karteek", "Kesav"].join(" "); // "Karteek Kesav"
```

## Reverse Each Word in a Sentence

```js
function reverseEachWord(str) {
  return str
    .split(" ")
    .map((word) => word.split("").reverse().join(""))
    .join(" ");
}

console.log(reverseEachWord("welcome javascript hello world")); // emoclew tpircsavaj olleh dlrow
```

## Alternate Characters From Two Words

```js
function alternateChar(str) {
  const words = str.split(" ");
  const [word1, word2] = words;
  let alternateWord = "";

  const maxLength = Math.max(word1.length, word2.length);

  for (let i = 0; i < maxLength; i++) {
    if (i < word1.length) {
      alternateWord += word1[i];
    }

    if (i < word2.length) {
      alternateWord += word2[i];
    }
  }

  return alternateWord;
}

console.log("alternate word:", alternateChar("karteek kesav")); // alternate word: kkaerstaevek
```

## Longest Word in a Sentence

```js
function longestWord(str) {
  return str.split(" ").reduce((a, b) => (a.length >= b.length ? a : b));
}

console.log(longestWord("my name is karteek kesav velagaleti")); // velagaleti
```

## Compress a String

```js
function compressString(str) {
  let result = "";
  let count = 1;

  for (let i = 0; i < str.length; i++) {
    if (str[i] === str[i + 1]) {
      count++;
    } else {
      result += str[i] + count;
      count = 1;
    }
  }

  return result;
}

console.log(compressString("aaabbc")); // a3b2c1
```

This function counts consecutive repeated characters.

For `"aaabbc"`:

```txt
aaa -> a3
bb  -> b2
c   -> c1
```

Final output is `"a3b2c1"`.

## Longest Substring Without Repeating Characters

```js
function longestUniqueSubstring(str) {
  let left = 0;
  let maxLength = 0;
  const seen = new Map();

  for (let right = 0; right < str.length; right++) {
    const char = str[right];

    if (seen.has(char) && seen.get(char) >= left) {
      left = seen.get(char) + 1;
    }

    seen.set(char, right);
    maxLength = Math.max(maxLength, right - left + 1);
  }

  return maxLength;
}

console.log(longestUniqueSubstring("abcabcbb")); // 3
```

## Valid Parentheses

```js
function isValidParentheses(str) {
  const stack = [];
  const pairs = {
    ")": "(",
    "}": "{",
    "]": "["
  };

  for (const char of str) {
    if (char === "(" || char === "{" || char === "[") {
      stack.push(char);
    } else if (pairs[char]) {
      if (stack.pop() !== pairs[char]) {
        return false;
      }
    }
  }

  return stack.length === 0;
}

console.log(isValidParentheses("({[]})")); // true
console.log(isValidParentheses("({[})")); // false
```

This function checks whether opening and closing brackets are balanced.

It uses a stack:

```txt
Opening bracket -> push into stack
Closing bracket -> compare with latest opening bracket
```

For `"({[]})"`, every closing bracket matches the latest opening bracket, so it returns `true`.

For `"({[})"`, `}` does not match `[`, so it returns `false`.

## Common Output Questions

### Question 1

```js
console.log("karteek".split("").reverse().join(""));
```

Output:

```js
keetrak
```

### Question 2

```js
console.log("JavaScript".slice(0, 4));
console.log("JavaScript".substring(4, 0));
```

Output:

```js
Java
Java
```

`substring(start, end)` extracts characters from one index up to, but not including, another index.

Normally:

```js
"JavaScript".substring(0, 4);
```

means:

```txt
Start at index 0
Stop before index 4
```

The indexes are:

```txt
J a v a S c r i p t
0 1 2 3 4 5 6 7 8 9
```

So indexes `0` to `3` are:

```txt
J a v a
```

Result:

```js
Java
```

But this example uses:

```js
"JavaScript".substring(4, 0);
```

Here, the first number is greater than the second number.

With `substring()`, JavaScript automatically swaps the two arguments.

So this:

```js
substring(4, 0);
```

is treated like this:

```js
substring(0, 4);
```

That is why the output is:

```js
Java
```

### Question 3

```js
const x = { FName: "A" };
x = { LName: "Z" }; // Invalid: assigning a new value to a const variable
```

This gives an error because `const` does not allow reassignment.

```js
const y = { FName: "A" };
y["FName"] = "B"; // Valid: modifying an existing object's property

console.log(y); // { FName: "B" }
```

`const` protects the variable binding, not the inside properties of an object.

## Senior-Level Explanation

Most string problems can be solved with one of these patterns:

- Two pointers.
- Frequency counter.
- Sliding window.
- Stack.
- Sorting.

In interviews, explain time and space complexity. For example, character count is usually `O(n)` time and `O(k)` space, where `k` is the number of unique characters.

## Coding Practice

1. Reverse a string.
2. Check palindrome.
3. Count characters.
4. Count word occurrences.
5. Find duplicate characters.
6. Remove duplicate characters.
7. Find most frequent character.
8. Find vowels in a string.
9. Find first non-repeating character.
10. Check anagram.
11. Group anagrams.
12. Capitalize each word.
13. Reverse words in a sentence.
14. Reverse each word in a sentence.
15. Alternate characters from two words.
16. Find longest word in a sentence.
17. Compress a string.
18. Find longest substring without repeating characters.
19. Validate parentheses.

## Interview Summary

- Use frequency counters for counts, duplicates, and anagrams.
- Use two pointers for reverse and palindrome.
- Use sliding window for substring problems.
- Normalize input when case or spaces should be ignored.
- Always mention edge cases and complexity.
