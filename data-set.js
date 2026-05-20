const SET_DATA = {
  id: "set", label: "Set", emoji: "🎯",
  info: 'Sets are <strong>unordered</strong> collections of <strong>unique</strong> items. <code>in</code> operator O(1) hai — super fast! 🚀',
  categories: [
    { name: "Banana", cards: [
      { method: "{item1, item2}", desc: "Curly braces se banao", code: "s = {1, 2, 3}\nprint(s)  # {1, 2, 3}" },
      { method: "set() constructor", desc: "Iterable se banao", code: "s = set([1, 2, 2, 3, 3])\nprint(s)  # {1, 2, 3}  duplicates gone!" },
      { method: "Empty set", desc: "set() use karo, {} nahi!", code: "s = set()     # empty set\nprint(type(s))  # <class 'set'>\n\nd = {}        # ye dict hai!\nprint(type(d))  # <class 'dict'>" },
      { method: "Set comprehension", desc: "Ek line mein banao", code: "squares = {x**2 for x in range(6)}\nprint(squares)  # {0, 1, 4, 9, 16, 25}" },
      { method: "Remove duplicates", desc: "List se duplicates hatao", code: "lst = [1, 2, 2, 3, 3, 3]\nunique = list(set(lst))\nprint(unique)  # [1, 2, 3]" },
    ]},
    { name: "Add/Remove", cards: [
      { method: ".add(item)", desc: "Ek item add karo", code: "s = {1, 2}\ns.add(3)\nprint(s)  # {1, 2, 3}\ns.add(2)  # already hai, kuch nahi hoga" },
      { method: ".update(iterable)", desc: "Multiple items add karo", code: "s = {1, 2}\ns.update([3, 4, 5])\nprint(s)  # {1, 2, 3, 4, 5}" },
      { method: ".remove(item)", desc: "Item hatao (error if missing)", code: "s = {1, 2, 3}\ns.remove(2)\nprint(s)  # {1, 3}\n# s.remove(99)  ← KeyError!" },
      { method: ".discard(item)", desc: "Item hatao (no error)", code: "s = {1, 2, 3}\ns.discard(2)   # removed\ns.discard(99)  # no error!" },
      { method: ".pop()", desc: "Random item nikalo", code: "s = {1, 2, 3}\nitem = s.pop()\nprint(item)  # koi bhi ek item" },
    ]},
    { name: "Operations", cards: [
      { method: "union | ", desc: "Sab items dono se", code: "a = {1, 2, 3}\nb = {3, 4, 5}\nprint(a | b)          # {1, 2, 3, 4, 5}\nprint(a.union(b))     # same" },
      { method: "intersection &", desc: "Common items", code: "a = {1, 2, 3}\nb = {2, 3, 4}\nprint(a & b)               # {2, 3}\nprint(a.intersection(b))   # same" },
      { method: "difference -", desc: "Sirf pehle mein hai", code: "a = {1, 2, 3}\nb = {2, 3, 4}\nprint(a - b)             # {1}\nprint(a.difference(b))   # same" },
      { method: "symmetric_difference ^", desc: "Ek mein hai, dono mein nahi", code: "a = {1, 2, 3}\nb = {2, 3, 4}\nprint(a ^ b)  # {1, 4}" },
    ]},
    { name: "Check", cards: [
      { method: "in operator", desc: "Item hai ya nahi (O(1)!)", code: "s = {1, 2, 3}\nprint(2 in s)      # True  — instant!\nprint(5 not in s)  # True" },
      { method: "issubset / issuperset", desc: "Subset ya superset check", code: "a = {1, 2}\nb = {1, 2, 3, 4}\nprint(a.issubset(b))    # True\nprint(b.issuperset(a))  # True\nprint(a <= b)           # True" },
      { method: "isdisjoint()", desc: "Koi common item nahi?", code: "a = {1, 2}\nb = {3, 4}\nprint(a.isdisjoint(b))  # True" },
      { method: "frozenset()", desc: "Immutable set (dict key ban sakta)", code: "fs = frozenset([1, 2, 3])\nprint(fs)  # frozenset({1, 2, 3})\nd = {fs: 'value'}  # dict key!" },
    ]},
    { name: "Loop", cards: [
      { method: "for item in set", desc: "Set pe loop (unordered!)", code: "s = {3, 1, 2}\nfor item in s:\n    print(item)  # order guaranteed nahi" },
      { method: "sorted(set)", desc: "Sorted order mein loop", code: "s = {3, 1, 4, 1, 5}\nfor item in sorted(s):\n    print(item)  # 1, 3, 4, 5" },
    ]},
    { name: "Advanced", cards: [
      { method: "Common items dhundho", desc: "Multiple sets mein common", code: "a = {1, 2, 3}\nb = {2, 3, 4}\nc = {3, 4, 5}\ncommon = a & b & c\nprint(common)  # {3}" },
      { method: "Set vs List speed", desc: "Set lookup bohot fast!", code: "# Set: O(1) lookup\nbig_set = set(range(1000000))\nprint(999999 in big_set)  # instant!\n\n# List: O(n) lookup\nbig_list = list(range(1000000))\nprint(999999 in big_list)  # slow!" },
    ]},
  ]
};
