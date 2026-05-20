const FUNC_DATA = {
  id: "func", label: "Functions", emoji: "⚡",
  info: 'Functions <code>def</code> se banate hain. <strong>Arguments ka order:</strong> <code>def fn(positional, default=val, *args, keyword_only, **kwargs)</code>',
  categories: [
    { name: "Basics", cards: [
      { method: "def keyword", desc: "Function define karo", code: "def greet(name):\n    print(f'Hello {name}!')\n\ngreet('Alice')  # Hello Alice!" },
      { method: "Docstring", desc: "Function ka description likho", code: "def add(a, b):\n    \"\"\"Do numbers ka sum return karta hai.\"\"\"\n    return a + b\n\nprint(add.__doc__)\n# Do numbers ka sum return karta hai." },
      { method: "Function as object", desc: "Variable mein store karo", code: "def shout(text):\n    return text.upper()\n\nyell = shout  # reference copy\nprint(yell('hello'))  # HELLO" },
      { method: "Calling order", desc: "Pehle define, phir call", code: "# Ye error dega:\n# greet()  ← NameError!\n\ndef greet():\n    print('Hi!')\n\ngreet()  # ab chalega" },
      { method: "pass (empty function)", desc: "Placeholder function", code: "def todo():\n    pass  # baad mein likhenge\n\ntodo()  # no error, kuch nahi hota" },
    ]},
    { name: "Arguments", cards: [
      { method: "Positional args", desc: "Order se pass karo", code: "def power(base, exp):\n    return base ** exp\n\nprint(power(2, 3))   # 8\nprint(power(3, 2))   # 9  ← order matters!" },
      { method: "Keyword args", desc: "Name se pass karo", code: "def greet(name, msg):\n    print(f'{msg}, {name}!')\n\ngreet(msg='Hi', name='Ali')\n# Hi, Ali!  ← order doesn't matter" },
      { method: "Default values", desc: "Optional argument with default", code: "def greet(name, msg='Hello'):\n    print(f'{msg}, {name}!')\n\ngreet('Ali')          # Hello, Ali!\ngreet('Ali', 'Hi')    # Hi, Ali!" },
      { method: "*args", desc: "Variable positional arguments", code: "def total(*args):\n    print(type(args))  # <class 'tuple'>\n    return sum(args)\n\nprint(total(1, 2, 3))      # 6\nprint(total(10, 20, 30, 40))  # 100" },
      { method: "**kwargs", desc: "Variable keyword arguments", code: "def info(**kwargs):\n    for k, v in kwargs.items():\n        print(f'{k}: {v}')\n\ninfo(name='Ali', age=25)\n# name: Ali\n# age: 25" },
      { method: "Keyword-only args", desc: "* ke baad sirf keyword se", code: "def greet(name, *, msg='Hello'):\n    print(f'{msg}, {name}!')\n\ngreet('Ali', msg='Hi')  # Hi, Ali!\n# greet('Ali', 'Hi')  ← TypeError!" },
      { method: "Unpacking args", desc: "List/dict ko unpack karo", code: "def add(a, b, c):\n    return a + b + c\n\nnums = [1, 2, 3]\nprint(add(*nums))  # 6  ← list unpack\n\nd = {'a': 1, 'b': 2, 'c': 3}\nprint(add(**d))    # 6  ← dict unpack" },
    ]},
    { name: "Return", cards: [
      { method: "return value", desc: "Value wapas bhejo", code: "def square(n):\n    return n ** 2\n\nresult = square(5)\nprint(result)  # 25" },
      { method: "Multiple return", desc: "Tuple mein multiple values", code: "def min_max(lst):\n    return min(lst), max(lst)\n\nlo, hi = min_max([3, 1, 7, 2])\nprint(lo, hi)  # 1 7" },
      { method: "Early return", desc: "Jaldi wapas aao", code: "def divide(a, b):\n    if b == 0:\n        return 'Error: division by 0'\n    return a / b\n\nprint(divide(10, 0))  # Error: division by 0\nprint(divide(10, 3))  # 3.333..." },
      { method: "None return", desc: "Bina return ke None milta hai", code: "def greet(name):\n    print(f'Hi {name}')\n\nresult = greet('Ali')  # Hi Ali\nprint(result)  # None" },
      { method: "Return function", desc: "Function return karo", code: "def multiplier(n):\n    def multiply(x):\n        return x * n\n    return multiply\n\ndouble = multiplier(2)\nprint(double(5))   # 10\nprint(double(12))  # 24" },
    ]},
    { name: "Scope", cards: [
      { method: "Local scope", desc: "Function ke andar ka variable", code: "def test():\n    x = 10  # local\n    print(x)\n\ntest()  # 10\n# print(x)  ← NameError! bahar nahi milega" },
      { method: "Global scope", desc: "Bahar wala variable", code: "x = 'global'\n\ndef test():\n    print(x)  # read kar sakte hain\n\ntest()  # global" },
      { method: "global keyword", desc: "Global variable modify karo", code: "count = 0\n\ndef increment():\n    global count\n    count += 1\n\nincrement()\nincrement()\nprint(count)  # 2" },
      { method: "nonlocal keyword", desc: "Outer function ka variable modify", code: "def outer():\n    x = 10\n    def inner():\n        nonlocal x\n        x += 5\n    inner()\n    print(x)  # 15\n\nouter()" },
      { method: "LEGB rule", desc: "Local → Enclosing → Global → Built-in", code: "x = 'global'\ndef outer():\n    x = 'enclosing'\n    def inner():\n        x = 'local'\n        print(x)  # local\n    inner()\n    print(x)  # enclosing\nouter()\nprint(x)  # global" },
    ]},
    { name: "Lambda", cards: [
      { method: "Basic lambda", desc: "One-line anonymous function", code: "square = lambda x: x ** 2\nprint(square(5))  # 25\n\nadd = lambda a, b: a + b\nprint(add(3, 4))  # 7" },
      { method: "sorted() key", desc: "Custom sort with lambda", code: "students = [('Ali', 85), ('Sara', 92), ('Bob', 78)]\nstudents.sort(key=lambda s: s[1])\nprint(students)\n# [('Bob', 78), ('Ali', 85), ('Sara', 92)]" },
      { method: "map() with lambda", desc: "Har item pe apply karo", code: "nums = [1, 2, 3, 4]\nsquared = list(map(lambda x: x**2, nums))\nprint(squared)  # [1, 4, 9, 16]" },
      { method: "filter() with lambda", desc: "Condition se filter karo", code: "nums = [1, 2, 3, 4, 5, 6]\nevens = list(filter(lambda x: x%2==0, nums))\nprint(evens)  # [2, 4, 6]" },
      { method: "Lambda limitations", desc: "Sirf ek expression, no statements", code: "# Lambda mein ye NAHI kar sakte:\n# - if-else block (sirf ternary)\n# - loops\n# - multiple lines\n\n# Ternary OK hai:\ncheck = lambda x: 'even' if x%2==0 else 'odd'\nprint(check(4))  # even" },
    ]},
    { name: "Advanced", cards: [
      { method: "Recursion", desc: "Function khud ko call kare", code: "def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(5))  # 120" },
      { method: "Closure", desc: "Outer scope remember karo", code: "def counter():\n    count = 0\n    def increment():\n        nonlocal count\n        count += 1\n        return count\n    return increment\n\nc = counter()\nprint(c())  # 1\nprint(c())  # 2" },
      { method: "Decorator", desc: "Function ko wrap karo", code: "def timer(func):\n    def wrapper(*args):\n        print('Start')\n        result = func(*args)\n        print('End')\n        return result\n    return wrapper\n\n@timer\ndef greet(name):\n    print(f'Hi {name}')\n\ngreet('Ali')\n# Start → Hi Ali → End" },
      { method: "Type hints", desc: "Argument aur return types batao", code: "def add(a: int, b: int) -> int:\n    return a + b\n\ndef greet(name: str) -> str:\n    return f'Hello {name}'\n\n# Hints enforce nahi hote, sirf documentation" },
      { method: "Generator (yield)", desc: "Lazy values generate karo", code: "def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1\n\nfor i in countdown(3):\n    print(i)  # 3, 2, 1" },
    ]},
    { name: "Built-ins", cards: [
      { method: "map(fn, iterable)", desc: "Har item pe function lagao", code: "nums = [1, 2, 3, 4]\nresult = list(map(str, nums))\nprint(result)  # ['1', '2', '3', '4']" },
      { method: "filter(fn, iterable)", desc: "True wale items rakho", code: "nums = [1, 2, 3, 4, 5]\nodds = list(filter(lambda x: x%2!=0, nums))\nprint(odds)  # [1, 3, 5]" },
      { method: "reduce(fn, iterable)", desc: "Sab items ko ek mein combine karo", code: "from functools import reduce\nnums = [1, 2, 3, 4]\ntotal = reduce(lambda a, b: a + b, nums)\nprint(total)  # 10  (1+2=3, 3+3=6, 6+4=10)" },
      { method: "sorted() with key", desc: "Custom sorting", code: "words = ['banana', 'apple', 'cherry']\nresult = sorted(words, key=len)\nprint(result)  # ['apple', 'banana', 'cherry']\n\n# Reverse sort\nresult = sorted(words, key=len, reverse=True)" },
      { method: "any() / all()", desc: "Koi True / Sab True check karo", code: "scores = [85, 90, 78, 92]\nprint(all(s >= 70 for s in scores))  # True\nprint(any(s >= 90 for s in scores))  # True\nprint(all(s >= 80 for s in scores))  # False" },
    ]},
  ]
};
