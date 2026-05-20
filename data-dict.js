const DICT_DATA = {
  id: "dict", label: "Dictionary", emoji: "📖",
  info: 'Dictionaries store <strong>key-value</strong> pairs. Python 3.7+ mein <strong>insertion order preserved</strong> hai!',
  categories: [
    { name: "Banana", cards: [
      { method: "{key: value}", desc: "Curly braces se banao", code: "d = {'name': 'Alice', 'age': 25}\nprint(d)  # {'name': 'Alice', 'age': 25}" },
      { method: "dict() constructor", desc: "Keyword arguments se", code: "d = dict(name='Alice', age=25)\nprint(d)  # {'name': 'Alice', 'age': 25}" },
      { method: "dict.fromkeys()", desc: "Default value wala dict", code: "keys = ['a', 'b', 'c']\nd = dict.fromkeys(keys, 0)\nprint(d)  # {'a': 0, 'b': 0, 'c': 0}" },
      { method: "Dict comprehension", desc: "Ek line mein banao", code: "squares = {x: x**2 for x in range(5)}\nprint(squares)\n# {0:0, 1:1, 2:4, 3:9, 4:16}" },
    ]},
    { name: "Access", cards: [
      { method: "d[key]", desc: "Key se value lo (error if missing)", code: "d = {'name': 'Alice', 'age': 25}\nprint(d['name'])  # Alice\n# d['xyz']  ← KeyError!" },
      { method: ".get(key, default)", desc: "Safe access (no error)", code: "d = {'name': 'Alice'}\nprint(d.get('name'))        # Alice\nprint(d.get('age', 0))      # 0 (default)" },
      { method: ".keys() / .values()", desc: "Sab keys ya values", code: "d = {'a': 1, 'b': 2}\nprint(list(d.keys()))    # ['a', 'b']\nprint(list(d.values()))  # [1, 2]" },
      { method: ".items()", desc: "Key-value pairs", code: "d = {'a': 1, 'b': 2}\nfor k, v in d.items():\n    print(f'{k} = {v}')" },
    ]},
    { name: "Modify", cards: [
      { method: "d[key] = value", desc: "Add ya update karo", code: "d = {'name': 'Alice'}\nd['age'] = 25      # add\nd['name'] = 'Bob'  # update\nprint(d)  # {'name': 'Bob', 'age': 25}" },
      { method: ".update()", desc: "Multiple items update karo", code: "d = {'a': 1}\nd.update({'b': 2, 'c': 3})\nprint(d)  # {'a': 1, 'b': 2, 'c': 3}" },
      { method: ".setdefault()", desc: "Key nahi hai to set karo", code: "d = {'a': 1}\nd.setdefault('b', 2)  # adds b:2\nd.setdefault('a', 9)  # a already exists\nprint(d)  # {'a': 1, 'b': 2}" },
      { method: "| merge (3.9+)", desc: "Merge operator", code: "a = {'x': 1}\nb = {'y': 2}\nc = a | b\nprint(c)  # {'x': 1, 'y': 2}" },
    ]},
    { name: "Remove", cards: [
      { method: ".pop(key)", desc: "Key remove karo, value return", code: "d = {'a': 1, 'b': 2}\nval = d.pop('a')\nprint(val)  # 1\nprint(d)    # {'b': 2}" },
      { method: ".popitem()", desc: "Last item remove karo", code: "d = {'a': 1, 'b': 2}\nitem = d.popitem()\nprint(item)  # ('b', 2)" },
      { method: "del d[key]", desc: "Key delete karo", code: "d = {'a': 1, 'b': 2}\ndel d['a']\nprint(d)  # {'b': 2}" },
      { method: ".clear()", desc: "Saara dict khali karo", code: "d = {'a': 1, 'b': 2}\nd.clear()\nprint(d)  # {}" },
    ]},
    { name: "Loop", cards: [
      { method: "Loop keys", desc: "Keys pe iterate karo", code: "d = {'a': 1, 'b': 2}\nfor key in d:\n    print(key, d[key])" },
      { method: "Loop items", desc: "Key-value pe iterate", code: "for k, v in d.items():\n    print(f'{k}: {v}')" },
      { method: "Sorted loop", desc: "Sorted order mein loop", code: "d = {'b': 2, 'a': 1, 'c': 3}\nfor k in sorted(d):\n    print(k, d[k])  # a, b, c order" },
    ]},
    { name: "Check", cards: [
      { method: "in operator", desc: "Key exist karti hai?", code: "d = {'a': 1, 'b': 2}\nprint('a' in d)      # True\nprint('x' not in d)  # True" },
      { method: "len()", desc: "Kitni keys hain", code: "d = {'a': 1, 'b': 2, 'c': 3}\nprint(len(d))  # 3" },
      { method: ".copy()", desc: "Shallow copy banao", code: "d = {'a': 1, 'b': 2}\nd2 = d.copy()\nd2['c'] = 3\nprint(d)   # {'a': 1, 'b': 2}" },
    ]},
    { name: "Advanced", cards: [
      { method: "defaultdict", desc: "Missing key pe default value", code: "from collections import defaultdict\nd = defaultdict(list)\nd['fruits'].append('apple')\nprint(d)  # {'fruits': ['apple']}" },
      { method: "Counter", desc: "Item count karo", code: "from collections import Counter\nc = Counter('banana')\nprint(c)  # Counter({'a':3,'n':2,'b':1})\nprint(c.most_common(2))  # [('a',3),('n',2)]" },
      { method: "Invert dict", desc: "Keys aur values swap", code: "d = {'a': 1, 'b': 2}\ninv = {v: k for k, v in d.items()}\nprint(inv)  # {1: 'a', 2: 'b'}" },
    ]},
  ]
};
