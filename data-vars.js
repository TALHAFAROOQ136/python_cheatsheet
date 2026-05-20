const VARS_DATA = {
  id: "vars", label: "Variables & Types", emoji: "🧩",
  info: 'Python <strong>dynamically typed</strong> hai — variable ka type declare nahi karna padta. Built-in types: <code>int</code>, <code>float</code>, <code>str</code>, <code>bool</code>, <code>None</code>',
  categories: [
    { name: "Variables", cards: [
      { method: "Assignment", desc: "Variable banao", code: "name = 'Alice'\nage = 25\npi = 3.14" },
      { method: "Multiple assignment", desc: "Ek line mein multiple", code: "a, b, c = 1, 2, 3\nprint(a, b, c)  # 1 2 3\n\nx = y = z = 0  # sab same value" },
      { method: "Swap", desc: "Values swap karo", code: "a, b = 1, 2\na, b = b, a\nprint(a, b)  # 2 1" },
      { method: "Naming rules", desc: "snake_case use karo", code: "# Valid names\nmy_var = 10\n_private = 20\nfirstName = 'Ali'  # camelCase (not preferred)\n\n# CONSTANTS — uppercase\nMAX_SIZE = 100\nPI = 3.14159" },
      { method: "Dynamic typing", desc: "Type change ho sakti hai", code: "x = 10       # int\nprint(type(x))  # <class 'int'>\nx = 'hello'  # ab string!\nprint(type(x))  # <class 'str'>" },
    ]},
    { name: "Numbers", cards: [
      { method: "int", desc: "Integer (whole numbers)", code: "x = 42\ny = -17\nbig = 1_000_000  # underscore for readability\nprint(big)  # 1000000" },
      { method: "float", desc: "Decimal numbers", code: "x = 3.14\ny = -0.001\nz = 1.5e3   # scientific: 1500.0\nprint(z)" },
      { method: "Arithmetic", desc: "Math operators", code: "print(10 + 3)   # 13  (add)\nprint(10 - 3)   # 7   (subtract)\nprint(10 * 3)   # 30  (multiply)\nprint(10 / 3)   # 3.33 (divide)\nprint(10 // 3)  # 3   (floor divide)\nprint(10 % 3)   # 1   (modulo)\nprint(10 ** 3)  # 1000 (power)" },
      { method: "Math functions", desc: "Built-in math", code: "print(abs(-5))      # 5\nprint(round(3.7))   # 4\nprint(round(3.145, 2))  # 3.15\nprint(pow(2, 10))   # 1024\n\nimport math\nprint(math.sqrt(16))  # 4.0" },
      { method: "Bases", desc: "Binary, Hex, Octal", code: "print(0b1010)   # 10 (binary)\nprint(0o17)     # 15 (octal)\nprint(0xff)     # 255 (hex)\nprint(bin(10))  # '0b1010'\nprint(hex(255)) # '0xff'" },
    ]},
    { name: "Boolean", cards: [
      { method: "True / False", desc: "Boolean values", code: "x = True\ny = False\nprint(type(x))  # <class 'bool'>" },
      { method: "Comparison operators", desc: "Compare karo", code: "print(5 == 5)   # True\nprint(5 != 3)   # True\nprint(5 > 3)    # True\nprint(5 <= 5)   # True" },
      { method: "Logical operators", desc: "and, or, not", code: "print(True and False)  # False\nprint(True or False)   # True\nprint(not True)        # False" },
      { method: "Truthy / Falsy", desc: "Kya False jaisa behave karta hai?", code: "# Falsy values:\n# False, 0, 0.0, '', [], {}, set(), None\n\nprint(bool(0))     # False\nprint(bool(''))    # False\nprint(bool([]))    # False\nprint(bool(42))    # True\nprint(bool('hi'))  # True" },
      { method: "Bool as int", desc: "True=1, False=0", code: "print(True + True)   # 2\nprint(True * 10)     # 10\nprint(sum([True, False, True]))  # 2" },
    ]},
    { name: "None", cards: [
      { method: "None value", desc: "Python ka null/nothing", code: "x = None\nprint(x)        # None\nprint(type(x))  # <class 'NoneType'>" },
      { method: "is None check", desc: "None check karo (is use karo)", code: "x = None\nif x is None:\n    print('x is None')\n\n# WRONG: if x == None  ← don't use ==" },
      { method: "Default parameter", desc: "Function mein default None", code: "def greet(name=None):\n    if name is None:\n        print('Hello stranger!')\n    else:\n        print(f'Hello {name}!')" },
    ]},
    { name: "Type Casting", cards: [
      { method: "int()", desc: "Integer mein convert karo", code: "print(int('42'))     # 42\nprint(int(3.99))    # 3 (truncate!)\nprint(int(True))    # 1" },
      { method: "float()", desc: "Float mein convert karo", code: "print(float('3.14'))  # 3.14\nprint(float(42))      # 42.0\nprint(float('inf'))   # inf" },
      { method: "str()", desc: "String mein convert karo", code: "print(str(42))     # '42'\nprint(str(3.14))   # '3.14'\nprint(str(True))   # 'True'" },
      { method: "input() gotcha", desc: "input() hamesha string deta hai!", code: "age = input('Age: ')  # user types 25\nprint(type(age))  # <class 'str'>\n\n# Fix: int() wrap karo\nage = int(input('Age: '))" },
    ]},
    { name: "Type Check", cards: [
      { method: "type()", desc: "Type check karo", code: "print(type(42))       # <class 'int'>\nprint(type('hello'))  # <class 'str'>\nprint(type([1,2]))    # <class 'list'>" },
      { method: "isinstance()", desc: "Type check (inheritance friendly)", code: "print(isinstance(42, int))      # True\nprint(isinstance('hi', str))    # True\nprint(isinstance(True, int))    # True!\n# bool is subclass of int" },
      { method: "Type annotations", desc: "Type hints (optional)", code: "name: str = 'Alice'\nage: int = 25\n\ndef greet(name: str) -> str:\n    return f'Hello {name}'" },
    ]},
  ]
};
