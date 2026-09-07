/* String coding interview examples */

/* Example 1: Reverse a string */

function reverseString(str) {
  let result = "";

  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i];
  }

  return result;
}

console.log(reverseString("karteek"));
// 3. Output: keetrak
// 4. Explanation: The loop starts from the last character and builds the reversed string.

/* Example 2: Reverse a string using array methods */

function reverseStringUsingArray(str) {
  return str.split("").reverse().join("");
}

console.log(reverseStringUsingArray("karteek"));
// 3. Output: keetrak
// 4. Explanation: split("") converts the string to an array, reverse() reverses it, and join("") converts it back to a string.

/* Example 3: Check palindrome */

function isPalindrome(str) {
  const normalized = str.toLowerCase().replaceAll(" ", "");
  return normalized === reverseString(normalized);
}

console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));
console.log(isPalindrome("nurses run"));
// 3. Output:
// true
// false
// true
// 4. Explanation: The string is normalized, reversed, and compared with the original normalized value.

/* Example 4: Check palindrome using array methods */

function isPalindromeUsingArray(str) {
  const normalized = str.toLowerCase().replaceAll(" ", "");
  return normalized === normalized.split("").reverse().join("");
}

console.log(isPalindromeUsingArray("madam"));
console.log(isPalindromeUsingArray("hello"));
// 3. Output:
// true
// false
// 4. Explanation: The normalized string is converted to an array, reversed, joined, and compared.

/* Example 5: Check palindrome using two pointers */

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

console.log(isPalindromeTwoPointer("madam"));
console.log(isPalindromeTwoPointer("hello"));
// 3. Output:
// true
// false
// 4. Explanation: Characters from both ends are compared until the pointers meet.

/* Example 6: Count each character */

function charCount(str) {
  const count = {};

  for (const char of str) {
    count[char] = (count[char] || 0) + 1;
  }

  return count;
}

console.log(charCount("karteek"));
// 3. Output: { k: 2, a: 1, r: 1, t: 1, e: 2 }
// 4. Explanation: The object stores each character as a key and its frequency as the value.

/* Example 7: Count each word */

function wordOccurence(str) {
  return str.split(" ").reduce((count, word) => {
    count[word] = (count[word] || 0) + 1;
    return count;
  }, {});
}

console.log(
  wordOccurence("the quick brown fox jumps over the lazy dog jumps over the fence")
);
// 3. Output: { the: 3, quick: 1, brown: 1, fox: 1, jumps: 2, over: 2, lazy: 1, dog: 1, fence: 1 }
// 4. Explanation: The sentence is split into words, then reduce() counts each word.

/* Example 8: Find duplicate characters */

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

console.log(findDup("karteek kesav"));
// 3. Output: eka
// 4. Explanation: These are the characters that appear again after their first occurrence.

/* Example 9: Remove duplicate characters */

function removeDuplicateChars(str) {
  let result = "";

  for (const char of str) {
    if (!result.includes(char)) {
      result += char;
    }
  }

  return result;
}

console.log(removeDuplicateChars("karteek"));
// 3. Output: karte
// 4. Explanation: Each character is added only the first time it appears.

/* Example 10: First non-repeating character */

function firstNonRepeatingChar(str) {
  const count = charCount(str);

  for (const char of str) {
    if (count[char] === 1) {
      return char;
    }
  }

  return null;
}

console.log(firstNonRepeatingChar("aabbcde"));
console.log(firstNonRepeatingChar("aabb"));
// 3. Output:
// c
// null
// 4. Explanation: The function first counts characters, then returns the first character whose count is 1.

/* Example 11: Most frequent character */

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

console.log(mostFrequentChar("javascript"));
// 3. Output: a
// 4. Explanation: "a" appears more times than the other characters.

/* Example 12: Multiple most frequent characters */

function mostFrequentChars(str) {
  const count = charCount(str);
  let maxCount = 0;
  const result = [];

  for (const char in count) {
    if (count[char] > maxCount) {
      maxCount = count[char];
    }
  }

  for (const char in count) {
    if (count[char] === maxCount) {
      result.push(char);
    }
  }

  return result;
}

