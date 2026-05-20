const SCOPE_DATA = {
  id: "scope", label: "Global vs Local", emoji: "🔄",
  info: '🟢 <strong>Local</strong> = function ke andar, bahar nahi dikhe. 🔵 <strong>Global</strong> = module level, sab jagah dikhe. LEGB: <code>Local → Enclosing → Global → Built-in</code>',
  categories: [
    { name: "Local", cards: [
      { method: "Basic local var", desc: "Function ke andar = local", code: "def greet():\n    msg = 'Hello'  # local variable\n    print(msg)\n\ngreet()      # Hello\n# print(msg)  ← NameError! bahar nahi milega" },
      { method: "Scope isolation", desc: "Har function ka apna scope", code: "def func_a():\n    x = 10\n    print(x)  # 10\n\ndef func_b():\n    x = 20\n    print(x)  # 20\n\nfunc_a()  # 10\nfunc_b()  # 20  ← alag x hai!" },
      { method: "Shadowing", desc: "Local same naam global ko chupa de", code: "x = 'global'\n\ndef test():\n    x = 'local'  # shadows global x\n    print(x)     # local\n\ntest()\nprint(x)  # global  ← unchanged!" },
      { method: "Loop variables", desc: "Loop var bhi local hota hai", code: "def count():\n    for i in range(3):\n        pass\n    print(i)  # 2  ← loop var survives!\n\ncount()\n# print(i)  ← NameError (bahar nahi)" },
      { method: "Parameters = local", desc: "Arguments bhi local hain", code: "def greet(name):\n    # name is local to this function\n    name = name.upper()\n    print(name)\n\nn = 'alice'\ngreet(n)\nprint(n)  # alice  ← original unchanged" },
      { method: "locals()", desc: "Sab local vars dekho", code: "def test():\n    a = 10\n    b = 'hello'\n    print(locals())\n\ntest()\n# {'a': 10, 'b': 'hello'}" },
    ]},
    { name: "Global", cards: [
      { method: "Read global", desc: "Global ko padh sakte ho", code: "name = 'Python'  # global\n\ndef greet():\n    print(f'Hello {name}')  # read OK\n\ngreet()  # Hello Python" },
      { method: "global keyword", desc: "Global variable modify karo", code: "count = 0\n\ndef increment():\n    global count\n    count += 1\n\nincrement()\nincrement()\nprint(count)  # 2" },
      { method: "Declare + assign", desc: "global se naya global banao", code: "def create_global():\n    global new_var\n    new_var = 'I am global now!'\n\ncreate_global()\nprint(new_var)  # I am global now!" },
      { method: "Multiple globals", desc: "Ek line mein multiple", code: "x, y = 0, 0\n\ndef reset():\n    global x, y\n    x = 0\n    y = 0" },
      { method: "globals()", desc: "Sab global vars dekho", code: "name = 'Python'\nversion = 3.12\n\nprint(globals()['name'])     # Python\nprint('version' in globals())  # True" },
      { method: "Mutable objects", desc: "Global mutable ko global keyword nahi chahiye", code: "scores = [85, 90]  # global list\n\ndef add_score(s):\n    scores.append(s)  # no global needed!\n\nadd_score(95)\nprint(scores)  # [85, 90, 95]\n\n# BUT reassign ke liye global chahiye:\ndef reset():\n    global scores\n    scores = []" },
    ]},
    { name: "Nonlocal", cards: [
      { method: "nonlocal basics", desc: "Outer function ka var modify karo", code: "def outer():\n    x = 10\n    def inner():\n        nonlocal x\n        x += 5\n    inner()\n    print(x)  # 15\n\nouter()" },
      { method: "global vs nonlocal", desc: "Farq samjho", code: "x = 'global'\n\ndef outer():\n    x = 'enclosing'\n    def inner_global():\n        global x\n        x = 'changed global'\n    def inner_nonlocal():\n        nonlocal x\n        x = 'changed enclosing'\n    inner_nonlocal()\n    print(x)  # changed enclosing\n\nouter()\nprint(x)  # global  ← unchanged!" },
      { method: "Counter closure", desc: "Stateful function banao", code: "def make_counter():\n    count = 0\n    def increment():\n        nonlocal count\n        count += 1\n        return count\n    return increment\n\nc = make_counter()\nprint(c())  # 1\nprint(c())  # 2\nprint(c())  # 3" },
      { method: "Multiple levels", desc: "Nested nonlocal", code: "def level1():\n    x = 'L1'\n    def level2():\n        def level3():\n            nonlocal x  # finds L1's x\n            x = 'L3'\n        level3()\n        print(x)  # L3\n    level2()\n\nlevel1()" },
    ]},
    { name: "LEGB Rule", cards: [
      { method: "L — Local", desc: "Function ke andar", code: "x = 'global'\ndef test():\n    x = 'local'  # L: found here first!\n    print(x)\n\ntest()  # local" },
      { method: "E — Enclosing", desc: "Outer function ka scope", code: "def outer():\n    x = 'enclosing'  # E: enclosing scope\n    def inner():\n        print(x)  # not local, check E\n    inner()\n\nouter()  # enclosing" },
      { method: "G — Global", desc: "Module level", code: "x = 'global'  # G: module level\ndef test():\n    print(x)  # not L, not E, check G\n\ntest()  # global" },
      { method: "B — Built-in", desc: "Python built-in names", code: "# len, print, int etc. are B level\ndef test():\n    print(len('hello'))  # 5\n    # len is not L, E, or G\n    # found in B (built-in)" },
      { method: "Full LEGB example", desc: "Sab levels ek saath", code: "x = 'global (G)'\ndef outer():\n    x = 'enclosing (E)'\n    def inner():\n        x = 'local (L)'\n        print(x)       # local (L)\n    inner()\n    print(x)           # enclosing (E)\nouter()\nprint(x)               # global (G)" },
    ]},
    { name: "⚠️ Gotchas", cards: [
      { method: "UnboundLocalError", desc: "Sabse common error!", code: "x = 10\ndef test():\n    print(x)   # ERROR!\n    x = 20     # ye line x ko local bana deti hai\n\n# Fix: global x use karo ya argument pass karo\ndef test_fixed():\n    global x\n    print(x)   # 10\n    x = 20" },
      { method: "Mutable default trap", desc: "Default list share hoti hai!", code: "def add_item(item, lst=[]):\n    lst.append(item)\n    return lst\n\nprint(add_item('a'))  # ['a']\nprint(add_item('b'))  # ['a', 'b'] ← BUG!\n\n# Fix: None use karo\ndef add_item(item, lst=None):\n    if lst is None:\n        lst = []\n    lst.append(item)\n    return lst" },
      { method: "Loop var capture", desc: "Lambda mein loop var trap", code: "funcs = []\nfor i in range(3):\n    funcs.append(lambda: i)\n\nprint(funcs[0]())  # 2 ← sab 2!\nprint(funcs[1]())  # 2\n\n# Fix: default arg se capture karo\nfuncs = [lambda i=i: i for i in range(3)]\nprint(funcs[0]())  # 0 ✓" },
      { method: "Global overuse", desc: "Global se bachho!", code: "# BAD: global state\nresult = 0\ndef add(a, b):\n    global result\n    result = a + b\n\n# GOOD: return use karo\ndef add(a, b):\n    return a + b\n\nresult = add(3, 4)" },
      { method: "Built-in shadowing", desc: "Built-in naam mat chupao!", code: "# BAD: built-in shadow\nlist = [1, 2, 3]  # shadows built-in list!\n# list('hello')  ← TypeError!\n\n# GOOD: different name\nmy_list = [1, 2, 3]\n\n# Common mistakes:\n# id = 5, type = 'x', input = 'y'\n# print = 'hello'  ← NEVER do this!" },
    ]},
    { name: "✅ Best Practices", cards: [
      { method: "UPPER_CASE constants", desc: "Constants ko uppercase mein rakho", code: "# Module level constants\nMAX_RETRIES = 3\nPI = 3.14159\nBASE_URL = 'https://api.example.com'\n\ndef connect():\n    for i in range(MAX_RETRIES):\n        print(f'Try {i+1}...')" },
      { method: "Arguments prefer karo", desc: "Global ke bajaye pass karo", code: "# BAD\ndata = []\ndef process():\n    global data\n    data = [x*2 for x in data]\n\n# GOOD\ndef process(data):\n    return [x*2 for x in data]\n\nresult = process([1, 2, 3])" },
      { method: "Class se state manage", desc: "Global ke bajaye class use karo", code: "# Instead of global variables:\nclass AppConfig:\n    def __init__(self):\n        self.debug = False\n        self.db_url = 'localhost'\n        self.port = 8080\n\nconfig = AppConfig()\nconfig.debug = True\nprint(config.port)  # 8080" },
      { method: "Summary", desc: "Golden rules yaad rakho", code: "# 1. Global avoid karo jab possible ho\n# 2. Arguments pass karo, return karo\n# 3. Constants = UPPER_CASE (module level OK)\n# 4. Mutable globals = dangerous!\n# 5. nonlocal sirf closures mein use karo\n# 6. Built-in names shadow mat karo" },
    ]},
  ]
};
