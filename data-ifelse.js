const IFELSE_DATA = {
  id: "ifelse", label: "If-Else", emoji: "🔀",
  info: 'Python mein <strong>indentation</strong> se blocks define hote hain — curly braces nahi! <code>if</code>, <code>elif</code>, <code>else</code> se conditions check karo.',
  categories: [
    { name: "Basics", cards: [
      { method: "if statement", desc: "Simple condition check", code: "age = 18\nif age >= 18:\n    print('Adult hai!')\n# Adult hai!" },
      { method: "if-else", desc: "Do options mein se ek", code: "age = 15\nif age >= 18:\n    print('Adult')\nelse:\n    print('Minor')\n# Minor" },
      { method: "if-elif-else", desc: "Multiple conditions check karo", code: "marks = 75\nif marks >= 90:\n    print('A grade')\nelif marks >= 80:\n    print('B grade')\nelif marks >= 70:\n    print('C grade')\nelse:\n    print('Fail')\n# C grade" },
      { method: "One-liner if", desc: "Short condition ek line mein", code: "x = 10\nif x > 5: print('Bada hai!')\n# Bada hai!" },
      { method: "Indentation rule", desc: "4 spaces zaroori hai!", code: "x = 10\nif x > 5:\n    print('Yes')    # 4 spaces indent\n    print('Sure')   # same level\nprint('Outside')    # if ke bahar" },
    ]},
    { name: "Operators", cards: [
      { method: "== != > < >= <=", desc: "Comparison operators", code: "x = 10\nprint(x == 10)   # True\nprint(x != 5)    # True\nprint(x > 5)     # True\nprint(x <= 10)   # True" },
      { method: "and / or / not", desc: "Logical operators", code: "age = 25\nsalary = 50000\n\nif age > 18 and salary > 30000:\n    print('Loan approved!')\n\nif age < 18 or salary < 10000:\n    print('Rejected')\n\nif not age < 18:\n    print('Adult hai')" },
      { method: "in / not in", desc: "Membership check", code: "fruits = ['apple', 'banana', 'mango']\n\nif 'apple' in fruits:\n    print('Apple mil gaya!')\n\nif 'grape' not in fruits:\n    print('Grape nahi hai')" },
      { method: "is / is not", desc: "Identity check (same object?)", code: "x = None\nif x is None:\n    print('x is None')\n\ny = [1, 2]\nz = y\nprint(y is z)      # True (same object)\nprint(y is not z)  # False" },
      { method: "Chained comparison", desc: "Multiple compare ek saath", code: "x = 15\nif 10 < x < 20:\n    print('Range mein hai!')\n\nage = 25\nif 18 <= age <= 60:\n    print('Working age')" },
    ]},
    { name: "Truthy/Falsy", cards: [
      { method: "Falsy values", desc: "Ye sab False mane jaate hain", code: "# Sab falsy values:\n# False, 0, 0.0, '', [], {}, set(), None, ()\n\nif not 0:\n    print('0 is falsy')      # prints\nif not '':\n    print('empty str falsy')  # prints\nif not []:\n    print('empty list falsy') # prints" },
      { method: "Truthy values", desc: "Baaki sab True hai", code: "if 42:\n    print('Non-zero is truthy')\nif 'hello':\n    print('Non-empty str truthy')\nif [1, 2]:\n    print('Non-empty list truthy')" },
      { method: "Empty check", desc: "Pythonic tarika", code: "mylist = []\n\n# Pythonic (best!)\nif not mylist:\n    print('List khali hai')\n\n# Non-Pythonic (avoid)\nif len(mylist) == 0:\n    print('Khali hai')" },
      { method: "or se default value", desc: "Falsy ho to default lo", code: "name = ''\nusername = name or 'Guest'\nprint(username)  # Guest\n\ncount = 0\nresult = count or 10\nprint(result)  # 10" },
    ]},
    { name: "Ternary", cards: [
      { method: "Ternary expression", desc: "Ek line mein if-else", code: "age = 20\nstatus = 'Adult' if age >= 18 else 'Minor'\nprint(status)  # Adult" },
      { method: "List mein ternary", desc: "List comprehension ke saath", code: "nums = [1, 2, 3, 4, 5]\nlabels = ['even' if x%2==0 else 'odd' for x in nums]\nprint(labels)\n# ['odd', 'even', 'odd', 'even', 'odd']" },
      { method: "Nested ternary", desc: "Chain karo (but avoid!)", code: "marks = 85\ngrade = 'A' if marks>=90 else 'B' if marks>=80 else 'C'\nprint(grade)  # B\n\n# Better: use if-elif for readability!" },
      { method: "Function call mein", desc: "Argument mein use karo", code: "x = -5\nprint(abs(x) if x < 0 else x)  # 5\n\nresult = max(a, b) if a and b else 0" },
    ]},
    { name: "Nested", cards: [
      { method: "Nested if", desc: "If ke andar if", code: "age = 25\nhas_license = True\n\nif age >= 18:\n    if has_license:\n        print('Drive kar sakte ho!')\n    else:\n        print('License banwao')\nelse:\n    print('Abhi chote ho')" },
      { method: "Flatten with and", desc: "Nested avoid karo", code: "# Nested (avoid):\nif age >= 18:\n    if has_license:\n        print('OK')\n\n# Flat (better!):\nif age >= 18 and has_license:\n    print('OK')" },
      { method: "Early return", desc: "Guard clause pattern", code: "def process(user):\n    if user is None:\n        return 'No user'\n    if not user.active:\n        return 'Inactive'\n    if user.age < 18:\n        return 'Too young'\n    return 'Welcome!'" },
    ]},
    { name: "match-case", cards: [
      { method: "Basic match", desc: "Python 3.10+ switch-case", code: "status = 404\nmatch status:\n    case 200:\n        print('OK')\n    case 404:\n        print('Not Found')\n    case 500:\n        print('Server Error')\n    case _:\n        print('Unknown')" },
      { method: "OR patterns |", desc: "Multiple values match karo", code: "day = 'Saturday'\nmatch day:\n    case 'Saturday' | 'Sunday':\n        print('Weekend!')\n    case _:\n        print('Weekday')" },
      { method: "Guard condition", desc: "if ke saath match", code: "age = 15\nmatch age:\n    case n if n < 13:\n        print('Child')\n    case n if n < 20:\n        print('Teen')\n    case _:\n        print('Adult')" },
      { method: "Tuple matching", desc: "Tuple values match karo", code: "point = (0, 5)\nmatch point:\n    case (0, 0):\n        print('Origin')\n    case (0, y):\n        print(f'Y-axis: {y}')\n    case (x, 0):\n        print(f'X-axis: {x}')\n    case (x, y):\n        print(f'Point: {x},{y}')" },
    ]},
    { name: "Best Practices", cards: [
      { method: "Dict dispatch", desc: "if-elif ke bajaye dict use karo", code: "def add(a, b): return a + b\ndef sub(a, b): return a - b\n\nops = {'+': add, '-': sub}\nresult = ops['+'](10, 5)\nprint(result)  # 15" },
      { method: "Guard clauses", desc: "Error cases pehle handle karo", code: "def divide(a, b):\n    if b == 0:\n        return 'Cannot divide by 0'\n    return a / b" },
      { method: "all() / any()", desc: "Multiple conditions check karo", code: "scores = [85, 90, 78, 92]\n\nif all(s >= 70 for s in scores):\n    print('Sab pass!')  # prints\n\nif any(s >= 90 for s in scores):\n    print('Koi topper hai!')  # prints" },
      { method: "Store condition", desc: "Readable variable mein rakho", code: "age = 25\nhas_id = True\nis_vip = False\n\nis_eligible = age >= 18 and has_id\ncan_skip_line = is_vip or is_eligible\n\nif can_skip_line:\n    print('Aaja andar!')" },
    ]},
  ]
};
