# Softens saturated colours to the pastel chibi palette (design-refs/style-*.png).
import sys, re
MAP = {
 '#ff6b6b': '#ff9aa6', '#ff4d6d': '#ff8aa0', '#ff4d4d': '#ff8a8a', '#e8334f': '#f0708a',
 '#5aa9ff': '#8cc4ff', '#3d6fe0': '#7fa8f0', '#2a4fb8': '#5f86d8', '#1d1d4a': '#3b3f7a', '#4b5bd6': '#8a93e8',
 '#ff8a3d': '#ffa865', '#e0641f': '#f08a4a', '#ffa53b': '#ffbb6b', '#ff8f6b': '#ffad94',
 '#ff7a6b': '#ff9b8f', '#e8604f': '#f08a7c', '#ff8f7f': '#ffaa9e',
 '#6b5bd6': '#a39af0', '#5a4ac0': '#8a80e0', '#6b4bd6': '#a08ae8', '#3b2a5a': '#6d5a96',
 '#4fbf7a': '#7fd6a0', '#2f9a5a': '#5cbf82', '#3fb57a': '#6ccc96', '#4fae3a': '#7ccc6a',
 '#ff6fae': '#ff9ccb', '#b48cff': '#c9b2ff', '#9b6be0': '#b99af0', '#4a5ba8': '#7f8fd0',
 '#2f86b8': '#7aaee0', '#2f9fd0': '#7cc4ec', '#3fa7cf': '#8cc8ec', '#4fbfe3': '#9fd8f2',
 '#a8744a': '#c9a07a', '#c98b4a': '#d9a878', '#7a4a2a': '#9a6a4a', '#5b3a52': '#8a6a86',
}
for p in sys.argv[1:]:
    s = open(p).read(); n = 0
    for a, b in MAP.items():
        c = len(re.findall(re.escape(a), s, flags=re.I)); n += c
        s = re.sub(re.escape(a), b, s, flags=re.I)
    open(p, 'w').write(s); print(p, n)
