[![](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/Idnafaa/mirror-ladder-palindrome/rank.svg)](https://make.fun/r/01tnmm85)
[![](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/Idnafaa/mirror-ladder-palindrome/reward.svg)](https://make.fun/r/01tnmm85)

# Mirror Ladder — Longest Palindromic Substring

Node 22 program: reads the single `.in` file from the input directory and
writes, per line, the length of the longest palindromic substring to the
matching `.out` file.

Method: Manacher's algorithm over the raw bytes (odd and even radii in
reused `Int32Array` buffers), so each line costs linear time even at the
5,000-character cap — repeated characters, alternating characters and
near-palindromes included. A uniform line short-circuits to its full
length. Case, spaces and punctuation count exactly as written; an empty
line answers 0.

Verified against the kit's public examples (`ex-brief`, `p1-practice`)
byte-for-byte, and fuzzed against a brute-force oracle on thousands of
random lines over alphabets of size 1–95.