console.log(mostFrequentChars("aabbc"));
console.log(mostFrequentChars("javascript"));
// 3. Output:
// [ "a", "b" ]
// [ "a" ]
// 4. Explanation: The function finds the highest frequency, then returns every character with that frequency.

/* Example 13: Find vowels */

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

console.log(findVowels("karteek"));
// 3. Output: aee
// 4. Explanation: The loop keeps only characters that exist in the vowels string.

/* Example 14: Check anagram */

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

console.log(isAnagram("listen", "silent"));
console.log(isAnagram("listen", "silenz"));
// 3. Output:
// true
// false
// 4. Explanation: Both strings must contain the same characters with the same counts to be anagrams.

/* Example 15: Group anagrams */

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
// 3. Output: [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]
// 4. Explanation: Words with the same sorted letters are grouped together.

/* Example 16: Capitalize each word */

function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

console.log(capitalizeWords("senior frontend developer"));
// 3. Output: Senior Frontend Developer
// 4. Explanation: The first character of each word is converted to uppercase.

/* Example 17: Capitalize each word using capitalLetter */

function capitalLetter(str) {
  return str
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

console.log("upper case:", capitalLetter("karteek kesav"));
// 3. Output: upper case: Karteek Kesav
// 4. Explanation: Each word starts with an uppercase letter.

/* Example 18: Reverse word order */

function reverseWords(sentence) {
  return sentence.split(" ").reverse().join(" ");
}

console.log(reverseWords("JavaScript is powerful"));
// 3. Output: powerful is JavaScript
// 4. Explanation: The sentence is split by spaces, reversed, and joined again.

/* Example 19: Reverse each word */

function reverseEachWord(str) {
  return str
    .split(" ")
    .map((word) => word.split("").reverse().join(""))
    .join(" ");
}

console.log(reverseEachWord("welcome javascript hello world"));
// 3. Output: emoclew tpircsavaj olleh dlrow
// 4. Explanation: Each word is reversed, but the word order stays the same.

/* Example 20: Alternate characters from two words */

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

console.log("alternate word:", alternateChar("karteek kesav"));
// 3. Output: alternate word: kkaerstaevek
// 4. Explanation: Characters are picked alternately from "karteek" and "kesav".

/* Example 21: Find longest word */

function longestWord(str) {
  return str.split(" ").reduce((a, b) => (a.length >= b.length ? a : b));
}

console.log(longestWord("my name is karteek kesav velagaleti"));
// 3. Output: velagaleti
// 4. Explanation: reduce() compares word lengths and keeps the longest word.

/* Example 22: Compress repeated characters */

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

console.log(compressString("aaabbc"));
// 3. Output: a3b2c1
// 4. Explanation: Consecutive repeated characters are stored as character plus count.

/* Example 23: Longest substring without repeating characters */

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

console.log(longestUniqueSubstring("abcabcbb"));
// 3. Output: 3
// 4. Explanation: The longest substring without repeated characters is "abc", so the length is 3.

/* Example 24: High priority interview example - maximum consecutive character count */

function maxConsecutiveChar(str, ch) {
  let count = 0;
  let maxCount = 0;

  for (const char of str) {
    if (char === ch) {
      count++;
      maxCount = Math.max(maxCount, count);
    } else {
      count = 0;
    }
  }

  return maxCount;
}

console.log(maxConsecutiveChar("aabbbaaabbbbcddddbbbb", "b"));
// 3. Output: 4
// 4. Explanation: The longest continuous group of "b" is "bbbb", so the maximum count is 4.

/* Example 25: Valid parentheses */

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

console.log(isValidParentheses("({[]})"));
console.log(isValidParentheses("({[})"));
// 3. Output:
// true
// false
// 4. Explanation: A stack checks whether every closing bracket matches the latest opening bracket.

/* Example 26: Modify a const object's property */

const x = { FName: "A" };
// x = { LName: "Z" }; // Invalid: assigning a new value to a const variable

const y = { FName: "A" };
y["FName"] = "B"; // Valid: modifying an existing object's property

console.log(y);
// 3. Output: { FName: "B" }
// 4. Explanation: A const object cannot be reassigned, but its existing properties can be changed.
