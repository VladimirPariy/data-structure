//FIFO

class Node<T> {
  public next: Node<T> | null = null;
  public value: T

  constructor(value: T) {
    this.value = value
  }
}


class Queue<T> {
  private head: Node<T> | null = null;
  private tail: Node<T> | null = null;
  private length: number = 0;

  enqueue(value: T) {
    const newNode = new Node(value); //create new Node
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;

    } else {
      this.tail!.next = newNode; // Updates  the next tail to the node created
      this.tail = newNode; // The tail of the Queue then becomes the node created
    }

    this.length++; //increase length
    return this
  }

  dequeue() {
    if (!this.head) return null;

    const removedValue = this.head.value; // We store the head in order not to lose track of it
    this.head = this.head.next; // Update the the head to the next node

    if (this.head === null) { //if no head - no tail
      this.tail = null;
    }

    this.length--;  //decrease length
    return removedValue; // Return the value of the head
  }

  peek() { //Returns the item at the front of the queue.
    if (!this.head) return null;

    return this.head.value;
  }


  isEmpty() {
    return !this.head;
  }


  size() {
    return this.length;
  }
}

const d = new Queue<string>();

d.enqueue("first");
d.enqueue("second");
d.enqueue("third");

console.log("First elem:", d.peek());
console.log("Queue size:", d.size());

console.log("Dequeue elem:", d.dequeue());
console.log("First elem after:", d.peek());

d.dequeue();
d.dequeue();
console.log("Is queue empty?", d.isEmpty());
console.log("Try to dequeue from empty queue:", d.dequeue());
