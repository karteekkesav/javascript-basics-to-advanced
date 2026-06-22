/* String coding interview examples */

function reverseString(str) {
  let result = "";

  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i];
  }

  return result;
}

function reverseStringUsingArray(str) {
  return str.split("").reverse().join("");
}

function isPalindrome(str) {
  const normalized = str.toLowerCase().replaceAll(" ", "");
  return normalized === reverseString(normalized);
}

function isPalindromeUsingArray(str) {
  const normalized = str.toLowerCase().replaceAll(" ", "");
  return normalized === normalized.split("").reverse().join("");
}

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

function charCount(str) {
  const count = {};

  for (const char of str) {
    count[char] = (count[char] || 0) + 1;
  }

  return count;
}

function wordOccurence(str) {
  return str.split(" ").reduce((count, word) => {
    count[word] = (count[word] || 0) + 1;
    return count;
  }, {});
}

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

function removeDuplicateChars(str) {
  let result = "";

  for (const char of str) {
    if (!result.includes(char)) {
      result += char;
    }
  }

  return result;
}

function firstNonRepeatingChar(str) {
  const count = charCount(str);

  for (const char of str) {
    if (count[char] === 1) {
      return char;
    }
  }

  return null;
}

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

function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function capitalLetter(str) {
  return str
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function reverseWords(sentence) {
  return sentence.split(" ").reverse().join(" ");
}

function reverseEachWord(str) {
  return str
    .split(" ")
    .map((word) => word.split("").reverse().join(""))
    .join(" ");
}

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

function longestWord(str) {
  return str.split(" ").reduce((a, b) => (a.length >= b.length ? a : b));
}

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

console.log(reverseString("karteek")); // keetrak
console.log(reverseStringUsingArray("karteek")); // keetrak
console.log(isPalindrome("madam")); // true
console.log(isPalindrome("hello")); // false
console.log(isPalindrome("nurses run")); // true
console.log(isPalindromeUsingArray("madam")); // true
console.log(isPalindromeUsingArray("hello")); // false
console.log(isPalindromeTwoPointer("madam")); // true
console.log(isPalindromeTwoPointer("hello")); // false
console.log(charCount("karteek")); // { k: 2, a: 1, r: 1, t: 1, e: 2 }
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
console.log(findDup("karteek kesav")); // eka
console.log(removeDuplicateChars("karteek")); // karte
console.log(firstNonRepeatingChar("aabbcde")); // c
console.log(firstNonRepeatingChar("aabb")); // null
console.log(mostFrequentChar("javascript")); // a
console.log(findVowels("karteek")); // aee
console.log(isAnagram("listen", "silent")); // true
console.log(isAnagram("listen", "silenz")); // false
console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
// [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]
console.log(capitalizeWords("senior frontend developer")); // Senior Frontend Developer
console.log("upper case:", capitalLetter("karteek kesav")); // upper case: Karteek Kesav
console.log(reverseWords("JavaScript is powerful")); // powerful is JavaScript
console.log(reverseEachWord("welcome javascript hello world")); // emoclew tpircsavaj olleh dlrow
console.log("alternate word:", alternateChar("karteek kesav")); // alternate word: kkaerstaevek
console.log(longestWord("my name is karteek kesav velagaleti")); // velagaleti
console.log(compressString("aaabbc")); // a3b2c1
console.log(longestUniqueSubstring("abcabcbb")); // 3
console.log(isValidParentheses("({[]})")); // true
console.log(isValidParentheses("({[})")); // false

const x = { FName: "A" };
// x = { LName: "Z" }; // Invalid: assigning a new value to a const variable

const y = { FName: "A" };
y["FName"] = "B"; // Valid: modifying an existing object's property
console.log(y); // { FName: "B" }
