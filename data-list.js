const LIST_DATA = {
  id: "list", label: "List", emoji: "📋",
  info: 'Lists are <strong>mutable</strong> ordered sequences. <code>[]</code> se banate hain.',
  categories: [
    { name: "Add", cards: [
      { method: ".append(item)", desc: "End mein add karo", code: "fruits = ['apple', 'banana']\nfruits.append('cherry')\nprint(fruits)  # ['apple', 'banana', 'cherry']" },
      { method: ".insert(i, item)", desc: "Position pe add karo", code: "fruits = ['apple', 'cherry']\nfruits.insert(1, 'banana')\nprint(fruits)  # ['apple', 'banana', 'cherry']" },
      { method: ".extend(iterable)", desc: "Doosri list items add karo", code: "a = [1, 2]\na.extend([3, 4])\nprint(a)  # [1, 2, 3, 4]" },
      { method: "+ operator", desc: "Do lists jodo", code: "c = [1, 2] + [3, 4]\nprint(c)  # [1, 2, 3, 4]" },
      { method: "* operator", desc: "List repeat karo", code: "zeros = [0] * 5\nprint(zeros)  # [0, 0, 0, 0, 0]" },
    ]},
    { name: "Remove", cards: [
      { method: ".remove(item)", desc: "Pehla matching item hatao", code: "fruits = ['apple', 'banana', 'apple']\nfruits.remove('apple')\nprint(fruits)  # ['banana', 'apple']" },
      { method: ".pop(index)", desc: "Index se nikalo aur return karo", code: "fruits = ['apple', 'banana', 'cherry']\nremoved = fruits.pop(1)\nprint(removed)  # banana" },
      { method: "del list[i]", desc: "Index ya slice se delete", code: "nums = [10, 20, 30, 40]\ndel nums[1]\nprint(nums)  # [10, 30, 40]" },
      { method: ".clear()", desc: "Saari list khali karo", code: "fruits = ['apple', 'banana']\nfruits.clear()\nprint(fruits)  # []" },
      { method: "Comprehension filter", desc: "Condition se filter karo", code: "nums = [1, 2, 3, 4, 5, 6]\nevens = [x for x in nums if x % 2 == 0]\nprint(evens)  # [2, 4, 6]" },
    ]},
    { name: "Search", cards: [
      { method: ".index(item)", desc: "Item ka index dhundho", code: "fruits = ['apple', 'banana', 'cherry']\nprint(fruits.index('banana'))  # 1" },
      { method: ".count(item)", desc: "Item kitni baar hai", code: "nums = [1, 2, 2, 3, 2]\nprint(nums.count(2))  # 3" },
      { method: "in operator", desc: "Item exist karta hai?", code: "print('apple' in ['apple', 'banana'])  # True\nprint('grape' not in ['apple'])  # True" },
      { method: "min() / max() / sum()", desc: "Min, max, total", code: "nums = [5, 2, 8, 1, 9]\nprint(min(nums), max(nums), sum(nums))\n# 1 9 25" },
    ]},
    { name: "Order", cards: [
      { method: ".sort()", desc: "In-place sort karo", code: "nums = [3, 1, 4, 1, 5]\nnums.sort()\nprint(nums)  # [1, 1, 3, 4, 5]\nnums.sort(reverse=True)\nprint(nums)  # [5, 4, 3, 1, 1]" },
      { method: "sorted(list)", desc: "Naya sorted list banao", code: "nums = [3, 1, 4, 1, 5]\nresult = sorted(nums)\nprint(result)  # [1, 1, 3, 4, 5]\nprint(nums)    # original same!" },
      { method: ".sort(key=...)", desc: "Custom sort key", code: "words = ['banana', 'apple', 'cherry']\nwords.sort(key=len)\nprint(words)  # ['apple', 'banana', 'cherry']" },
      { method: ".reverse()", desc: "List ulta karo (in-place)", code: "nums = [1, 2, 3]\nnums.reverse()\nprint(nums)  # [3, 2, 1]" },
    ]},
    { name: "Slice/Copy", cards: [
      { method: "list[start:end]", desc: "Sublist nikalo", code: "nums = [10, 20, 30, 40, 50]\nprint(nums[1:4])  # [20, 30, 40]\nprint(nums[:3])   # [10, 20, 30]" },
      { method: "list[::step]", desc: "Step slicing", code: "nums = list(range(10))\nprint(nums[::2])   # [0, 2, 4, 6, 8]\nprint(nums[::-1])  # reverse!" },
      { method: ".copy()", desc: "Shallow copy banao", code: "original = [1, 2, 3]\ncopy = original.copy()\ncopy.append(4)\nprint(original)  # [1, 2, 3] safe!" },
      { method: "Deep copy", desc: "Nested list ka deep copy", code: "import copy\norig = [[1, 2], [3, 4]]\ndeep = copy.deepcopy(orig)\ndeep[0][0] = 99\nprint(orig)  # [[1, 2], [3, 4]] safe!" },
    ]},
    { name: "Loop", cards: [
      { method: "for item in list", desc: "Simple loop", code: "for fruit in ['apple', 'banana']:\n    print(fruit)" },
      { method: "enumerate()", desc: "Index ke saath loop", code: "for i, fruit in enumerate(['apple', 'banana']):\n    print(f'{i}: {fruit}')" },
      { method: "zip()", desc: "Do lists saath loop karo", code: "names = ['Alice', 'Bob']\nscores = [95, 87]\nfor n, s in zip(names, scores):\n    print(f'{n}: {s}')" },
      { method: "List comprehension", desc: "Ek line mein list banao", code: "squares = [x**2 for x in range(6)]\nprint(squares)  # [0, 1, 4, 9, 16, 25]" },
      { method: "map() / filter()", desc: "Function apply / filter", code: "doubled = list(map(lambda x: x*2, [1,2,3]))\nprint(doubled)  # [2, 4, 6]\nbig = list(filter(lambda x: x>2, [1,2,3,4]))\nprint(big)  # [3, 4]" },
    ]},
    { name: "Check", cards: [
      { method: "any() / all()", desc: "Koi True / Sab True?", code: "print(any([0, 1, 2]))  # True\nprint(all([0, 1, 2]))  # False\nprint(all([1, 2, 3]))  # True" },
      { method: "Nested lists (2D)", desc: "List ke andar list", code: "matrix = [[1,2,3],[4,5,6],[7,8,9]]\nprint(matrix[1][2])  # 6\nflat = [x for row in matrix for x in row]" },
      { method: "Empty list check", desc: "Khali hai ya nahi", code: "mylist = []\nif not mylist:\n    print('List is empty')" },
    ]},
  ]
};
