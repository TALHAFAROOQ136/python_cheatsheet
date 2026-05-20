const TUPLE_DATA = {
  id: "tuple", label: "Tuple", emoji: "🔒",
  info: 'Tuples are <strong>immutable</strong> ordered sequences. Change nahi hoti — isliye faster aur dict key ban sakti hai!',
  categories: [
    { name: "Banana", cards: [
      { method: "Normal tuple", desc: "Parentheses se banao", code: "t = (1, 2, 3)\nprint(t)  # (1, 2, 3)" },
      { method: "Single element", desc: "Comma zaroori hai!", code: "t = (42,)    # tuple\nprint(type(t))  # <class 'tuple'>\n\nx = (42)     # ye int hai, tuple nahi!\nprint(type(x))  # <class 'int'>" },
      { method: "tuple() constructor", desc: "Kisi bhi iterable se banao", code: "t = tuple([1, 2, 3])\nprint(t)  # (1, 2, 3)\nt2 = tuple('hello')\nprint(t2)  # ('h','e','l','l','o')" },
      { method: "Nested tuple", desc: "Tuple ke andar tuple", code: "t = ((1, 2), (3, 4), (5, 6))\nprint(t[1])     # (3, 4)\nprint(t[1][0])  # 3" },
    ]},
    { name: "Access", cards: [
      { method: "Indexing", desc: "Index se access karo", code: "t = ('a', 'b', 'c', 'd')\nprint(t[0])   # a\nprint(t[-1])  # d" },
      { method: "Slicing", desc: "Subpart nikalo", code: "t = (0, 1, 2, 3, 4)\nprint(t[1:4])  # (1, 2, 3)\nprint(t[::-1]) # (4, 3, 2, 1, 0)" },
      { method: "len()", desc: "Length check karo", code: "t = (1, 2, 3, 4, 5)\nprint(len(t))  # 5" },
    ]},
    { name: "Unpacking", cards: [
      { method: "Basic unpacking", desc: "Variables mein todo", code: "t = (1, 2, 3)\na, b, c = t\nprint(a, b, c)  # 1 2 3" },
      { method: "* star unpacking", desc: "Baaki items list mein", code: "t = (1, 2, 3, 4, 5)\nfirst, *rest = t\nprint(first)  # 1\nprint(rest)   # [2, 3, 4, 5]" },
      { method: "Swap values", desc: "Tuple unpacking se swap", code: "a, b = 1, 2\na, b = b, a\nprint(a, b)  # 2 1" },
      { method: "_ ignore", desc: "Unwanted values ignore karo", code: "t = (1, 2, 3)\n_, b, _ = t\nprint(b)  # 2" },
    ]},
    { name: "Search", cards: [
      { method: ".count()", desc: "Item kitni baar hai", code: "t = (1, 2, 2, 3, 2)\nprint(t.count(2))  # 3" },
      { method: ".index()", desc: "Item ka index dhundho", code: "t = ('a', 'b', 'c')\nprint(t.index('b'))  # 1" },
      { method: "in operator", desc: "Item hai ya nahi", code: "t = (1, 2, 3)\nprint(2 in t)      # True\nprint(5 not in t)  # True" },
      { method: "min/max/sum", desc: "Numeric operations", code: "t = (5, 2, 8, 1)\nprint(min(t), max(t), sum(t))\n# 1 8 16" },
    ]},
    { name: "Operations", cards: [
      { method: "Concatenate +", desc: "Do tuples jodo", code: "t = (1, 2) + (3, 4)\nprint(t)  # (1, 2, 3, 4)" },
      { method: "Repeat *", desc: "Tuple repeat karo", code: "t = ('ha',) * 3\nprint(t)  # ('ha', 'ha', 'ha')" },
      { method: "Comparison", desc: "Tuples compare karo", code: "print((1, 2) < (1, 3))   # True\nprint((1, 2) == (1, 2))  # True" },
      { method: "Loop", desc: "Tuple pe loop karo", code: "for item in (10, 20, 30):\n    print(item)\nfor i, v in enumerate(('a','b')):\n    print(i, v)" },
    ]},
    { name: "Convert", cards: [
      { method: "tuple ↔ list", desc: "List aur tuple convert karo", code: "t = (1, 2, 3)\nlst = list(t)      # [1, 2, 3]\nt2 = tuple(lst)    # (1, 2, 3)" },
      { method: "sorted(tuple)", desc: "Sorted list banao tuple se", code: "t = (3, 1, 4, 1, 5)\nresult = sorted(t)\nprint(result)       # [1, 1, 3, 4, 5]\nprint(tuple(result)) # (1, 1, 3, 4, 5)" },
    ]},
    { name: "Advanced", cards: [
      { method: "namedtuple", desc: "Named fields wala tuple", code: "from collections import namedtuple\nPoint = namedtuple('Point', ['x', 'y'])\np = Point(3, 4)\nprint(p.x, p.y)  # 3 4" },
      { method: "Dict key", desc: "Tuple as dictionary key", code: "locations = {}\nlocations[(28.6, 77.2)] = 'Delhi'\nprint(locations[(28.6, 77.2)])  # Delhi" },
      { method: "*args", desc: "Function mein variable arguments", code: "def add(*args):\n    return sum(args)\nprint(add(1, 2, 3))  # 6" },
    ]},
  ]
};
