class LinkedListNode<T extends unknown> {
  public value: T;
  public next: LinkedListNode<T> | null;

  constructor(value: T, next: LinkedListNode<T> | null = null) {
    this.value = value // list value
    this.next = next // reference to next node or null
  }

  public toString(callback?: Function) {
    return callback ? callback(this.value) : `${this.value}` // Allows custom string formatting of the node's value
  }
}

class LinkedList<T extends unknown> {
  public head: LinkedListNode<T> | null;
  public tail: LinkedListNode<T> | null;

  constructor() {
    this.head = null; // First element of the list
    this.tail = null; // Last element of the list
  }

  public prepend(value: T) { // Inserts a new element at the beginning (O(1))
    const node = new LinkedListNode(value, this.head) // New node, next → current head
    this.head = node // New node becomes the new head
    if (!this.tail) { // If list was empty — tail must also be updated
      this.tail = node;
    }
    return this;
  }


  public append(value: T) { // Inserts a new element at the end (O(1))
    const node = new LinkedListNode(value) // New node with next = null

    if (!this.head || !this.tail) {  // If list is empty — new node is head and tail
      this.head = node;
      this.tail = node;
      return this;
    }

    this.tail.next = node; // Old tail now points to the new node
    this.tail = node; // Update tail reference

    return this;
  }

  public delete(value: T) { // Deletes all nodes with the given value (O(n))
    if (!this.head) { // Empty list — nothing to delete
      return null;
    }
    let deletedNode = null;

    while (this.head && this.head.value === value) { // Delete matching nodes at the start of the list
      deletedNode = this.head; // Save deleted node
      this.head = this.head.next;  // Move head forward
    }

    let currentNode = this.head;
    if (currentNode !== null) { // Traverse the rest of the list
      while (currentNode.next) {
        if (currentNode.next.value === value) {
          deletedNode = currentNode.next; // Node marked for deletion
          currentNode.next = currentNode.next.next; // Skip over the deleted node
        } else {
          currentNode = currentNode.next; // Move to next node
        }
      }
    }

    if (this.tail && this.tail.value === value) { // Update tail if needed
      this.tail = currentNode;
    }

    return deletedNode;
  }

  public find(value: T) { //Find node with given value O(n)
    if (!this.head) {  // Empty list — nothing to search
      return null;
    }

    let currentNode: LinkedListNode<T> | null = this.head;

    while (currentNode) {
      if (value !== undefined && currentNode.value === value) {
        return currentNode;  // Found matching node
      }
      currentNode = currentNode.next; // Move to next node
    }

    return null; // Value not found
  }

  public deleteTail() { // O(1)
    if (!this.tail) {
      return null; // Empty list
    }

    const deletedTail = this.tail;

    if (this.head === this.tail) { // If list contains only one node
      this.head = null;
      this.tail = null;
      return deletedTail;
    }

    // Find the second-to-last node
    let currentNode = this.head;
    while (currentNode?.next) {
      if (!currentNode.next.next) { // next → last node
        currentNode.next = null; // Remove link to the last node
      } else {
        currentNode = currentNode.next; // Move to next
      }
    }

    this.tail = currentNode; // New tail is the previous node

    return deletedTail;
  }

  public deleteHead() { // 0(1)
    if (!this.head) { // Empty list
      return null;
    }

    const deletedHead = this.head;

    if (this.head.next) { // If more than one node
      this.head = this.head.next; // Move head forward
    } else {
      this.head = null;  // List becomes empty
      this.tail = null;
    }

    return deletedHead;
  }

  public fromArray(values: T[]) { // O(n)
    values.forEach(value => this.append(value)); // Append values one by one

    return this;
  }

  public toArray() { //O(n)
    const nodes = [];

    let currentNode = this.head;

    while (currentNode) {
      nodes.push(currentNode); // Collect node
      currentNode = currentNode.next; // Move to next
    }

    return nodes;
  }

  public toString(callback?: Function) {
    return this.toArray() // Convert list to array of nodes
      .map(node => node.toString(callback)) // Convert each node to string
      .toString(); // Return final string
  }
}

const a = new LinkedList<number>()
a.append(1)
a.prepend(0)
a.prepend(-1)
a.prepend(-2)
a.append(2)

console.log(a.toString())
