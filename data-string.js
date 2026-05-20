const STRING_DATA = {
  id: "string",
  label: "String",
  emoji: "🔤",
  info: 'Strings are <strong>immutable</strong> sequences of characters. All string methods return a <strong>new string</strong> — original nahi badalti!',
  categories: [
    {
      name: "Case",
      cards: [
        { method: ".upper()", desc: "Sab letters uppercase", code: `s = "hello world"\nprint(s.upper())    # HELLO WORLD` },
        { method: ".lower()", desc: "Sab letters lowercase", code: `s = "HELLO World"\nprint(s.lower())    # hello world` },
        { method: ".title()", desc: "Har word ka pehla letter capital", code: `s = "hello world python"\nprint(s.title())    # Hello World Python` },
        { method: ".capitalize()", desc: "Sirf pehla letter capital", code: `s = "hello world"\nprint(s.capitalize())  # Hello world` },
        { method: ".swapcase()", desc: "Upper ↔ Lower swap", code: `s = "Hello World"\nprint(s.swapcase())   # hELLO wORLD` },
        { method: ".casefold()", desc: "Aggressive lowercase (languages ke liye)", code: `s = "Straße"\nprint(s.casefold())   # strasse\nprint(s.lower())     # straße  ← lower() se alag!` },
      ]
    },
    {
      name: "Search",
      cards: [
        { method: ".find(sub)", desc: "Substring ka index dhundho (nahi mila to -1)", code: `s = "hello world"\nprint(s.find("world"))   # 6\nprint(s.find("xyz"))     # -1` },
        { method: ".rfind(sub)", desc: "Right se search karo", code: `s = "hello hello"\nprint(s.rfind("hello"))  # 6  ← last occurrence` },
        { method: ".index(sub)", desc: "find() jaisa par nahi mila to Error", code: `s = "hello world"\nprint(s.index("world"))  # 6\n# s.index("xyz")  ← ValueError!` },
        { method: ".count(sub)", desc: "Substring kitni baar aaya", code: `s = "banana"\nprint(s.count("a"))    # 3\nprint(s.count("na"))   # 2` },
        { method: "in operator", desc: "Check karo substring hai ya nahi", code: `s = "hello world"\nprint("world" in s)      # True\nprint("xyz" not in s)    # True` },
        { method: ".startswith()", desc: "Kya string isse start hoti hai?", code: `s = "hello world"\nprint(s.startswith("hello"))  # True\nprint(s.startswith(("hi","hello")))  # True (tuple)` },
        { method: ".endswith()", desc: "Kya string isse end hoti hai?", code: `f = "photo.jpg"\nprint(f.endswith(".jpg"))  # True\nprint(f.endswith((".jpg",".png")))  # True` },
        { method: "Slicing [start:end]", desc: "String ka part nikalo", code: `s = "Python"\nprint(s[0:3])   # Pyt\nprint(s[2:])    # thon\nprint(s[::-1])  # nohtyP  ← reverse!` },
      ]
    },
    {
      name: "Modify",
      cards: [
        { method: ".replace(old, new)", desc: "Substring replace karo", code: `s = "hello world"\nprint(s.replace("world", "Python"))  # hello Python\nprint(s.replace("l", "L", 1))  # heLlo world (sirf 1)` },
        { method: ".strip()", desc: "Dono taraf se whitespace hatao", code: `s = "  hello  "\nprint(s.strip())    # "hello"\nprint(s.lstrip())   # "hello  "\nprint(s.rstrip())   # "  hello"` },
        { method: ".lstrip() / .rstrip()", desc: "Left ya right se whitespace hatao", code: `s = "###hello###"\nprint(s.lstrip("#"))   # hello###\nprint(s.rstrip("#"))   # ###hello` },
        { method: ".center(width)", desc: "String ko center align karo", code: `s = "hi"\nprint(s.center(10))       # "    hi    "\nprint(s.center(10, "-"))  # "----hi----"` },
        { method: ".ljust() / .rjust()", desc: "Left ya right align karo", code: `s = "hi"\nprint(s.ljust(10, "."))   # "hi........"\nprint(s.rjust(10, "."))   # "........hi"` },
        { method: ".zfill(width)", desc: "Zeros se pad karo (left side)", code: `n = "42"\nprint(n.zfill(5))   # 00042\nprint("-42".zfill(6))  # -00042` },
      ]
    },
    {
      name: "Split/Join",
      cards: [
        { method: ".split(sep)", desc: "String ko list mein todo", code: `s = "hello world python"\nprint(s.split())        # ['hello', 'world', 'python']\nprint(s.split("o"))     # ['hell', ' w', 'rld pyth', 'n']` },
        { method: ".rsplit(sep, maxsplit)", desc: "Right se split karo", code: `s = "a-b-c-d"\nprint(s.rsplit("-", 2))  # ['a-b', 'c', 'd']` },
        { method: ".splitlines()", desc: "Lines mein todo", code: `s = "line1\\nline2\\nline3"\nprint(s.splitlines())  # ['line1', 'line2', 'line3']` },
        { method: "sep.join(list)", desc: "List ko string mein jodo", code: `words = ['Hello', 'World', 'Python']\nprint(" ".join(words))    # Hello World Python\nprint("-".join(words))    # Hello-World-Python` },
        { method: ".partition(sep)", desc: "3 hisson mein todo (before, sep, after)", code: `s = "hello=world"\nprint(s.partition("="))   # ('hello', '=', 'world')\nprint(s.rpartition("="))  # ('hello', '=', 'world')` },
      ]
    },
    {
      name: "Check",
      cards: [
        { method: ".isalpha()", desc: "Kya sab letters hain?", code: `print("hello".isalpha())    # True\nprint("hello1".isalpha())   # False` },
        { method: ".isdigit()", desc: "Kya sab digits hain?", code: `print("123".isdigit())   # True\nprint("12.3".isdigit())  # False` },
        { method: ".isalnum()", desc: "Kya sab letters ya digits hain?", code: `print("hello123".isalnum())  # True\nprint("hello 123".isalnum()) # False (space!)` },
        { method: ".isspace()", desc: "Kya sab whitespace hai?", code: `print("   ".isspace())     # True\nprint("  a ".isspace())    # False` },
        { method: ".isupper() / .islower()", desc: "Case check karo", code: `print("HELLO".isupper())   # True\nprint("hello".islower())   # True\nprint("Hello".isupper())   # False` },
        { method: ".isnumeric()", desc: "Numeric characters check (unicode bhi)", code: `print("½".isnumeric())    # True\nprint("½".isdigit())      # False  ← difference!` },
      ]
    },
    {
      name: "Formatting",
      cards: [
        { method: "f-strings (f\"...\")", desc: "Modern formatting — sabse best!", code: `name = "Python"\nversion = 3.12\nprint(f"{name} v{version}")      # Python v3.12\nprint(f"{10 * 2 = }")            # 10 * 2 = 20\nprint(f"{name:>10}")             # "    Python"` },
        { method: ".format()", desc: "Classic formatting method", code: `print("{} is {}".format("Python", "great"))\n# Python is great\nprint("{1} {0}".format("World", "Hello"))\n# Hello World\nprint("{name}!".format(name="Hi"))  # Hi!` },
        { method: "% formatting", desc: "Old style (C jaisi)", code: `name = "World"\nage = 25\nprint("Hello %s, age %d" % (name, age))\n# Hello World, age 25` },
        { method: "f-string number formatting", desc: "Numbers ko format karo", code: `pi = 3.14159\nprint(f"{pi:.2f}")          # 3.14\nprint(f"{1000000:,}")       # 1,000,000\nprint(f"{0.85:.1%}")        # 85.0%\nprint(f"{255:#x}")          # 0xff` },
        { method: "String multiplication", desc: "String repeat karo", code: `print("ha" * 3)        # hahaha\nprint("-" * 30)        # ------------------------------` },
        { method: "Multi-line strings", desc: "Triple quotes se multi-line", code: `msg = """Hello\nWorld\nPython"""\nprint(msg)\n# Hello\n# World\n# Python` },
      ]
    }
  ]
};
