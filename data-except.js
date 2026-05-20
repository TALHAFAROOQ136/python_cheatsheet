const EXCEPT_DATA = {
  id: "except", label: "Exceptions", emoji: "🚨",
  info: '<strong>try-except-else-finally</strong> structure: 🔴 <code>try</code> = risky code, 🟡 <code>except</code> = error handle, 🟢 <code>else</code> = no error, 🔵 <code>finally</code> = hamesha chale!',
  categories: [
    { name: "Basics", cards: [
      { method: "try-except", desc: "Error pakdo aur handle karo", code: "try:\n    x = int('hello')\nexcept ValueError:\n    print('Invalid number!')\n\nprint('Program continues...')" },
      { method: "as e (error object)", desc: "Error ki detail lo", code: "try:\n    x = 1 / 0\nexcept ZeroDivisionError as e:\n    print(f'Error: {e}')\n    print(f'Type: {type(e).__name__}')\n# Error: division by zero\n# Type: ZeroDivisionError" },
      { method: "Bare except (avoid!)", desc: "Sab kuch pakdo — AVOID!", code: "# BAD: sab exceptions pakad leta hai\ntry:\n    x = 1 / 0\nexcept:\n    print('Kuch galat hua')\n\n# BETTER: at least Exception use karo\ntry:\n    x = 1 / 0\nexcept Exception as e:\n    print(f'Error: {e}')" },
      { method: "Flow samjho", desc: "Error ke baad code skip hota hai", code: "try:\n    print('Step 1')     # runs\n    x = 1 / 0           # ERROR here!\n    print('Step 2')     # SKIPPED!\nexcept ZeroDivisionError:\n    print('Caught!')    # runs\n\nprint('After try')      # runs" },
      { method: "Nested try", desc: "Try ke andar try", code: "try:\n    try:\n        x = int('abc')\n    except ValueError:\n        print('Inner caught')\n    y = 1 / 0  # outer try mein\nexcept ZeroDivisionError:\n    print('Outer caught')" },
    ]},
    { name: "Multiple", cards: [
      { method: "Alag blocks", desc: "Har error ka alag handler", code: "try:\n    x = int(input('Number: '))\n    result = 10 / x\nexcept ValueError:\n    print('Invalid input!')\nexcept ZeroDivisionError:\n    print('Cannot divide by 0!')" },
      { method: "Tuple mein group", desc: "Multiple errors ek block mein", code: "try:\n    x = int('abc')\nexcept (ValueError, TypeError) as e:\n    print(f'Input error: {e}')" },
      { method: "Specific pehle!", desc: "Chhota pehle, bada baad mein", code: "# CORRECT order:\ntry:\n    x = int('abc')\nexcept ValueError:       # specific pehle\n    print('Bad value')\nexcept Exception:        # general baad mein\n    print('Other error')\n\n# WRONG: Exception pehle sab pakad lega!" },
    ]},
    { name: "else & finally", cards: [
      { method: "else block", desc: "No error hone pe chale", code: "try:\n    x = int('42')\nexcept ValueError:\n    print('Invalid!')\nelse:\n    print(f'Success! x = {x}')  # runs\n    # else tab chalta hai jab NO error" },
      { method: "finally block", desc: "HAMESHA chale — error ho ya na ho", code: "try:\n    f = open('test.txt')\n    data = f.read()\nexcept FileNotFoundError:\n    print('File not found!')\nfinally:\n    print('Cleanup done')  # HAMESHA\n    # f.close() etc." },
      { method: "Full structure", desc: "try + except + else + finally", code: "try:\n    result = 10 / 2\nexcept ZeroDivisionError:\n    print('Error!')        # skip\nelse:\n    print(f'Result: {result}')  # runs\nfinally:\n    print('Done!')         # hamesha" },
      { method: "with statement", desc: "Auto cleanup (context manager)", code: "# with automatically handles cleanup\nwith open('file.txt', 'r') as f:\n    data = f.read()\n# f.close() automatically called!\n\n# Multiple context managers\nwith open('in.txt') as fin, open('out.txt', 'w') as fout:\n    fout.write(fin.read())" },
    ]},
    { name: "raise", cards: [
      { method: "raise Error", desc: "Khud error uthao", code: "def set_age(age):\n    if age < 0:\n        raise ValueError('Age negative nahi ho sakti!')\n    return age\n\ntry:\n    set_age(-5)\nexcept ValueError as e:\n    print(e)  # Age negative nahi ho sakti!" },
      { method: "raise from", desc: "Original error chain karo", code: "try:\n    x = int('abc')\nexcept ValueError as original:\n    raise RuntimeError('Processing failed') from original\n\n# Shows both errors in traceback:\n# ValueError: invalid literal...\n# RuntimeError: Processing failed" },
      { method: "Re-raise", desc: "Pakdo, kuch karo, phir raise karo", code: "try:\n    x = 1 / 0\nexcept ZeroDivisionError:\n    print('Logging error...')\n    raise  # same error re-raise!\n\n# Log hoga, phir error propagate hoga" },
      { method: "Conditional raise", desc: "Condition pe error", code: "def validate(data):\n    if not data:\n        raise ValueError('Empty data!')\n    if len(data) > 100:\n        raise OverflowError('Too much data!')\n    return data" },
    ]},
    { name: "Custom", cards: [
      { method: "Basic custom error", desc: "Apna error class banao", code: "class AppError(Exception):\n    pass\n\nclass NotFoundError(AppError):\n    pass\n\ntry:\n    raise NotFoundError('User not found')\nexcept NotFoundError as e:\n    print(e)  # User not found" },
      { method: "Extra data", desc: "Error mein data store karo", code: "class ValidationError(Exception):\n    def __init__(self, field, message):\n        self.field = field\n        self.message = message\n        super().__init__(f'{field}: {message}')\n\ntry:\n    raise ValidationError('email', 'Invalid format')\nexcept ValidationError as e:\n    print(e.field)    # email\n    print(e.message)  # Invalid format" },
      { method: "Hierarchy", desc: "Error classes ka tree banao", code: "class AppError(Exception): pass\nclass DatabaseError(AppError): pass\nclass AuthError(AppError): pass\nclass PermissionError(AuthError): pass\n\ntry:\n    raise PermissionError('No access')\nexcept AuthError:  # catches PermissionError too!\n    print('Auth issue')" },
      { method: "__str__ customize", desc: "Error message format karo", code: "class HTTPError(Exception):\n    def __init__(self, code, msg):\n        self.code = code\n        self.msg = msg\n\n    def __str__(self):\n        return f'HTTP {self.code}: {self.msg}'\n\nraise HTTPError(404, 'Not Found')\n# HTTP 404: Not Found" },
    ]},
    { name: "Built-in Errors", cards: [
      { method: "ValueError", desc: "Wrong value, right type", code: "int('hello')    # ValueError\nint('12.5')     # ValueError\nlist.remove(99) # ValueError (not in list)" },
      { method: "TypeError", desc: "Wrong type", code: "'hello' + 5     # TypeError\nlen(42)         # TypeError\nint(None)       # TypeError" },
      { method: "KeyError", desc: "Dict mein key nahi mili", code: "d = {'a': 1}\nd['b']          # KeyError: 'b'\n\n# Fix: .get() use karo\nval = d.get('b', 'default')" },
      { method: "IndexError", desc: "List index out of range", code: "lst = [1, 2, 3]\nlst[5]          # IndexError\nlst[-10]        # IndexError\n\n# Safe: bounds check karo\nif i < len(lst): print(lst[i])" },
      { method: "FileNotFoundError", desc: "File nahi mili", code: "# Handle gracefully:\ntry:\n    with open('missing.txt') as f:\n        data = f.read()\nexcept FileNotFoundError:\n    print('File does not exist!')" },
      { method: "AttributeError", desc: "Object mein attribute nahi", code: "x = 42\nx.append(1)     # AttributeError\n\n# Check pehle:\nif hasattr(x, 'append'):\n    x.append(1)" },
    ]},
    { name: "Best Practices", cards: [
      { method: "Specific exceptions", desc: "Generic Exception avoid karo", code: "# BAD:\ntry:\n    process()\nexcept Exception:\n    pass\n\n# GOOD:\ntry:\n    process()\nexcept ValueError as e:\n    handle_value_error(e)\nexcept KeyError as e:\n    handle_key_error(e)" },
      { method: "EAFP style", desc: "Try karo, fail ho to handle karo", code: "# EAFP (Pythonic!):\ntry:\n    val = d['key']\nexcept KeyError:\n    val = 'default'\n\n# LBYL (less Pythonic):\nif 'key' in d:\n    val = d['key']\nelse:\n    val = 'default'" },
      { method: "Logging errors", desc: "Error log karo, silently fail mat karo", code: "import logging\n\ntry:\n    result = risky_operation()\nexcept Exception as e:\n    logging.error(f'Failed: {e}')\n    raise  # re-raise after logging!" },
      { method: "Silent failure avoid!", desc: "Except mein pass mat karo", code: "# TERRIBLE:\ntry:\n    important_operation()\nexcept Exception:\n    pass  # bug chup jayega!\n\n# BETTER: at least log karo\ntry:\n    important_operation()\nexcept Exception as e:\n    print(f'Warning: {e}')" },
      { method: "Exception Groups (3.11+)", desc: "Multiple errors ek saath", code: "# Python 3.11+\ntry:\n    raise ExceptionGroup('errors', [\n        ValueError('bad value'),\n        TypeError('wrong type')\n    ])\nexcept* ValueError as eg:\n    print(f'Value errors: {eg.exceptions}')\nexcept* TypeError as eg:\n    print(f'Type errors: {eg.exceptions}')" },
    ]},
  ]
};
