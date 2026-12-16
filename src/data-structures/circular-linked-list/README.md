# Circular Linked List

_Read this in other languages:_
[_简体中文_](README.zh-CN.md),
[_Русский_](README.ru-RU.md),
[_日本語_](README.ja-JP.md),
[_Português_](README.pt-BR.md),
[_한국어_](README.ko-KR.md),
[_Español_](README.es-ES.md),
[_Türkçe_](README.tr-TR.md),
[_Українська_](README.uk-UA.md)

In computer science, a **circular linked list** is a variation of a linked list in which the last node points back to the first node, forming a circle. There is no null at the end. A circular linked list can be a singly circular linked list or a doubly circular linked list.

![Circular Linked List](./images/circular-linked-list.jpeg)

*Made with [okso.app](https://okso.app)*

## Advantages

- **Circular Iteration**: Enables seamless circular iteration, valuable for cyclic data processing needs.
- **Efficient Queue Implementation**: Forms the foundation for circular queues, allowing for efficient enqueue and dequeue operations without element shifting.
- **Memory Management**: Simplifies cyclic reference handling in memory management tasks like garbage collection.
- **Any Node Can Be Starting Point**: Since there is no head or tail in a conceptual sense, any node can be used as a starting point.

## Pseudocode for Basic Operations

### Append (Insert at End)

```text
Append(value)
  Pre: value is the value to add to the list
  Post: value has been placed at the tail of the list
  n ← node(value)
  if head = ø
    head ← n
    tail ← n
    n.next ← head  // Make it circular
  else
    tail.next ← n
    tail ← n
    tail.next ← head  // Maintain circular reference
  end if
end Append
```

### Prepend (Insert at Beginning)

```text
Prepend(value)
  Pre: value is the value to add to the list
  Post: value has been placed at the head of the list
  n ← node(value)
  n.next ← head
  head ← n
  if tail = ø
    tail ← n
  end if
  tail.next ← head  // Maintain circular reference
end Prepend
```

### Delete

```text
Delete(value)
  Pre: value is the value to remove from the list
  Post: value is removed from the list, true, otherwise false
  if head = ø
    return false
  end if

  // Handle deletion of head nodes with matching value
  while head ≠ ø and head.value = value
    deletedNode ← head
    head ← head.next
    tail.next ← head  // Maintain circular reference
  end while

  currentNode ← head
  if currentNode ≠ ø
    // Delete matching nodes in the middle/end
    while currentNode.next ≠ head
      if currentNode.next.value = value
        deletedNode ← currentNode.next
        currentNode.next ← currentNode.next.next
      else
        currentNode ← currentNode.next
      end if
    end while
  end if

  // Update tail if it was deleted
  if tail.value = value
    tail ← currentNode
    tail.next ← head  // Maintain circular reference
  end if

  if head = ø
    tail ← ø
  end if

  return deletedNode
end Delete
```

### Search

```text
Contains(value)
  Pre: value is the value to search for
  Post: the item is either in the circular linked list, true; otherwise false
  if head = ø
    return false
  end if

  n ← head
  do
    if n.value = value
      return true
    end if
    n ← n.next
  while n ≠ head

  return false
end Contains
```

### Traverse

```text
Traverse(head)
  Pre: head is the head node in the list
  Post: the items in the list have been traversed
  if head = ø
    return
  end if

  n ← head
  do
    yield n.value
    n ← n.next
  while n ≠ head
end Traverse
```

## Complexities

### Time Complexity

| Access    | Search    | Insertion | Deletion  |
| :-------: | :-------: | :-------: | :-------: |
| O(n)      | O(n)      | O(1)      | O(n)      |

### Space Complexity

O(n)

## References

- [Wikipedia](https://en.wikipedia.org/wiki/Linked_list#Circular_linked_list)
- [YouTube](https://www.youtube.com/watch?v=njTh_OwMljA&index=2&t=1s&list=PLLXdhg_r2hKA7DPDsunoDZ-Z769jWn4R8)