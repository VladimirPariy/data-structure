class DoublyLinkedListNode<T extends unknown> {
  public value: T;
  public next: DoublyLinkedListNode<T> | null;
  public previous: DoublyLinkedListNode<T> | null;

  constructor(
    value: T,
    next: DoublyLinkedListNode<T> | null = null,
    previous: DoublyLinkedListNode<T> | null = null
  ) {
    this.value = value                    // Value stored in the node
    this.next = next                      // Reference to the next node
    this.previous = previous              // Reference to the previous node
  }

  public toString(callback?: Function) {
    // Allows custom formatting of the node’s value
    return callback ? callback(this.value) : `${this.value}`
  }
}

class DoublyLinkedList<T extends unknown> {
  public head: DoublyLinkedListNode<T> | null;
  public tail: DoublyLinkedListNode<T> | null;

  constructor() {
    this.head = null;                     // First node in the list
    this.tail = null;                     // Last node in the list
  }

  public prepend(value: T) {
    const node = new DoublyLinkedListNode(value, this.head) // New node, next → old head

    if (this.head) {
      this.head.previous = node;          // Update old head's previous pointer
    }

    this.head = node;                     // New node becomes the head

    if (!this.tail) {                     // If list was empty → head == tail
      this.tail = node;
    }

    return this;
  }

  public append(value: T) {
    const node = new DoublyLinkedListNode(value) // New node, no next yet

    if (this.tail) {
      this.tail.next = node;              // Link current tail to new node
    }

    node.previous = this.tail;            // New node's previous points to old tail
    this.tail = node;                     // New node becomes the tail

    if (!this.head) {                     // If list was empty → head == tail
      this.head = node;
    }

    return this;
  }

  delete(value: T) {
    if (!this.head) {
      return null;                        // Empty list
    }

    let deletedNode: DoublyLinkedListNode<T> | null = null;
    let currentNode: DoublyLinkedListNode<T> | null = this.head;

    // Traverse all nodes
    while (currentNode) {
      if (currentNode.value === value) {
        deletedNode = currentNode;        // Node to delete found

        // Case 1: delete head
        if (deletedNode === this.head) {
          this.head = deletedNode.next;   // Move head forward

          if (this.head) {
            this.head.previous = null;    // New head has no previous
          }

          if (deletedNode === this.tail) {
            this.tail = null;             // List had one element → now empty
          }

          // Case 2: delete tail
        } else if (deletedNode === this.tail) {
          this.tail = deletedNode.previous as DoublyLinkedListNode<T>;
          this.tail.next = null;          // New tail ends the list

          // Case 3: delete middle node
        } else {
          const previousNode = deletedNode.previous as DoublyLinkedListNode<T>;
          const nextNode = deletedNode.next as DoublyLinkedListNode<T>;

          previousNode.next = nextNode;   // Bridge previous → next
          nextNode.previous = previousNode; // Bridge next → previous
        }
      }

      currentNode = currentNode.next;     // Continue traversal
    }

    return deletedNode;
  }

  find(value: T) {
    if (!this.head) {
      return null;
    }

    let currentNode: DoublyLinkedListNode<T> | null = this.head;

    // Walk through list to find the value
    while (currentNode) {
      if (value !== undefined && currentNode.value === value) {
        return currentNode;
      }

      currentNode = currentNode.next;
    }

    return null;
  }

  deleteTail() {
    if (!this.tail) {
      return null;
    }

    const deletedTail = this.tail;

    // Case: more than one element
    if (this.tail.previous) {
      this.tail = this.tail.previous;     // Move tail backward
      this.tail.next = null;              // New tail ends the list

      // Case: only one element
    } else {
      this.head = null;
      this.tail = null;
    }

    return deletedTail;
  }

  deleteHead() {
    if (!this.head) {
      return null;
    }

    const deletedHead = this.head;

    // Case: more than one element
    if (this.head.next) {
      this.head = this.head.next;         // Move head forward
      this.head.previous = null;          // New head has no previous

      // Case: only one element
    } else {
      this.head = null;
      this.tail = null;
    }

    return deletedHead;
  }

  fromArray(values: T[]) {
    values.forEach(value => this.append(value)); // Append all values sequentially
    return this;
  }

  toArray() {
    const nodes = [];
    let currentNode = this.head;

    // Collect all nodes from head to tail
    while (currentNode) {
      nodes.push(currentNode);
      currentNode = currentNode.next;
    }

    return nodes;
  }

  toString(callback?: Function) {
    return this.toArray()
      .map(node => node.toString(callback)) // Format each node to string
      .toString();
  }

  reverse() {
    // Classic pointer swap algorithm:
    // For each node: swap next ↔ previous
    let currNode = this.head;
    let prevNode = null;
    let nextNode = null;

    while (currNode) {
      nextNode = currNode.next;           // Save next pointer
      prevNode = currNode.previous;       // Save previous pointer (optional)

      currNode.next = prevNode;           // Swap next
      currNode.previous = nextNode;       // Swap previous

      prevNode = currNode;                // Move prevNode forward
      currNode = nextNode;                // Move current forward
    }

    this.tail = this.head;                // Old head becomes new tail
    this.head = prevNode;                 // Final processed node becomes new head

    return this;
  }
}

const b = new DoublyLinkedList<number>()

b.append(1)
b.prepend(2)
b.append(3)
b.prepend(-2)
b.append(4)

console.log(b.toString())
