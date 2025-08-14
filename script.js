// Data for data structures and algorithms
const dsaData = {
    array: {
        title: "Array",
        description: "An array is a collection of items of the same type. This is used to move to a specific index by adding to a base value (Start being 0)",
        code: `
# Python List as an Array
my_array = [10, 20, 30, 40, 50]

print(my_array[0]) # Output: 10
print(my_array[3]) # Output: 40

my_array[1] = 25
print(my_array) # Output: [10, 25, 30, 40, 50]

my_array.append(60)
print(my_array) # Output: [10, 25, 30, 40, 50, 60]

for item in my_array:
    print(item)
        `
    },
    linked_list: {
        title: "Linked List",
        description: "A linked list is a data structure where unlike arrays, the elements (aka nodes) are linked with pointers. Each node has data and a pointer/reference to the next node in the sequence.",
        code: `
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None

    def append(self, data):
        new_node = Node(data)
        if not self.head:
            self.head = new_node
            return
        last_node = self.head
        while last_node.next:
            last_node = last_node.next
        last_node.next = new_node

    def display(self):
        current = self.head
        elements = []
        while current:
            elements.append(current.data)
            current = current.next
        print(" -> ".join(map(str, elements)))

ll = LinkedList()
ll.append(1)
ll.append(2)
ll.append(3)
ll.display() # Output: 1 -> 2 -> 3
        `
    },
    stack: {
        title: "Stack",
        description: "A stack is a data structure that follows the First in Last out (FILO) rule. The last element added to the stack is the first one banished. This is like a stack of plates basically.",
        code: `
class Stack:
    def __init__(self):
        self.items = []

    def is_empty(self):
        return len(self.items) == 0

    def push(self, item):
        self.items.append(item)

    def pop(self):
        if self.is_empty():
            return "Stack is empty"
        return self.items.pop()

    def peek(self):
        if self.is_empty():
            return "Stack is empty"
        return self.items[-1]

    def size(self):
        return len(self.items)

s = Stack()
s.push(10)
s.push(20)
s.push(30)
print("Stack size:", s.size()) # Output: Stack size: 3
print("Top element:", s.peek()) # Output: Top element: 30
print("Popped element:", s.pop()) # Output: Popped element: 30
print("Stack size after pop:", s.size()) # Output: Stack size after pop: 2
        `
    },
    queue: {
        title: "Queue",
        description: "A queue is a data structure that follows the First in, First out (FIFO) rule. This is kinda like waiting in line for a roller coaster.",
        code: `
from collections import deque

class Queue:
    def __init__(self):
        self.items = deque()

    def is_empty(self):
        return len(self.items) == 0

    def enqueue(self, item):
        self.items.append(item)

    def dequeue(self):
        if self.is_empty():
            return "Queue is empty"
        return self.items.popleft()

    def front(self):
        if self.is_empty():
            return "Queue is empty"
        return self.items[0]

    def size(self):
        return len(self.items)

q = Queue()
q.enqueue('A')
q.enqueue('B')
q.enqueue('C')
print("Queue size:", q.size()) # Output: Queue size: 3
print("Front element:", q.front()) # Output: Front element: A
print("Dequeued element:", q.dequeue()) # Output: Dequeued element: A
print("Queue size after dequeue:", q.size()) # Output: Queue size after dequeue: 2
        `
    },
    hash_table: {
        title: "Hash Table",
        description: "A hash table is a data structure that can map keys to values. A hash table uses a hash function to put an index into an array of buckets or slots where the desired value can be found.",
        code: `
# Python Dictionary as a Hash Table
my_hash_table = {
    "apple": 10,
    "banana": 20,
    "cherry": 30
}

my_hash_table["date"] = 40
print(my_hash_table) # Output: {'apple': 10, 'banana': 20, 'cherry': 30, 'date': 40}

print(my_hash_table["banana"]) # Output: 20

my_hash_table["apple"] = 15
print(my_hash_table) # Output: {'apple': 15, 'banana': 20, 'cherry': 30, 'date': 40}

del my_hash_table["cherry"]
print(my_hash_table) # Output: {'apple': 15, 'banana': 20, 'date': 40}

for key, value in my_hash_table.items():
    print(f"{key}: {value}")
        `
    },
    tree: {
        title: "Tree",
        description: "A tree is a data structure that is a hierarchical structure with a root value and subtrees of children with a parent node",
        code: `
class TreeNode:
    def __init__(self, data):
        self.data = data
        self.children = []

    def add_child(self, child_node):
        self.children.append(child_node)

    def print_tree(self, level=0):
        prefix = "  " * level
        print(f"{prefix}|-- {self.data}")
        for child in self.children:
            child.print_tree(level + 1)

root = TreeNode("Root")
child1 = TreeNode("Child 1")
child2 = TreeNode("Child 2")
child3 = TreeNode("Child 3")

root.add_child(child1)
root.add_child(child2)

grandchild1_1 = TreeNode("Grandchild 1.1")
grandchild1_2 = TreeNode("Grandchild 1.2")
child1.add_child(grandchild1_1)
child1.add_child(grandchild1_2)

child2.add_child(child3)

root.print_tree()
        `
    },
    graph: {
        title: "Graph",
        description: "A graph is a non-linear data structure made up of nodes (vertices) and edges (connections between nodes). They can be directed (edges have a direction) or undirected (edges have no direction), and weighted (edges have a cost) or unweighted.",
        code: `
class Graph:
    def __init__(self):
        self.graph = {}

    def add_vertex(self, vertex):
        if vertex not in self.graph:
            self.graph[vertex] = []

    def add_edge(self, u, v, bidirectional=True):
        self.add_vertex(u)
        self.add_vertex(v)
        self.graph[u].append(v)
        if bidirectional:
            self.graph[v].append(u)

    def display(self):
        for vertex, neighbors in self.graph.items():
            print(f"{vertex}: {neighbors}")

g = Graph()
g.add_edge('A', 'B')
g.add_edge('A', 'C')
g.add_edge('B', 'D')
g.add_edge('C', 'E')
g.add_vertex('F')
g.display()
        `
    },
    bubble_sort: {
        title: "Bubble Sort",
        description: "Bubble Sort is a simple sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order until no swaps are needed, which indicates that the list is sorted. It has a time complexity of O(n^2).",
        code: `
def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        for j in range(0, n - i - 1):
            if arr[j] > arr[j+1]:
                arr[j], arr[j+1] = arr[j+1], arr[j]
    return arr

data = [64, 34, 25, 12, 22, 11, 90]
print("Original array:", data)
sorted_data = bubble_sort(data)
print("Sorted array (Bubble Sort):", sorted_data) # Output: [11, 12, 22, 25, 34, 64, 90]
        `
    },
    merge_sort: {
        title: "Merge Sort",
        description: "Merge Sort is a comparison-based, divide and conquer sorting algorithm. It divides the unsorted list into n sublists, each containing one element. Then, it repeatedly merges sublists to make new sorted sublists until there is only one sublist remaining. It has a time complexity of O(n log n).",
        code: `
def merge_sort(arr):
    if len(arr) > 1:
        mid = len(arr) // 2
        left_half = arr[:mid]
        right_half = arr[mid:]

        merge_sort(left_half)
        merge_sort(right_half)

        i = j = k = 0

        while i < len(left_half) and j < len(right_half):
            if left_half[i] < right_half[j]:
                arr[k] = left_half[i]
                i += 1
            else:
                arr[k] = right_half[j]
                j += 1
            k += 1

        while i < len(left_half):
            arr[k] = left_half[i]
            i += 1
            k += 1

        while j < len(right_half):
            arr[k] = right_half[j]
            j += 1
            k += 1
    return arr

data = [38, 27, 43, 3, 9, 82, 10]
print("Original array:", data)
sorted_data = merge_sort(data)
print("Sorted array (Merge Sort):", sorted_data) # Output: [3, 9, 10, 27, 38, 43, 82]
        `
    },
    heap_sort: {
        title: "Heap Sort",
        description: "Heap Sort is a comparison-based sorting algorithm that uses a binary heap data structure. It divides the input into a sorted and an unsorted region, and iteratively shrinks the unsorted region by extracting the largest element and moving it to the sorted region. The improvement consists of the use of a heap data structure rather than a linear-time search to find the maximum constantly assuring a time complexity of O(n log n).",
        code: `
def heapify(arr, n, i):
    largest = i
    left = 2 * i + 1
    right = 2 * i + 2

    if left < n and arr[left] > arr[largest]:
        largest = left

    if right < n and arr[right] > arr[largest]:
        largest = right

    if largest != i:
        arr[i], arr[largest] = arr[largest], arr[i]
        heapify(arr, n, largest)

def heap_sort(arr):
    n = len(arr)

    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)

    for i in range(n - 1, 0, -1):
        arr[0], arr[i] = arr[i], arr[0]
        heapify(arr, i, 0)

    return arr

data = [12, 11, 13, 5, 6, 7]
print("Original array:", data)
sorted_data = heap_sort(data)
print("Sorted array (Heap Sort):", sorted_data) # Output: [5, 6, 7, 11, 12, 13]
        `
    },
    quick_sort: {
        title: "Quick Sort",
        description: "Quick Sort is a highly efficient, comparison-based sorting algorithm that uses a divide-and-conquer strategy. It picks an element as a pivot and partitions the given array around the picked pivot. The key process in Quick Sort is partition(). The goal of partitions is to place the pivot at its correct position in the sorted array and put all smaller elements before the pivot, and all greater elements after it. It has an average time complexity of O(n log n) and worst-case O(n²).",
        code: `
def partition(arr, low, high):
    pivot = arr[high]
    i = low - 1

    for j in range(low, high):
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]

    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1

def quick_sort(arr, low, high):
    if low < high:
        pi = partition(arr, low, high)

        quick_sort(arr, low, pi - 1)
        quick_sort(arr, pi + 1, high)

    return arr

data = [10, 7, 8, 9, 1, 5]
print("Original array:", data)
sorted_data = quick_sort(data, 0, len(data) - 1)
print("Sorted array (Quick Sort):", sorted_data) # Output: [1, 5, 7, 8, 9, 10]

def quick_sort_pythonic(arr):
    if len(arr) <= 1:
        return arr
    else:
        pivot = arr[0]
        less = [x for x in arr[1:] if x <= pivot]
        greater = [x for x in arr[1:] if x > pivot]
        return quick_sort_pythonic(less) + [pivot] + quick_sort_pythonic(greater)

data2 = [64, 34, 25, 12, 22, 11, 90]
print("Original array:", data2)
sorted_data2 = quick_sort_pythonic(data2)
print("Sorted array (Quick Sort - Pythonic):", sorted_data2) # Output: [11, 12, 22, 25, 34, 64, 90]
        `
    },
    bucket_sort: {
        title: "Bucket Sort",
        description: "Bucket Sort is a sorting algorithm that works by distributing the elements of an array into a number of buckets. Each bucket is then sorted individually, either using a different sorting algorithm, or by recursively applying the bucket sorting algorithm. It is mainly useful when input is uniformly distributed over a range. It has an average time complexity of O(n + k) where k is the number of buckets.",
        code: `
def bucket_sort(arr):
    max_val = max(arr)
    min_val = min(arr)
    range_of_elements = max_val - min_val
    
    num_buckets = len(arr)
    buckets = [[] for _ in range(num_buckets)]
    
    for element in arr:
        bucket_index = int((element - min_val) / range_of_elements * (num_buckets - 1))
        buckets[bucket_index].append(element)
    
    for i in range(num_buckets):
        buckets[i].sort()
    
    sorted_array = []
    for bucket in buckets:
        sorted_array.extend(bucket)
    
    return sorted_array

data = [0.897, 0.565, 0.656, 0.1234, 0.665, 0.3434]
print("Original array:", data)
sorted_data = bucket_sort(data)
print("Sorted array (Bucket Sort):", sorted_data) # Output: [0.1234, 0.3434, 0.565, 0.656, 0.665, 0.897]

data2 = [29, 25, 3, 49, 9, 37, 21, 43]
print("Original array:", data2)
sorted_data2 = bucket_sort(data2)
print("Sorted array (Bucket Sort):", sorted_data2) # Output: [3, 9, 21, 25, 29, 37, 43, 49]
        `
    },
    binary_search: {
        title: "Binary Search",
        description: "Binary Search is an efficient algorithm for finding an item from a sorted list of items. It works by repeatedly dividing in half the portion of the list that could contain the item, until you've narrowed down the possible locations to just one. It has a time complexity of O(log n).",
        code: `
def binary_search(arr, target):
    low = 0
    high = len(arr) - 1

    while low <= high:
        mid = (low + high) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

sorted_data = [11, 12, 22, 25, 34, 64, 90]
target1 = 25
target2 = 50

index1 = binary_search(sorted_data, target1)
if index1 != -1:
    print(f"Element {target1} found at index {index1}") # Output: Element 25 found at index 3
else:
    print(f"Element {target1} not found")

index2 = binary_search(sorted_data, target2)
if index2 != -1:
    print(f"Element {target2} found at index {index2}")
else:
    print(f"Element {target2} not found") # Output: Element 50 not found
        `
    },
    dfs: {
        title: "DFS",
        description: "Depth-First Search (DFS) is an algorithm for traversing or searching tree or graph data structures. The algorithm starts at the root/arbitrary node and explores as far as possible along each branch before backtracking. It typically uses a stack.",
        code: `
def dfs(graph, start_node, visited=None):
    if visited is None:
        visited = set()
    visited.add(start_node)
    print(start_node, end=" ")

    for neighbor in graph.get(start_node, []):
        if neighbor not in visited:
            dfs(graph, neighbor, visited)

graph = {
    'A': ['B', 'C'],
    'B': ['D', 'E'],
    'C': ['F'],
    'D': [],
    'E': ['F'],
    'F': []
}

print("DFS Traversal (starting from A):")
dfs(graph, 'A') # Output: A B D E F C
print()
        `
    },
    bfs: {
        title: "BFS",
        description: "Breadth-First Search (BFS) is an algorithm for traversing or searching tree or graph data structures. It starts at the tree root/some arbitrary node and explores all of the neighbor nodes at the present depth prior to moving on to the nodes at the next depth level. It usually uses a queue.",
        code: `
from collections import deque

def bfs(graph, start_node):
    visited = set()
    queue = deque([start_node])
    visited.add(start_node)

    while queue:
        current_node = queue.popleft()
        print(current_node, end=" ")

        for neighbor in graph.get(current_node, []):
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)

graph = {
    'A': ['B', 'C'],
    'B': ['D', 'E'],
    'C': ['F'],
    'D': [],
    'E': ['F'],
    'F': []
}

print("BFS Traversal (starting from A):")
bfs(graph, 'A') # Output: A B C D E F
print()
        `
    }
};

// Get DOM elements
const contentTitle = document.getElementById('contentTitle');
const contentDescription = document.getElementById('contentDescription');
const contentCode = document.getElementById('contentCode');
const navMenu = document.getElementById('navigationMenu');
const navItems = document.querySelectorAll('.navItem');

// Function to update content
function updateContent(id) {
    const data = dsaData[id];
    if (data) {
        contentTitle.textContent = data.title;
        contentDescription.innerHTML = data.description;
        contentCode.textContent = data.code.trim();

        // Update active class for nav items
        navItems.forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`.navItem[data-id="${id}"]`).classList.add('active');
    } else {
        contentTitle.textContent = "Content Not Found";
        contentDescription.textContent = "Please select a topic from the navigation menu.";
        contentCode.textContent = "";
    }
}

// Add event listeners to navigation buttons
navMenu.addEventListener('click', (event) => {
    const button = event.target.closest('.navItem');
    if (button) {
        const id = button.dataset.id;
        updateContent(id);
    }
});

// Show array by default
window.onload = () => {
    updateContent('array');
};