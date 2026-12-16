export default class CircularLinkedListNode {
  /**
   * @param {*} value
   * @param {CircularLinkedListNode} [next]
   */
  constructor(value, next = null) {
    this.value = value;
    this.next = next;
  }

  /**
   * @param {function} [callback]
   * @return {string}
   */
  toString(callback) {
    return callback ? callback(this.value) : `${this.value}`;
  }
}
