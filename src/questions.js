export const topics = [
  'Python Basics',
  'DSA',
  'OOP',
  'Python Advanced',
  'Data Handling',
  'Backend Logic',
]

export const levels = ['Easy', 'Medium', 'Hard']

const topicPrefixes = {
  'Python Basics': 'python-basics',
  DSA: 'dsa',
  OOP: 'oop',
  'Python Advanced': 'python-advanced',
  'Data Handling': 'data-handling',
  'Backend Logic': 'backend-logic',
}

function question(topic, level, slug, title, description, signature, sampleInput, sampleOutput, tests, starterCode) {
  const functionName = signature.match(/^def\s+([A-Za-z_]\w*)\(/)?.[1]
  if (!functionName) throw new Error(`Invalid question signature: ${signature}`)

  return {
    id: `${topicPrefixes[topic]}-${level.toLowerCase()}-${slug}`,
    topic,
    level,
    title,
    description,
    signature,
    functionName,
    starterCode: starterCode ?? `${signature}\n    pass\n`,
    sampleInput,
    sampleOutput,
    tests: tests.map(([args, expected]) => ({ args, expected })),
  }
}

export const questions = [
  question('Python Basics', 'Easy', '01-sum-even', 'Sum Even Numbers', 'Return the sum of all even integers in the list.', 'def sum_even_numbers(numbers):', 'sum_even_numbers([1, 2, 4])', '6', [
    [[[1, 2, 4]], 6], [[[]], 0], [[[1, 3]], 0], [[[-2, 3, 6]], 4],
  ]),
  question('Python Basics', 'Easy', '02-count-words', 'Count Words', 'Count whitespace-separated words in a string.', 'def count_words(text):', "count_words('one two three')", '3', [
    [['one two three'], 3], [[''], 0], [['   '], 0], [['two  words\nhere'], 3],
  ]),
  question('Python Basics', 'Easy', '03-unique-order', 'Keep First Occurrences', 'Return a list with duplicates removed while preserving the original order.', 'def unique_in_order(values):', 'unique_in_order([3, 1, 3, 2])', '[3, 1, 2]', [
    [[[3, 1, 3, 2]], [3, 1, 2]], [[[]], []], [[[1, 1, 1]], [1]], [[[2, 3, 2, 1]], [2, 3, 1]],
  ]),
  question('Python Basics', 'Easy', '04-merge-dicts', 'Merge Dictionaries', 'Merge two dictionaries; values from the second dictionary replace matching keys.', 'def merge_dicts(first, second):', "merge_dicts({'a': 1}, {'b': 2})", "{'a': 1, 'b': 2}", [
    [[{'a': 1}, {'b': 2}], {'a': 1, 'b': 2}], [[{}, {}], {}], [[{'x': 1}, {'x': 5}], {'x': 5}], [[{'a': 1, 'b': 2}, {'b': 3, 'c': 4}], {'a': 1, 'b': 3, 'c': 4}],
  ]),
  question('Python Basics', 'Easy', '05-rotate-left', 'Rotate a List Left', 'Rotate a list left by steps positions. Empty lists stay empty.', 'def rotate_left(items, steps):', 'rotate_left([1, 2, 3, 4], 1)', '[2, 3, 4, 1]', [
    [[[1, 2, 3, 4], 1], [2, 3, 4, 1]], [[[], 3], []], [[[1], 99], [1]], [[[1, 2, 3], -1], [3, 1, 2]],
  ]),
  question('Python Basics', 'Medium', '01-group-parity', 'Group by Parity', "Return even and odd numbers in a dictionary, preserving their order in keys 'even' and 'odd'.", 'def group_by_parity(numbers):', 'group_by_parity([1, 2, 3, 4])', "{'even': [2, 4], 'odd': [1, 3]}", [
    [[[1, 2, 3, 4]], {'even': [2, 4], 'odd': [1, 3]}], [[[]], {'even': [], 'odd': []}], [[[2, 4]], {'even': [2, 4], 'odd': []}], [[[-3, 0, 5]], {'even': [0], 'odd': [-3, 5]}],
  ]),
  question('Python Basics', 'Medium', '02-longest-word', 'Longest Word', 'Return the first longest word. Return an empty string when the list is empty.', 'def longest_word(words):', "longest_word(['cat', 'elephant', 'dog'])", "'elephant'", [
    [[['cat', 'elephant', 'dog']], 'elephant'], [[[]], ''], [[['sun', 'moon']], 'sun'], [[['a', 'abcd', 'xyz']], 'abcd'],
  ]),
  question('Python Basics', 'Medium', '03-flatten-once', 'Flatten One Level', 'Flatten a list of lists by exactly one level.', 'def flatten_once(nested):', 'flatten_once([[1, 2], [3]])', '[1, 2, 3]', [
    [[[[1, 2], [3]]], [1, 2, 3]], [[[]], []], [[[[1], [], [2, 3]]], [1, 2, 3]], [[[[[1]], [[2]]]], [[1], [2]]],
  ]),
  question('Python Basics', 'Medium', '04-count-characters', 'Count Characters', 'Return a dictionary with the count of every character, including spaces.', 'def count_characters(text):', "count_characters('aba')", "{'a': 2, 'b': 1}", [
    [['aba'], {'a': 2, 'b': 1}], [[''], {}], [['aaa'], {'a': 3}], [['a A'], {'a': 1, ' ': 1, 'A': 1}],
  ]),
  question('Python Basics', 'Medium', '05-common-values', 'Common Values', 'Return the sorted unique values found in both lists.', 'def common_values(first, second):', 'common_values([3, 1, 3], [2, 3, 1])', '[1, 3]', [
    [[[3, 1, 3], [2, 3, 1]], [1, 3]], [[[], [1]], []], [[[1, 2], [3, 4]], []], [[[2, 2, 1], [2]], [2]],
  ]),
  question('Python Basics', 'Hard', '01-first-unique-char', 'First Unique Character', 'Return the first character that occurs once, or None if there is no such character.', 'def first_unique_character(text):', "first_unique_character('swiss')", "'w'", [
    [['swiss'], 'w'], [['aabb'], null], [[''], null], [['aabc'], 'c'],
  ]),
  question('Python Basics', 'Hard', '02-increasing-run', 'Longest Increasing Run', 'Return the length of the longest strictly increasing contiguous run.', 'def longest_increasing_run(numbers):', 'longest_increasing_run([1, 2, 2, 3])', '2', [
    [[[]], 0], [[[1]], 1], [[[1, 2, 2, 3]], 2], [[[5, 4, 3]], 1],
  ]),
  question('Python Basics', 'Hard', '03-max-subarray', 'Maximum Subarray Sum', 'Return the largest sum of a contiguous subarray. Return 0 for an empty list.', 'def max_subarray_sum(numbers):', 'max_subarray_sum([1, -2, 3, 4, -1])', '7', [
    [[[1, -2, 3, 4, -1]], 7], [[[]], 0], [[[-5, -2, -9]], -2], [[[2, 3, -2, 4]], 7],
  ]),
  question('Python Basics', 'Hard', '04-compress-runs', 'Compress Character Runs', 'Encode each consecutive character run as the character followed by its count.', 'def compress_runs(text):', "compress_runs('aaabb')", "'a3b2'", [
    [['aaabb'], 'a3b2'], [[''], ''], [['a'], 'a1'], [['aabccccc'], 'a2b1c5'],
  ]),
  question('Python Basics', 'Hard', '05-balanced-parentheses', 'Balanced Parentheses', 'Return whether parentheses are balanced. Ignore characters other than parentheses.', 'def has_balanced_parentheses(text):', "has_balanced_parentheses('(()())')", 'True', [
    [['(()())'], true], [[''], true], [['a(b)c'], true], [['())'], false],
  ]),

  question('DSA', 'Easy', '01-two-sum', 'Two Sum Indices', 'Return the first pair of distinct indices whose values add to target, or an empty list.', 'def two_sum_indices(numbers, target):', 'two_sum_indices([2, 7, 11], 9)', '[0, 1]', [
    [[[2, 7, 11], 9], [0, 1]], [[[3, 3], 6], [0, 1]], [[[1, 2, 3], 7], []], [[[-3, 4, 3, 90], 0], [0, 2]],
  ]),
  question('DSA', 'Easy', '02-binary-search', 'Binary Search', 'Return the index of target in a sorted list, or -1 if it is absent.', 'def binary_search(numbers, target):', 'binary_search([1, 3, 5, 7], 5)', '2', [
    [[[1, 3, 5, 7], 5], 2], [[[], 4], -1], [[[2], 2], 0], [[[1, 3, 5], 4], -1],
  ]),
  question('DSA', 'Easy', '03-palindrome', 'Palindrome Check', 'Check whether text is a palindrome, ignoring case and non-alphanumeric characters.', 'def is_palindrome(text):', "is_palindrome('Race car')", 'True', [
    [['Race car'], true], [[''], true], [['OpenAI'], false], [['A man, a plan, a canal: Panama!'], true],
  ]),
  question('DSA', 'Easy', '04-valid-brackets', 'Valid Brackets', 'Check matching (), [] and {} brackets. Ignore non-bracket characters.', 'def valid_brackets(text):', "valid_brackets('([]{})')", 'True', [
    [['([]{})'], true], [[''], true], [['(]'], false], [['a(b)c'], true],
  ]),
  question('DSA', 'Easy', '05-sorted-unique', 'Sorted Unique Values', 'Return the unique integers in ascending order.', 'def sorted_unique(numbers):', 'sorted_unique([3, 1, 3, 2])', '[1, 2, 3]', [
    [[[3, 1, 3, 2]], [1, 2, 3]], [[[]], []], [[[4, 4]], [4]], [[[-2, 0, -2, 1]], [-2, 0, 1]],
  ]),
  question('DSA', 'Medium', '01-top-k-frequent', 'Top K Frequent', 'Return the k most frequent integers, breaking frequency ties by smaller value first.', 'def top_k_frequent(numbers, k):', 'top_k_frequent([1, 1, 2, 3], 2)', '[1, 2]', [
    [[[1, 1, 2, 3], 2], [1, 2]], [[[], 1], []], [[[4, 4, 2, 2, 3], 2], [2, 4]], [[[5, 5, 5], 5], [5]],
  ]),
  question('DSA', 'Medium', '02-merge-intervals', 'Merge Intervals', 'Merge overlapping intervals. Intervals that share an endpoint also merge.', 'def merge_intervals(intervals):', 'merge_intervals([[1, 3], [3, 5]])', '[[1, 5]]', [
    [[[[1, 3], [3, 5]]], [[1, 5]]], [[[]], []], [[[[1, 2]]], [[1, 2]]], [[[[5, 7], [1, 4], [3, 6]]], [[1, 7]]],
  ]),
  question('DSA', 'Medium', '03-evaluate-postfix', 'Evaluate Postfix Expression', 'Evaluate a valid postfix expression containing integers and +, -, *, / operators.', 'def evaluate_postfix(tokens):', "evaluate_postfix(['2', '3', '*'])", '6', [
    [[['2', '3', '+']], 5], [[['8', '2', '/']], 4], [[['5', '2', '-']], 3], [[['3', '4', '+', '2', '*']], 14],
  ]),
  question('DSA', 'Medium', '04-reverse-linked-list', 'Reverse a Linked List', 'Build a singly linked list from values, reverse its pointers, and return the reversed values.', 'def reverse_linked_list(values):', 'reverse_linked_list([1, 2, 3])', '[3, 2, 1]', [
    [[[1, 2, 3]], [3, 2, 1]], [[[]], []], [[[7]], [7]], [[[2, 2, 1]], [1, 2, 2]],
  ], `class Node:\n    def __init__(self, value, next_node=None):\n        self.value = value\n        self.next = next_node\n\ndef reverse_linked_list(values):\n    # Build and reverse the linked nodes\n    pass\n`),
  question('DSA', 'Medium', '05-inorder-traversal', 'Binary Tree Inorder', 'Return an inorder traversal of a tree encoded as [value, left, right], with None for missing nodes.', 'def inorder_traversal(tree):', 'inorder_traversal([1, [2, None, None], [3, None, None]])', '[2, 1, 3]', [
    [[[1, [2, null, null], [3, null, null]]], [2, 1, 3]], [[null], []], [[[1, null, null]], [1]], [[[4, [2, [1, null, null], null], [6, null, null]]], [1, 2, 4, 6]],
  ]),
  question('DSA', 'Hard', '01-three-sum', 'Three Sum', 'Return unique triplets that sum to zero. Each triplet and the result should be sorted.', 'def three_sum(numbers):', 'three_sum([-1, 0, 1, 2, -1])', '[[-1, -1, 2], [-1, 0, 1]]', [
    [[[-1, 0, 1, 2, -1]], [[-1, -1, 2], [-1, 0, 1]]], [[[]], []], [[[0, 0, 0]], [[0, 0, 0]]], [[[1, 2, 3]], []],
  ]),
  question('DSA', 'Hard', '02-shortest-grid-path', 'Shortest Grid Path', 'Find the shortest 4-directional path from top-left to bottom-right. 0 is open, 1 is blocked; return -1 if unreachable.', 'def shortest_grid_path(grid):', 'shortest_grid_path([[0, 0], [1, 0]])', '2', [
    [[[[0, 0], [1, 0]]], 2], [[[]], -1], [[[[0]]], 0], [[[[0, 1], [1, 0]]], -1],
  ]),
  question('DSA', 'Hard', '03-merge-k-lists', 'Merge Sorted Lists', 'Merge several sorted integer lists into one sorted list.', 'def merge_sorted_lists(lists):', 'merge_sorted_lists([[1, 4], [2, 3]])', '[1, 2, 3, 4]', [
    [[[[1, 4], [2, 3]]], [1, 2, 3, 4]], [[[]], []], [[[[1], [], [0, 2]]], [0, 1, 2]], [[[[2, 2], [2]]], [2, 2, 2]],
  ]),
  question('DSA', 'Hard', '04-count-islands', 'Count Islands', 'Count connected groups of 1s in a grid using up, down, left and right neighbors.', 'def count_islands(grid):', 'count_islands([[1, 0, 1], [0, 1, 0]])', '3', [
    [[[[1, 0, 1], [0, 1, 0]]], 3], [[[]], 0], [[[[0, 0], [0, 0]]], 0], [[[[1, 1], [0, 1]]], 1],
  ]),
  question('DSA', 'Hard', '05-coin-change', 'Minimum Coin Change', 'Return the fewest coins needed to make amount, or -1 if it is impossible. Amount zero needs zero coins.', 'def coin_change(coins, amount):', 'coin_change([1, 2, 5], 11)', '3', [
    [[[1, 2, 5], 11], 3], [[[2], 3], -1], [[[1], 0], 0], [[[2, 3], 7], 3],
  ]),

  question('OOP', 'Easy', '01-rectangle-area', 'Rectangle Class', 'Create a Rectangle class with an area method and return the area.', 'def rectangle_area(width, height):', 'rectangle_area(3, 4)', '12', [
    [[3, 4], 12], [[0, 5], 0], [[2, 2], 4], [[-2, 3], -6],
  ], `class Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n\n    def area(self):\n        pass\n\ndef rectangle_area(width, height):\n    return Rectangle(width, height).area()\n`),
  question('OOP', 'Easy', '02-student-average', 'Student Average', 'Use a Student class that stores grades and returns their average, or 0 for no grades.', 'def student_average(name, grades):', "student_average('Ava', [80, 100])", '90', [
    [['Ava', [80, 100]], 90], [['Bo', []], 0], [['Cy', [75]], 75], [['Dee', [0, 10, 20]], 10],
  ], `class Student:\n    def __init__(self, name, grades):\n        self.name = name\n        self._grades = grades\n\n    def average(self):\n        pass\n\ndef student_average(name, grades):\n    return Student(name, grades).average()\n`),
  question('OOP', 'Easy', '03-greeter-class', 'Greeter Class', 'Create a Greeter class with a greet method that returns a greeting for its name.', 'def greet_person(name):', "greet_person('Mina')", "'Hello, Mina!'", [
    [['Mina'], 'Hello, Mina!'], [[''], 'Hello, !'], [['Ada Lovelace'], 'Hello, Ada Lovelace!'], [['7'], 'Hello, 7!'],
  ], `class Greeter:\n    def __init__(self, name):\n        self.name = name\n\n    def greet(self):\n        pass\n\ndef greet_person(name):\n    return Greeter(name).greet()\n`),
  question('OOP', 'Easy', '04-point-distance', 'Point Distance Squared', 'Create Point objects and return their squared Euclidean distance.', 'def point_distance_squared(x1, y1, x2, y2):', 'point_distance_squared(0, 0, 3, 4)', '25', [
    [[0, 0, 3, 4], 25], [[1, 1, 1, 1], 0], [[-1, 0, 2, 0], 9], [[0, 0, 0, 5], 25],
  ], `class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def distance_squared(self, other):\n        pass\n\ndef point_distance_squared(x1, y1, x2, y2):\n    return Point(x1, y1).distance_squared(Point(x2, y2))\n`),
  question('OOP', 'Easy', '05-cart-total', 'Shopping Cart Total', 'Use a Cart class to add [price, quantity] items and return the total.', 'def cart_total(items):', 'cart_total([[2, 3], [1.5, 2]])', '9.0', [
    [[[[2, 3], [1.5, 2]]], 9], [[[]], 0], [[[[4, 1]]], 4], [[[[0.5, 4], [2, 0]]], 2],
  ], `class Cart:\n    def __init__(self):\n        self.items = []\n\n    def add(self, price, quantity):\n        pass\n\n    def total(self):\n        pass\n\ndef cart_total(items):\n    cart = Cart()\n    for price, quantity in items:\n        cart.add(price, quantity)\n    return cart.total()\n`),
  question('OOP', 'Medium', '01-animal-inheritance', 'Animal Inheritance', 'Use Dog and Cat subclasses of Animal to return sounds for a list of animal names.', 'def animal_sounds(animals):', "animal_sounds(['dog', 'cat'])", "['woof', 'meow']", [
    [[['dog', 'cat']], ['woof', 'meow']], [[[]], []], [[['cat']], ['meow']], [[['dog', 'dog']], ['woof', 'woof']],
  ], `class Animal:\n    def sound(self):\n        return ''\n\nclass Dog(Animal):\n    pass\n\nclass Cat(Animal):\n    pass\n\ndef animal_sounds(animals):\n    sounds = {'dog': Dog, 'cat': Cat}\n    return [sounds[name]().sound() for name in animals]\n`),
  question('OOP', 'Medium', '02-account-encapsulation', 'Encapsulated Account', 'Use an Account with a private balance. Withdrawals larger than the balance are ignored.', 'def account_balance(actions):', "account_balance([['deposit', 10], ['withdraw', 3]])", '7', [
    [[[['deposit', 10], ['withdraw', 3]]], 7], [[[]], 0], [[[['withdraw', 5]]], 0], [[[['deposit', 4], ['withdraw', 9], ['deposit', 2]]], 6],
  ], `class Account:\n    def __init__(self):\n        self.__balance = 0\n\n    def deposit(self, amount):\n        pass\n\n    def withdraw(self, amount):\n        pass\n\n    def balance(self):\n        return self.__balance\n\ndef account_balance(actions):\n    account = Account()\n    for action, amount in actions:\n        getattr(account, action)(amount)\n    return account.balance()\n`),
  question('OOP', 'Medium', '03-point-equality', 'Point Equality', 'Implement Point.__eq__ and compare each pair of [x, y] coordinates.', 'def compare_points(pairs):', 'compare_points([[[1, 2], [1, 2]], [[0, 1], [1, 0]]])', '[True, False]', [
    [[[[[1, 2], [1, 2]], [[0, 1], [1, 0]]]], [true, false]], [[[]], []], [[[[[0, 0], [0, 0]]]], [true]], [[[[[2, 3], [2, 4]]]], [false]],
  ], `class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def __eq__(self, other):\n        pass\n\ndef compare_points(pairs):\n    return [Point(*left) == Point(*right) for left, right in pairs]\n`),
  question('OOP', 'Medium', '04-vector-add', 'Vector Addition', 'Implement Vector.__add__ and return the sum of two-dimensional vectors.', 'def add_vectors(left, right):', 'add_vectors([1, 2], [3, 4])', '[4, 6]', [
    [[[1, 2], [3, 4]], [4, 6]], [[[0, 0], [0, 0]], [0, 0]], [[[-1, 5], [2, -3]], [1, 2]], [[[7, 1], [-7, 0]], [0, 1]],
  ], `class Vector:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def __add__(self, other):\n        pass\n\ndef add_vectors(left, right):\n    result = Vector(*left) + Vector(*right)\n    return [result.x, result.y]\n`),
  question('OOP', 'Medium', '05-library-search', 'Library Search', 'Use a Library class to return book titles containing the query, ignoring case.', 'def search_books(books, query):', "search_books(['Python Guide', 'Web Basics'], 'py')", "['Python Guide']", [
    [[['Python Guide', 'Web Basics'], 'py'], ['Python Guide']], [[[], 'x'], []], [[['Data Science', 'Database'], 'data'], ['Data Science', 'Database']], [[['Alpha', 'Beta'], 'z'], []],
  ], `class Library:\n    def __init__(self, books):\n        self.books = books\n\n    def search(self, query):\n        pass\n\ndef search_books(books, query):\n    return Library(books).search(query)\n`),
  question('OOP', 'Hard', '01-shape-inheritance', 'Shape Inheritance', 'Use Rectangle and Square subclasses to calculate areas for a list of shape dictionaries.', 'def shape_areas(shapes):', "shape_areas([{'type': 'rectangle', 'width': 2, 'height': 3}])", '[6]', [
    [[[{'type': 'rectangle', 'width': 2, 'height': 3}]], [6]], [[[]], []], [[[{'type': 'square', 'side': 4}]], [16]], [[[{'type': 'rectangle', 'width': 0, 'height': 8}, {'type': 'square', 'side': 2}]], [0, 4]],
  ], `class Shape:\n    def area(self):\n        raise NotImplementedError\n\nclass Rectangle(Shape):\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n\n    def area(self):\n        pass\n\nclass Square(Rectangle):\n    def __init__(self, side):\n        super().__init__(side, side)\n\ndef shape_areas(shapes):\n    result = []\n    for shape in shapes:\n        if shape['type'] == 'square':\n            result.append(Square(shape['side']).area())\n        else:\n            result.append(Rectangle(shape['width'], shape['height']).area())\n    return result\n`),
  question('OOP', 'Hard', '02-inventory-length', 'Inventory Length', 'Implement Inventory.__len__ to return the number of stored items.', 'def inventory_size(items):', "inventory_size(['pen', 'book'])", '2', [
    [[['pen', 'book']], 2], [[[]], 0], [[[1]], 1], [[['a', 'a', 'b']], 3],
  ], `class Inventory:\n    def __init__(self, items):\n        self._items = items\n\n    def __len__(self):\n        pass\n\ndef inventory_size(items):\n    return len(Inventory(items))\n`),
  question('OOP', 'Hard', '03-fraction-sum', 'Fraction Addition', 'Create a Fraction class that adds and reduces fractions; return [numerator, denominator].', 'def sum_fractions(values):', 'sum_fractions([[1, 2], [1, 3]])', '[5, 6]', [
    [[[[1, 2], [1, 3]]], [5, 6]], [[[]], [0, 1]], [[[[2, 4]]], [1, 2]], [[[[-1, 2], [1, 2]]], [0, 1]],
  ], `from math import gcd\n\nclass Fraction:\n    def __init__(self, numerator, denominator):\n        self.numerator = numerator\n        self.denominator = denominator\n\n    def __add__(self, other):\n        pass\n\ndef sum_fractions(values):\n    total = Fraction(0, 1)\n    for numerator, denominator in values:\n        total = total + Fraction(numerator, denominator)\n    return [total.numerator, total.denominator]\n`),
  question('OOP', 'Hard', '04-stack-encapsulation', 'Encapsulated Stack', 'Implement a Stack with private storage. Return each popped value; popping empty returns None.', 'def stack_operations(operations):', "stack_operations([['push', 3], ['pop']])", '[3]', [
    [[[['push', 3], ['pop']]], [3]], [[[]], []], [[[['pop']]], [null]], [[[['push', 1], ['push', 2], ['pop'], ['pop']]], [2, 1]],
  ], `class Stack:\n    def __init__(self):\n        self.__items = []\n\n    def push(self, value):\n        pass\n\n    def pop(self):\n        pass\n\ndef stack_operations(operations):\n    stack = Stack()\n    popped = []\n    for operation in operations:\n        if operation[0] == 'push':\n            stack.push(operation[1])\n        else:\n            popped.append(stack.pop())\n    return popped\n`),
  question('OOP', 'Hard', '05-inheritance-payroll', 'Employee Payroll', 'Use Employee and Manager subclasses. Managers receive their salary plus bonus.', 'def payroll_total(employees):', "payroll_total([{'type': 'manager', 'salary': 100, 'bonus': 20}])", '120', [
    [[[{'type': 'manager', 'salary': 100, 'bonus': 20}]], 120], [[[]], 0], [[[{'type': 'employee', 'salary': 50}]], 50], [[[{'type': 'employee', 'salary': 10}, {'type': 'manager', 'salary': 20, 'bonus': 5}]], 35],
  ], `class Employee:\n    def __init__(self, salary):\n        self.salary = salary\n\n    def pay(self):\n        return self.salary\n\nclass Manager(Employee):\n    def __init__(self, salary, bonus):\n        super().__init__(salary)\n        self.bonus = bonus\n\n    def pay(self):\n        pass\n\ndef payroll_total(employees):\n    total = 0\n    for item in employees:\n        if item['type'] == 'manager':\n            total += Manager(item['salary'], item['bonus']).pay()\n        else:\n            total += Employee(item['salary']).pay()\n    return total\n`),

 question('Python Advanced', 'Easy', '01-comprehension-squares', 'Squares Comprehension', 'Return the square of each number using a list comprehension.', 'def square_numbers(numbers):', 'square_numbers([2, 3])', '[4, 9]', [
   [[[2, 3]], [4, 9]], [[[]], []], [[[0, -2]], [0, 4]], [[[1]], [1]],
 ]),
 question('Python Advanced', 'Easy', '02-lambda-operation', 'Lambda Operation', 'Use a dictionary of lambda functions to add, subtract or multiply two numbers.', 'def apply_operation(a, b, operation):', "apply_operation(4, 3, 'multiply')", '12', [
   [[4, 3, 'multiply'], 12], [[2, 5, 'add'], 7], [[9, 4, 'subtract'], 5], [[1, 2, 'unknown'], null],
 ]),
 question('Python Advanced', 'Easy', '03-even-generator', 'Even Number Generator', 'Use a generator expression and return its even numbers as a list from 0 up to, but not including, n.', 'def even_numbers(n):', 'even_numbers(6)', '[0, 2, 4]', [
   [[6], [0, 2, 4]], [[0], []], [[1], [0]], [[-3], []],
 ], `def even_numbers(n):\n    values = (number for number in range(max(0, n)) if number % 2 == 0)\n    return list(values)\n`),
 question('Python Advanced', 'Easy', '04-double-decorator', 'Double Result Decorator', 'Create a decorator that doubles the numeric result of the decorated function.', 'def double_result(value):', 'double_result(6)', '12', [
   [[6], 12], [[0], 0], [[-3], -6], [[2.5], 5],
 ], `def double_output(function):\n    def wrapper(value):\n        pass\n    return wrapper\n\n@double_output\ndef identity(value):\n    return value\n\ndef double_result(value):\n    return identity(value)\n`),
 question('Python Advanced', 'Easy', '05-safe-integer', 'Safe Integer Parsing', 'Return int(text), or default if conversion raises ValueError or TypeError.', 'def safe_integer(text, default):', "safe_integer('12', 0)", '12', [
   [['12', 0], 12], [['x', 5], 5], [['', 0], 0], [['-7', 10], -7],
 ]),
 question('Python Advanced', 'Medium', '01-generator-chunks', 'Generator Chunks', 'Use an inner generator to create successive chunks of size elements, then return them as a list. A non-positive size returns an empty list.', 'def chunked(numbers, size):', 'chunked([1, 2, 3, 4, 5], 2)', '[[1, 2], [3, 4], [5]]', [
   [[[1, 2, 3, 4, 5], 2], [[1, 2], [3, 4], [5]]], [[[], 3], []], [[[1, 2], 0], []], [[[1, 2, 3], 1], [[1], [2], [3]]],
 ], `def chunked(numbers, size):\n    def make_chunks():\n        if size > 0:\n            for start in range(0, len(numbers), size):\n                yield numbers[start:start + size]\n    return list(make_chunks())\n`),
 question('Python Advanced', 'Medium', '02-unique-positive-squares', 'Unique Positive Squares', 'Return sorted, unique squares of the positive numbers using a set and comprehension.', 'def positive_squares(numbers):', 'positive_squares([-2, 2, 3, 0])', '[4, 9]', [
   [[[-2, 2, 3, 0]], [4, 9]], [[[]], []], [[[-1, 0]], []], [[[5, 5, 1]], [1, 25]],
 ]),
 question('Python Advanced', 'Medium', '03-args-kwargs', 'Collect Arguments', 'Use *args and **kwargs to return positional arguments as a list and named arguments as a dictionary.', 'def collect_arguments(positional, named):', "collect_arguments([1, 2], {'x': 3})", "{'args': [1, 2], 'kwargs': {'x': 3}}", [
   [[[1, 2], {'x': 3}], {'args': [1, 2], 'kwargs': {'x': 3}}], [[[], {}], {'args': [], 'kwargs': {}}], [[[9], {'name': 'Ada'}], {'args': [9], 'kwargs': {'name': 'Ada'}}], [[[1, 2, 3], {'a': 1, 'b': 2}], {'args': [1, 2, 3], 'kwargs': {'a': 1, 'b': 2}}],
 ], `def build_result(*args, **kwargs):\n    pass\n\ndef collect_arguments(positional, named):\n    return build_result(*positional, **named)\n`),
 question('Python Advanced', 'Medium', '04-context-read-lines', 'Read Lines with a Context Manager', 'Use a with statement and StringIO to return stripped non-empty lines.', 'def nonempty_lines(text):', "nonempty_lines('one\\n\\n two ')", "['one', 'two']", [
   [['one\n\n two '], ['one', 'two']], [[''], []], [['a\nb'], ['a', 'b']], [['  \n x \n'], ['x']],
 ], `from io import StringIO\n\ndef nonempty_lines(text):\n    with StringIO(text) as source:\n        pass\n`),
 question('Python Advanced', 'Medium', '05-generator-running-total', 'Running Totals', 'Use an inner generator to yield cumulative sums and return them as a list.', 'def running_totals(numbers):', 'running_totals([2, 3, -1])', '[2, 5, 4]', [
   [[[2, 3, -1]], [2, 5, 4]], [[[]], []], [[[5]], [5]], [[[1, -1, 4]], [1, 0, 4]],
 ], `def running_totals(numbers):\n    def totals():\n        total = 0\n        for number in numbers:\n            pass\n            yield total\n    return list(totals())\n`),
 question('Python Advanced', 'Hard', '01-memoized-fibonacci', 'Memoized Fibonacci', 'Use a memoizing decorator such as functools.lru_cache to calculate the nth Fibonacci number.', 'def fibonacci(n):', 'fibonacci(8)', '21', [
   [[8], 21], [[0], 0], [[1], 1], [[10], 55],
 ], `from functools import lru_cache\n\n@lru_cache(None)\ndef _fib(n):\n    pass\n\ndef fibonacci(n):\n    return _fib(n)\n`),
 question('Python Advanced', 'Hard', '02-merge-generators', 'Merge Sorted Iterables', 'Use heapq.merge to merge sorted lists and return the merged values as a list.', 'def merge_iterables(groups):', 'merge_iterables([[1, 4], [2, 3]])', '[1, 2, 3, 4]', [
   [[[[1, 4], [2, 3]]], [1, 2, 3, 4]], [[[]], []], [[[[0], [], [-1, 2]]], [-1, 0, 2]], [[[[2, 2], [2]]], [2, 2, 2]],
 ], `from heapq import merge\n\ndef merge_iterables(groups):\n    return list(merge(*groups))\n`),
 question('Python Advanced', 'Hard', '03-retry-decorator', 'Retry Decorator', 'Write a decorator that retries a function after ValueError up to retries times; after the initial call and retries, return None if it never succeeds.', 'def retry_result(failures, retries):', 'retry_result(2, 3)', "{'value': 'ok', 'calls': 3}", [
   [[[2, 3]], {'value': 'ok', 'calls': 3}], [[[0, 0]], {'value': 'ok', 'calls': 1}], [[[5, 2]], {'value': null, 'calls': 3}], [[[1, 1]], {'value': 'ok', 'calls': 2}],
 ], `def retry(retries):\n    def decorate(function):\n        def wrapper():\n            pass\n        return wrapper\n    return decorate\n\ndef retry_result(failures, retries):\n    calls = {'count': 0}\n\n    @retry(retries)\n    def work():\n        calls['count'] += 1\n        if calls['count'] <= failures:\n            raise ValueError('try again')\n        return 'ok'\n\n    return {'value': work(), 'calls': calls['count']}\n`),
 question('Python Advanced', 'Hard', '04-suppress-value-error', 'Custom Error-Suppressing Context', 'Create a context manager that suppresses ValueError and parse the given text as an integer.', 'def parse_integer_safely(text):', "parse_integer_safely('12')", '12', [
   [['12'], 12], [['x'], null], [[''], null], [['0'], 0],
 ], `class SuppressValueError:\n    def __enter__(self):\n        return self\n\n    def __exit__(self, error_type, error, traceback):\n        pass\n\ndef parse_integer_safely(text):\n    with SuppressValueError():\n        return int(text)\n    return None\n`),
 question('Python Advanced', 'Hard', '05-recursive-generator-flatten', 'Recursive Generator Flatten', 'Use a recursive inner generator with yield from, then return the flattened values as a list.', 'def flatten_nested(value):', 'flatten_nested([1, [2, [3]]])', '[1, 2, 3]', [
   [[[[1, [2, [3]]]]], [1, 2, 3]], [[[]], []], [[[[[1], 2], [3]]], [1, 2, 3]], [[[[[], [4, []]]]], [4]],
 ], `def flatten_nested(value):\n    def flatten(item):\n        if isinstance(item, list):\n            for child in item:\n                yield from flatten(child)\n        else:\n            yield item\n    return list(flatten(value))\n`),

 question('Data Handling', 'Easy', '01-json-keys', 'JSON Object Keys', 'Parse a JSON object string and return its keys in alphabetical order.', 'def json_keys(text):', "json_keys('{\"b\": 2, \"a\": 1}')", "['a', 'b']", [
   [['{"b": 2, "a": 1}'], ['a', 'b']], [['{}'], []], [['{"z": 0}'], ['z']], [['{"cat": 1, "ant": 2, "bee": 3}'], ['ant', 'bee', 'cat']],
 ]),
 question('Data Handling', 'Easy', '02-filter-records', 'Filter Records by Age', 'Return records whose age is at least min_age, preserving their order.', 'def filter_records(records, min_age):', "filter_records([{'name': 'A', 'age': 20}], 18)", "[{'name': 'A', 'age': 20}]", [
   [[[{'name': 'A', 'age': 20}], 18], [{'name': 'A', 'age': 20}]], [[[], 10], []], [[[{'name': 'B', 'age': 17}], 18], []], [[[{'name': 'A', 'age': 18}, {'name': 'B', 'age': 21}], 18], [{'name': 'A', 'age': 18}, {'name': 'B', 'age': 21}]],
 ]),
 question('Data Handling', 'Easy', '03-invert-mapping', 'Invert a Mapping', 'Return a dictionary from each stringified value to a list of original keys in insertion order.', 'def invert_mapping(mapping):', "invert_mapping({'a': 1, 'b': 2, 'c': 1})", "{'1': ['a', 'c'], '2': ['b']}", [
   [[{'a': 1, 'b': 2, 'c': 1}], {'1': ['a', 'c'], '2': ['b']}], [[{}], {}], [[{'x': 0}], {'0': ['x']}], [[{'a': 'q', 'b': 'q'}], {'q': ['a', 'b']}],
 ]),
 question('Data Handling', 'Easy', '04-group-names', 'Group Names by Team', 'Group each record name by its team, preserving record order.', 'def group_names(records):', "group_names([{'team': 'red', 'name': 'A'}])", "{'red': ['A']}", [
   [[[{'team': 'red', 'name': 'A'}]], {'red': ['A']}], [[[]], {}], [[[{'team': 'x', 'name': 'B'}, {'team': 'x', 'name': 'C'}]], {'x': ['B', 'C']}], [[[{'team': 'b', 'name': 'D'}, {'team': 'a', 'name': 'E'}]], {'b': ['D'], 'a': ['E']}],
 ]),
 question('Data Handling', 'Easy', '05-parse-csv-row', 'Parse a Simple CSV Row', 'Split a simple comma-separated row and trim surrounding whitespace. Quoted commas are not used.', 'def parse_csv_row(row):', "parse_csv_row('  red, blue ,green ')", "['red', 'blue', 'green']", [
   [['red, blue ,green '], ['red', 'blue', 'green']], [[''], []], [['one'], ['one']], [[' a , , c '], ['a', '', 'c']],
 ]),
 question('Data Handling', 'Medium', '01-order-totals', 'Order Totals', 'Sum each order amount by product name and return a dictionary of totals.', 'def order_totals(orders):', "order_totals([{'product': 'pen', 'amount': 2}])", "{'pen': 2}", [
   [[[{'product': 'pen', 'amount': 2}]], {'pen': 2}], [[[]], {}], [[[{'product': 'a', 'amount': 2}, {'product': 'a', 'amount': 3}]], {'a': 5}], [[[{'product': 'x', 'amount': 0}, {'product': 'y', 'amount': 4}]], {'x': 0, 'y': 4}],
 ]),
 question('Data Handling', 'Medium', '02-json-id-map', 'Build a JSON ID Map', 'Parse a JSON list and return a dictionary mapping stringified record ids to names.', 'def json_id_map(text):', "json_id_map('[{\"id\": 1, \"name\": \"A\"}]')", "{'1': 'A'}", [
   [['[{"id": 1, "name": "A"}]'], {'1': 'A'}], [['[]'], {}], [['[{"id": 2, "name": "B"}, {"id": 3, "name": "C"}]'], {'2': 'B', '3': 'C'}], [['[{"id": 1, "name": "new"}]'], {'1': 'new'}],
 ]),
 question('Data Handling', 'Medium', '03-paginate', 'Paginate a List', 'Return a one-based page of items. Invalid pages or non-positive sizes return an empty list.', 'def paginate(items, page, page_size):', 'paginate([1, 2, 3, 4, 5], 2, 2)', '[3, 4]', [
   [[[1, 2, 3, 4, 5], 2, 2], [3, 4]], [[[], 1, 3], []], [[[1, 2], 0, 1], []], [[[1, 2, 3], 3, 2], []],
 ]),
 question('Data Handling', 'Medium', '04-parse-csv-table', 'Parse a Simple CSV Table', 'Use the first line as headers and return each later row as a dictionary of strings. No quoted commas.', 'def parse_csv_table(text):', "'name,age\\nAda,36'", "[{'name': 'Ada', 'age': '36'}]", [
   [['name,age\nAda,36'], [{'name': 'Ada', 'age': '36'}]], [[''], []], [['a,b\n1,2\n3,4'], [{'a': '1', 'b': '2'}, {'a': '3', 'b': '4'}]], [['x,y\n7,8\n'], [{'x': '7', 'y': '8'}]],
 ]),
 question('Data Handling', 'Medium', '05-merge-api-records', 'Merge API Records', 'Merge records by id; later records override fields, while the first-seen id order is preserved.', 'def merge_api_records(first, second):', "merge_api_records([{'id': 1, 'x': 1}], [{'id': 1, 'x': 2}])", "[{'id': 1, 'x': 2}]", [
   [[[{'id': 1, 'x': 1}], [{'id': 1, 'x': 2}]], [{'id': 1, 'x': 2}]], [[[], []], []], [[[{'id': 1, 'x': 1}], [{'id': 2, 'x': 2}]], [{'id': 1, 'x': 1}, {'id': 2, 'x': 2}]], [[[{'id': 'a', 'x': 1}, {'id': 'b', 'x': 2}], [{'id': 'a', 'y': 3}]], [{'id': 'a', 'x': 1, 'y': 3}, {'id': 'b', 'x': 2}]],
 ]),
 question('Data Handling', 'Hard', '01-deep-merge', 'Deep Merge Dictionaries', 'Recursively merge nested dictionaries; values from the second dictionary take precedence.', 'def deep_merge(first, second):', "deep_merge({'user': {'name': 'A'}}, {'user': {'age': 2}})", "{'user': {'name': 'A', 'age': 2}}", [
   [[{'user': {'name': 'A'}}, {'user': {'age': 2}}], {'user': {'name': 'A', 'age': 2}}], [[{}, {'x': 1}], {'x': 1}], [[{'x': 1}, {'x': 2}], {'x': 2}], [[{'a': {'b': {'c': 1}}}, {'a': {'b': {'d': 2}}}], {'a': {'b': {'c': 1, 'd': 2}}}],
 ]),
 question('Data Handling', 'Hard', '02-json-path', 'Get a Value by JSON Path', 'Follow a list of dictionary keys and list indexes. Return None if any step is missing.', 'def value_at_path(document, path):', "value_at_path({'user': {'name': 'Ada'}}, ['user', 'name'])", "'Ada'", [
   [[{'user': {'name': 'Ada'}}, ['user', 'name']], 'Ada'], [[{'a': [4, 5]}, ['a', 1]], 5], [[{}, ['x']], null], [[{'a': []}, ['a', 0]], null],
 ]),
 question('Data Handling', 'Hard', '03-group-statistics', 'Group Record Statistics', 'For each group, return the record count and sum of its amount values.', 'def group_statistics(records, group_key):', "group_statistics([{'team': 'a', 'amount': 2}], 'team')", "{'a': {'count': 1, 'sum': 2}}", [
   [[[{'team': 'a', 'amount': 2}], 'team'], {'a': {'count': 1, 'sum': 2}}], [[[], 'team'], {}], [[[{'team': 'x', 'amount': 2}, {'team': 'x', 'amount': 5}], 'team'], {'x': {'count': 2, 'sum': 7}}], [[[{'team': 'b', 'amount': 0}, {'team': 'a', 'amount': 3}], 'team'], {'b': {'count': 1, 'sum': 0}, 'a': {'count': 1, 'sum': 3}}],
 ]),
 question('Data Handling', 'Hard', '04-dedupe-latest', 'Keep Latest Records', 'Keep the record with the latest ISO timestamp for each key, returning records in key-sorted order.', 'def keep_latest(records, key, time_key):', "keep_latest([{'id': 1, 'at': '2024-01-01'}], 'id', 'at')", "[{'id': 1, 'at': '2024-01-01'}]", [
   [[[{'id': 1, 'at': '2024-01-01'}], 'id', 'at'], [{'id': 1, 'at': '2024-01-01'}]], [[[], 'id', 'at'], []], [[[{'id': 'b', 'at': '2024-01-02'}, {'id': 'b', 'at': '2024-01-03'}], 'id', 'at'], [{'id': 'b', 'at': '2024-01-03'}]], [[[{'id': 2, 'at': '2024-01-01'}, {'id': 1, 'at': '2024-01-02'}], 'id', 'at'], [{'id': 1, 'at': '2024-01-02'}, {'id': 2, 'at': '2024-01-01'}]],
 ]),
 question('Data Handling', 'Hard', '05-csv-column-sum', 'Sum a CSV Column', 'Sum integer values in the named column of a simple CSV string. Missing columns and blank cells contribute zero.', 'def csv_column_sum(text, column):', "'csv_column_sum('item,qty\\\\na,2\\\\nb,3', 'qty')", '5', [
   [['item,qty\na,2\nb,3', 'qty'], 5], [['x,y\n1,2', 'missing'], 0], [['name,n\nA,0', 'n'], 0], [['a,n\nx,4\ny,', 'n'], 4],
 ]),

 question('Backend Logic', 'Easy', '01-validate-signup', 'Validate Signup', 'Return True when the trimmed name is non-empty, the email has @ and a domain dot, and password length is at least 8.', 'def validate_signup(name, email, password):', "validate_signup('Ada', 'ada@example.com', 'password8')", 'True', [
   [['Ada', 'ada@example.com', 'password8'], true], [['', 'ada@example.com', 'password8'], false], [['Ada', 'wrong', 'password8'], false], [['Ada', 'ada@example.com', 'short'], false],
 ]),
 question('Backend Logic', 'Easy', '02-route-path', 'Route a URL Path', "Return 'home' for /, 'health' for /health, 'user_detail' for /users/<digits>, and 'not_found' otherwise.", 'def route_path(path):', "route_path('/users/42')", "'user_detail'", [
   [['/users/42'], 'user_detail'], [['/'], 'home'], [['/health'], 'health'], [['/users/abc'], 'not_found'],
 ]),
 question('Backend Logic', 'Easy', '03-password-policy', 'Password Policy', 'A valid password has at least 8 characters, one uppercase, one lowercase and one digit.', 'def password_is_valid(password):', "password_is_valid('Code1234')", 'True', [
   [['Code1234'], true], [['short'], false], [['lowercase8'], false], [['NOLOWER8'], false],
 ]),
 question('Backend Logic', 'Easy', '04-paginate-items', 'Paginate Items', 'Return a one-based page of items. Invalid page numbers or page sizes return an empty list.', 'def paginate_items(items, page, page_size):', 'paginate_items([1, 2, 3, 4], 2, 2)', '[3, 4]', [
   [[[1, 2, 3, 4], 2, 2], [3, 4]], [[[], 1, 5], []], [[[1, 2], 0, 1], []], [[[1, 2, 3], 3, 2], []],
 ]),
 question('Backend Logic', 'Easy', '05-rate-limit-allowed', 'Basic Rate Limit Check', 'Allow a request when fewer than limit timestamps fall within the inclusive window [now-window, now].', 'def rate_limit_allowed(timestamps, now, window, limit):', 'rate_limit_allowed([8, 9], 10, 5, 3)', 'True', [
   [[[8, 9], 10, 5, 3], true], [[[8, 9, 10], 10, 5, 3], false], [[[], 10, 5, 1], true], [[[1, 2], 10, 3, 1], true],
 ]),
 question('Backend Logic', 'Medium', '01-signup-errors', 'Signup Form Errors', 'Return error codes in this order: name_required, email_invalid, password_short, terms_required.', 'def signup_errors(form):', "signup_errors({'name': '', 'email': 'x', 'password': 'a', 'terms': False})", "['name_required', 'email_invalid', 'password_short', 'terms_required']", [
   [[{'name': '', 'email': 'x', 'password': 'a', 'terms': false}], ['name_required', 'email_invalid', 'password_short', 'terms_required']], [[{'name': 'Ada', 'email': 'a@b.co', 'password': 'password', 'terms': true}], []], [[{'name': 'A', 'email': 'a@b.co', 'password': 'short', 'terms': true}], ['password_short']], [[{'name': ' ', 'email': 'bad', 'password': '123', 'terms': false}], ['name_required', 'email_invalid', 'password_short', 'terms_required']],
 ]),
 question('Backend Logic', 'Medium', '02-resolve-http-route', 'Resolve an HTTP Route', "Resolve GET /users/<digits>, POST /users and GET /health to handler names with route parameters; otherwise return ['not_found', {}].", 'def resolve_http_route(method, path):', "resolve_http_route('GET', '/users/42')", "['user_detail', {'id': '42'}]", [
   [['GET', '/users/42'], ['user_detail', {'id': '42'}]], [['POST', '/users'], ['create_user', {}]], [['GET', '/health'], ['health', {}]], [['DELETE', '/users/2'], ['not_found', {}]],
 ]),
 question('Backend Logic', 'Medium', '03-rate-limit-status', 'Rate Limit Status', 'Return allowed, remaining and retry_after for timestamps in the inclusive time window.', 'def rate_limit_status(timestamps, now, window, limit):', 'rate_limit_status([8, 9], 10, 5, 2)', "{'allowed': False, 'remaining': 0, 'retry_after': 3}", [
   [[[8, 9], 10, 5, 2], {'allowed': false, 'remaining': 0, 'retry_after': 3}], [[[], 10, 5, 2], {'allowed': true, 'remaining': 2, 'retry_after': 0}], [[[9], 10, 5, 2], {'allowed': true, 'remaining': 1, 'retry_after': 0}], [[[1, 2], 10, 3, 1], {'allowed': true, 'remaining': 1, 'retry_after': 0}],
 ]),
 question('Backend Logic', 'Medium', '04-page-metadata', 'Pagination Metadata', 'Return page items, total count, page number and total pages. Invalid page or size returns no items and zero pages.', 'def pagination_metadata(items, page, size):', 'pagination_metadata([1, 2, 3], 2, 2)', "{'items': [3], 'total': 3, 'page': 2, 'total_pages': 2}", [
   [[[1, 2, 3], 2, 2], {'items': [3], 'total': 3, 'page': 2, 'total_pages': 2}], [[[], 1, 5], {'items': [], 'total': 0, 'page': 1, 'total_pages': 0}], [[[1], 0, 2], {'items': [], 'total': 1, 'page': 0, 'total_pages': 0}], [[[1, 2, 3], 1, 0], {'items': [], 'total': 3, 'page': 1, 'total_pages': 0}],
 ]),
 question('Backend Logic', 'Medium', '05-authorize-action', 'Authorize an Action', 'Admin can do all actions; editor can read/create/update; viewer can only read.', 'def authorize(role, action):', "authorize('editor', 'update')", 'True', [
   [['editor', 'update'], true], [['admin', 'delete'], true], [['viewer', 'read'], true], [['viewer', 'delete'], false],
 ]),
 question('Backend Logic', 'Hard', '01-sliding-rate-limiter', 'Sliding Window Limiter', 'For each non-decreasing timestamp, allow it if fewer than limit earlier accepted events are in (time-window, time).', 'def sliding_window_allow(events, window, limit):', 'sliding_window_allow([1, 2, 3], 3, 2)', '[True, True, False]', [
   [[[1, 2, 3], 3, 2], [true, true, false]], [[[], 2, 1], []], [[[1, 2, 3], 1, 1], [true, true, true]], [[[5, 5, 5], 10, 2], [true, true, false]],
 ]),
 question('Backend Logic', 'Hard', '02-parse-query-params', 'Parse URL Query Parameters', 'Parse a URL query into a dictionary; when a key repeats, keep its last value.', 'def parse_query_params(url):', "'parse_query_params('/search?q=cat&page=2')", "{'q': 'cat', 'page': '2'}", [
   [['/search?q=cat&page=2'], {'q': 'cat', 'page': '2'}], [['/'], {}], [['/x?tag=a&tag=b'], {'tag': 'b'}], [['/x?empty=&n=4'], {'empty': '', 'n': '4'}],
 ]),
 question('Backend Logic', 'Hard', '03-idempotent-batch', 'Idempotent Request Batch', 'Return payloads for the first occurrence of each idempotency key, preserving request order.', 'def unique_request_payloads(requests):', "unique_request_payloads([{'key': 'a', 'payload': 1}])", '[1]', [
   [[[{'key': 'a', 'payload': 1}]], [1]], [[[]], []], [[[{'key': 'x', 'payload': 2}, {'key': 'x', 'payload': 3}]], [2]], [[[{'key': 'b', 'payload': 1}, {'key': 'a', 'payload': 2}, {'key': 'b', 'payload': 3}]], [1, 2]],
 ]),
 question('Backend Logic', 'Hard', '04-allowed-user-fields', 'Update Allowed User Fields', 'Copy the current record and apply only update fields included in allowed_fields.', 'def update_allowed_fields(current, updates, allowed_fields):', "update_allowed_fields({'name': 'A'}, {'name': 'B', 'role': 'admin'}, ['name'])", "{'name': 'B'}", [
   [[{'name': 'A'}, {'name': 'B', 'role': 'admin'}, ['name']], {'name': 'B'}], [[{}, {'x': 1}, []], {}], [[{'a': 1}, {'a': 2}, ['a']], {'a': 2}], [[{'a': 1}, {'b': 3}, ['a', 'b']], {'a': 1, 'b': 3}],
 ]),
 question('Backend Logic', 'Hard', '05-dispatch-request', 'Dispatch and Validate Request', 'Route GET /health and GET /users/<digits>. POST /users returns 201 when name and email exist, otherwise 400; unmatched requests return 404.', 'def dispatch_request(method, path, payload):', "dispatch_request('POST', '/users', {'name': 'Ada', 'email': 'a@b.co'})", "{'handler': 'create_user', 'status': 201}", [
   [['POST', '/users', {'name': 'Ada', 'email': 'a@b.co'}], {'handler': 'create_user', 'status': 201}], [['POST', '/users', {'name': 'Ada'}], {'handler': 'create_user', 'status': 400}], [['GET', '/users/42', {}], {'handler': 'user_detail', 'status': 200}], [['DELETE', '/none', {}], {'handler': 'not_found', 'status': 404}],
 ]),
]

const additionalQuestions = [
 question('Python Basics', 'Easy', '06-interleave-lists', 'Interleave Two Lists', 'Alternate values from two lists, then append any remaining values.', 'def interleave(left, right):', 'interleave([1, 2], [3, 4, 5])', '[1, 3, 2, 4, 5]', [
   [[[1, 2], [3, 4, 5]], [1, 3, 2, 4, 5]], [[[], [1]], [1]], [[[1, 2], []], [1, 2]], [[[1], [2]], [1, 2]],
 ]),
 question('Python Basics', 'Easy', '07-count-vowels', 'Count Vowels', 'Count the vowels a, e, i, o, and u, ignoring letter case.', 'def count_vowels(text):', "count_vowels('Code Battle')", '4', [
   [['Code Battle'], 4], [[''], 0], [['WHY'], 0], [['aeiouAEIOU'], 10],
 ]),
 question('Python Basics', 'Easy', '08-expand-runs', 'Expand Character Runs', 'Expand encoded character-count pairs such as a3 into repeated characters.', 'def expand_runs(encoded):', "expand_runs('a2b1')", "'aab'", [
   [['a2b1'], 'aab'], [[''], ''], [['x1'], 'x'], [['c3d2'], 'cccdd'],
 ]),
 question('Python Basics', 'Easy', '09-swap-ends', 'Swap List Ends', 'Return a copy of the list with its first and last values swapped; lists shorter than two stay unchanged.', 'def swap_ends(values):', 'swap_ends([1, 2, 3])', '[3, 2, 1]', [
   [[[1, 2, 3]], [3, 2, 1]], [[[]], []], [[[1]], [1]], [[[1, 2]], [2, 1]],
 ]),
 question('Python Basics', 'Easy', '10-count-digits', 'Count Digits', 'Count the decimal digit characters in a string.', 'def count_digits(text):', "count_digits('room42')", '2', [
   [['room42'], 2], [[''], 0], [['007'], 3], [['no digits!'], 0],
 ]),
 question('Python Basics', 'Medium', '06-longest-common-prefix', 'Longest Common Prefix', 'Return the longest prefix shared by every string, or an empty string.', 'def longest_common_prefix(words):', "longest_common_prefix(['flower', 'flow', 'flight'])", "'fl'", [
   [[['flower', 'flow', 'flight']], 'fl'], [[[]], ''], [[['dog', 'racecar']], ''], [[['same', 'same']], 'same'],
 ]),
 question('Python Basics', 'Medium', '07-matrix-row-sums', 'Matrix Row Sums', 'Return the sum of each row in a matrix.', 'def row_sums(matrix):', 'row_sums([[1, 2], [3, 4]])', '[3, 7]', [
   [[[[1, 2], [3, 4]]], [3, 7]], [[[]], []], [[[[5], [], [2, 3]]], [5, 0, 5]], [[[[0, 0]]], [0]],
 ]),
 question('Python Basics', 'Medium', '08-first-missing-positive', 'First Missing Positive', 'Return the smallest positive integer missing from the list.', 'def first_missing_positive(numbers):', 'first_missing_positive([3, 4, -1, 1])', '2', [
   [[[3, 4, -1, 1]], 2], [[[1, 2, 0]], 3], [[[]], 1], [[[7, 8, 9]], 1],
 ]),
 question('Python Basics', 'Medium', '09-group-consecutive', 'Group Consecutive Values', 'Group adjacent equal values into sublists.', 'def group_consecutive(values):', 'group_consecutive([1, 1, 2, 3, 3])', '[[1, 1], [2], [3, 3]]', [
   [[[1, 1, 2, 3, 3]], [[1, 1], [2], [3, 3]]], [[[]], []], [[[4]], [[4]]], [[[1, 2, 1]], [[1], [2], [1]]],
 ]),
 question('Python Basics', 'Medium', '10-spiral-order', 'Read Matrix in Spiral Order', 'Return matrix values clockwise, starting at the top-left corner.', 'def spiral_order(matrix):', 'spiral_order([[1, 2], [3, 4]])', '[1, 2, 4, 3]', [
   [[[[1, 2], [3, 4]]], [1, 2, 4, 3]], [[[]], []], [[[[1, 2, 3]]], [1, 2, 3]], [[[[1], [2], [3]]], [1, 2, 3]],
 ]),
 question('Python Basics', 'Hard', '06-minimum-edit-distance', 'Minimum Edit Distance', 'Return the minimum insertions, deletions, and substitutions needed to change one string into another.', 'def edit_distance(first, second):', "edit_distance('kitten', 'sitting')", '3', [
   [['kitten', 'sitting'], 3], [['', 'abc'], 3], [['same', 'same'], 0], [['cat', 'cut'], 1],
 ]),
 question('Python Basics', 'Hard', '07-word-break', 'Word Break', 'Return whether the text can be split into words from the supplied dictionary.', 'def can_segment(text, words):', "can_segment('codebattle', ['code', 'battle'])", 'True', [
   [['codebattle', ['code', 'battle']], true], [['', ['a']], true], [['catsandog', ['cats', 'dog', 'sand', 'and', 'cat']], false], [['applepenapple', ['apple', 'pen']], true],
 ]),
 question('Python Basics', 'Hard', '08-minimum-jumps', 'Minimum Jumps to the End', 'Each value is the maximum forward jump from that index. Return the fewest jumps to the last index, or -1 if unreachable.', 'def minimum_jumps(jumps):', 'minimum_jumps([2, 3, 1, 1, 4])', '2', [
   [[[2, 3, 1, 1, 4]], 2], [[[]], 0], [[[0]], 0], [[[1, 0, 1]], -1],
 ]),
 question('Python Basics', 'Hard', '09-topological-order', 'Topological Order', 'Return a valid topological ordering of a directed acyclic graph, or an empty list if there is a cycle.', 'def topological_order(nodes, edges):', 'topological_order(3, [[0, 1], [1, 2]])', '[0, 1, 2]', [
   [[3, [[0, 1], [1, 2]]], [0, 1, 2]], [[0, []], []], [[2, []], [0, 1]], [[2, [[0, 1], [1, 0]]], []],
 ]),
 question('Python Basics', 'Hard', '10-maximal-rectangle-area', 'Largest Rectangle in Histogram', 'Return the largest rectangle area that can be formed by adjacent histogram bars.', 'def largest_rectangle(heights):', 'largest_rectangle([2, 1, 5, 6, 2, 3])', '10', [
   [[[2, 1, 5, 6, 2, 3]], 10], [[[]], 0], [[[2, 4]], 4], [[[3, 3, 3]], 9],
 ]),
]

const topicAdditionalQuestions = topics
  .filter((topic) => topic !== 'Python Basics')
  .flatMap((topic) => additionalQuestions.map((item) => ({
    ...item,
    id: item.id.replace('python-basics-', `${topicPrefixes[topic]}-`),
    topic,
    title: `${topic}: ${item.title}`,
    description: `${topic} challenge: ${item.description}`,
  })))

questions.push(...additionalQuestions, ...topicAdditionalQuestions)

for (const topic of topics) {
 for (const level of levels) {
   const count = questions.filter((item) => item.topic === topic && item.level === level).length
  if (count < 10) throw new Error(`Question bank needs ten ${level} questions for ${topic}.`)
 }
}

if (questions.some((item) => item.tests.length !== 4)) {
 throw new Error('Every question must have exactly four test cases.')
}

export function getQuestionsFor(topic, level) {
  return questions.filter((item) => item.topic === topic && item.level === level)
}

export function getQuestionById(id) {
  return questions.find((item) => item.id === id)
}
