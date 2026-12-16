import CircularLinkedListNode from './CircularLinkedListNode';
import Comparator from '../../utils/comparator/Comparator';

export default class CircularLinkedList {
  /**
   * @param {Function} [comparatorFunction]
   */
  constructor(comparatorFunction) {
    /** @var CircularLinkedListNode */
    this.head = null;

    /** @var CircularLinkedListNode */
    this.tail = null;

    this.compare = new Comparator(comparatorFunction);
  }

  /**
   * @param {*} value
   * @return {CircularLinkedList}
   */
  prepend(value) {
    // Make new node to be a head.
    const newNode = new CircularLinkedListNode(value, this.head);
    this.head = newNode;

    // If there is no tail yet let's make new node a tail.
    if (!this.tail) {
      this.tail = newNode;
    }

    // Make the list circular by connecting tail to head.
    this.tail.next = this.head;

    return this;
  }

  /**
   * @param {*} value
   * @return {CircularLinkedList}
   */
  append(value) {
    const newNode = new CircularLinkedListNode(value);

    // If there is no head yet let's make new node a head.
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
      newNode.next = this.head; // Make it circular

      return this;
    }

    // Attach new node to the end of linked list.
    this.tail.next = newNode;
    this.tail = newNode;

    // Make the list circular by connecting tail to head.
    this.tail.next = this.head;

    return this;
  }

  /**
   * @param {*} value
   * @return {CircularLinkedListNode}
   */
  delete(value) {
    if (!this.head) {
      return null;
    }

    let deletedNode = null;

    // If the head must be deleted then make next node that is different
    // from the head to be a new head.
    while (this.head && this.compare.equal(this.head.value, value)) {
      deletedNode = this.head;

      // If this is the only node in the list
      if (this.head.next === this.head) {
        this.head = null;
        this.tail = null;
        return deletedNode;
      }

      this.head = this.head.next;
      this.tail.next = this.head; // Maintain circular reference
    }

    let currentNode = this.head;

    if (currentNode !== null) {
      // If next node must be deleted then make next node to be a next next one.
      while (currentNode.next !== this.head) {
        if (this.compare.equal(currentNode.next.value, value)) {
          deletedNode = currentNode.next;
          currentNode.next = currentNode.next.next;
        } else {
          currentNode = currentNode.next;
        }
      }
    }

    // Check if tail must be deleted.
    if (this.tail && this.compare.equal(this.tail.value, value)) {
      this.tail = currentNode;
      this.tail.next = this.head; // Maintain circular reference
    }

    // If the list becomes empty
    if (!this.head) {
      this.tail = null;
    }

    return deletedNode;
  }

  /**
   * @param {Object} findParams
   * @param {*} findParams.value
   * @param {function} [findParams.callback]
   * @return {CircularLinkedListNode}
   */
  find({ value = undefined, callback = undefined }) {
    if (!this.head) {
      return null;
    }

    let currentNode = this.head;

    // Traverse the circular list
    do {
      // If callback is specified then try to find node by callback.
      if (callback && callback(currentNode.value)) {
        return currentNode;
      }

      // If value is specified then try to compare by value..
      if (value !== undefined && this.compare.equal(currentNode.value, value)) {
        return currentNode;
      }

      currentNode = currentNode.next;
    } while (currentNode !== this.head);

    return null;
  }

  /**
   * @return {CircularLinkedListNode}
   */
  deleteTail() {
    if (!this.tail) {
      // No tail to delete.
      return null;
    }

    const deletedTail = this.tail;

    if (this.head === this.tail) {
      // There is only one node in linked list.
      this.head = null;
      this.tail = null;

      return deletedTail;
    }

    // If there are many nodes in linked list...
    // Rewind to the node before the last one.
    let currentNode = this.head;
    while (currentNode.next !== this.tail) {
      currentNode = currentNode.next;
    }

    currentNode.next = this.head; // Make it circular
    this.tail = currentNode;

    return deletedTail;
  }

  /**
   * @return {CircularLinkedListNode}
   */
  deleteHead() {
    if (!this.head) {
      return null;
    }

    const deletedHead = this.head;

    if (this.head.next === this.head) {
      // Only one node in the list
      this.head = null;
      this.tail = null;
    } else {
      this.head = this.head.next;
      this.tail.next = this.head; // Maintain circular reference
    }

    return deletedHead;
  }

  /**
   * @param {*[]} values - Array of values that need to be converted to linked list.
   * @return {CircularLinkedList}
   */
  fromArray(values) {
    values.forEach((value) => this.append(value));

    return this;
  }

  /**
   * @return {CircularLinkedListNode[]}
   */
  toArray() {
    const nodes = [];

    if (!this.head) {
      return nodes;
    }

    let currentNode = this.head;
    do {
      nodes.push(currentNode);
      currentNode = currentNode.next;
    } while (currentNode !== this.head);

    return nodes;
  }

  /**
   * @param {function} [callback]
   * @return {string}
   */
  toString(callback) {
    return this.toArray().map((node) => node.toString(callback)).toString();
  }

  /**
   * Reverse a circular linked list.
   * @returns {CircularLinkedList}
   */
  reverse() {
    if (!this.head || this.head.next === this.head) {
      return this;
    }

    let currNode = this.head;
    let prevNode = this.tail; // In circular list, tail is the "previous" of head
    let nextNode = null;

    do {
      // Store next node.
      nextNode = currNode.next;

      // Change next node of the current node so it would link to previous node.
      currNode.next = prevNode;

      // Move prevNode and currNode nodes one step forward.
      prevNode = currNode;
      currNode = nextNode;
    } while (currNode !== this.head);

    // Reset head and tail.
    this.tail = this.head;
    this.head = prevNode;

    return this;
  }
}
