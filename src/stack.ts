// LIFO

class Node<T> {
  public value: T
  public next: Node<T> | null = null

  constructor(value: T) {
    this.value = value;
  }
};

class Stack<T> {
  length: number = 0
  head: Node<T> | null = null

  push(val: T) {
    const newNode = new Node(val); //create new node

    if (!this.head) { //first elem
      this.head = newNode;
    } else {
      const temp = this.head; //get prev elem
      this.head = newNode; //replace head to new node
      this.head.next = temp; //add prev elem to next value
    };

    this.length++; //increase size
    return this;
  }

  pop() {
    if (!this.head) return null; //empty stack

    let temp = this.head; //get current elem
    this.head = this.head.next; //replace current elem to next

    this.length--; //decrease size
    return temp.value;
  }

  peek() {
    if (!this.head) return null;

    return this.head.value;
  }

  size() {
    return this.length;
  }
};


const c = new Stack<number>();
c.push(10);
c.push(20);
c.push(30);

console.log("Stack size:", c.size()); // Output: 3
console.log("Top element:", c.peek()); // Output: 30

console.log("Popped element:", c.pop()); // Output: 30
console.log("Stack size after pop:", c.size()); // Output: 2
console.log("Top element after pop:", c.peek()); // Output: 20

c.pop();
c.pop();
console.log("Is stack empty after popping all elements?", c.size()); // Output: true
