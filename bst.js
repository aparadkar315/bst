import { mergeSort } from "../recursion/mergesort.js";

function node(value) {
  let rootValue = value;
  let left = null;
  let right = null;

  return { rootValue, left, right };
}

export function tree(arr) {
  function sortArr(arr) {
    const sortedArr = mergeSort(arr);
    for (let i = 0; i < sortedArr.length - 1; i++) {
      if (sortedArr[i] === sortedArr[i + 1]) {
        sortedArr.splice(i, 1);
        i--;
      }
    }
    return sortedArr;
  }

  let sorted = sortArr(arr);

  function buildTree(arr, start, end) {
    if (start > end) return null;
    let mid = Math.floor((start + end) / 2);
    const root = node(arr[mid]);
    root.left = buildTree(arr, start, mid - 1);
    root.right = buildTree(arr, mid + 1, end);
    return root;
  }

  function includes(value) {
    let currentRoot = rootOne;
    while (currentRoot !== null) {
      if (value === currentRoot.rootValue) {
        return true;
      }
      if (value < currentRoot.rootValue) {
        currentRoot = currentRoot.left;
      }
      if (value > currentRoot.rootValue) {
        currentRoot = currentRoot.right;
      }
    }
    return false;
  }

  function insert(root, value) {
    if (root === null) return node(value);
    if (value < root.rootValue) {
      root.left = insert(root.left, value);
    } else if (value > root.rootValue) {
      root.right = insert(root.right, value);
    }
    return root;
  }

  function getSuccessor(curr) {
    curr = curr.right;
    while (curr !== null && curr.left !== null);
    curr = curr.left;
    return curr;
  }

  function delNode(root, value) {
    if (root === null) return root;
    if (root.rootValue > value) {
      root.left = delNode(root.left, value);
    } else if (root.rootValue < value) {
      root.right = delNode(root.right, value);
    } else {
      if (root.left === null) return root.right;
      if (root.right === null) return root.left;
      const succ = getSuccessor(root);
      root.rootValue = succ.rootValue;
      root.right = delNode(root.right, succ.rootValue);
    }
    return root;
  }

  function levelOrderForEach(callback) {
    if (callback === undefined) {
      throw new Error("Callback is required");
    }
    let current = rootOne;
    if (current === null) return;
    let queue = [];
    queue.push(current);
    while (queue.length !== 0) {
      current = queue[0];
      if (current.left !== null) queue.push(current.left);
      if (current.right !== null) queue.push(current.right);
      callback(current);
      queue.shift();
    }
  }

  function preOrderForEach(callback, root) {
    if (callback === undefined) {
      throw new Error("Callback is required");
    }
    if (root === null) return;
    callback(root);
    preOrderForEach(callback, root.left);
    preOrderForEach(callback, root.right);
  }

  function inOrderForEach(callback, root) {
    if (callback === undefined) {
      throw new Error("Callback is required");
    }
    if (root === null) return;
    inOrderForEach(callback, root.left);
    callback(root);
    inOrderForEach(callback, root.right);
  }

  function postOrderForEach(callback, root) {
    if (callback === undefined) {
      throw new Error("Callback is required");
    }
    if (root === null) return;
    postOrderForEach(callback, root.left);
    postOrderForEach(callback, root.right);
    callback(root);
  }

  function findValue(value) {
    let currentRoot = rootOne;
    while (currentRoot !== null) {
      if (value === currentRoot.rootValue) {
        return currentRoot;
      }
      if (value < currentRoot.rootValue) {
        currentRoot = currentRoot.left;
      }
      if (value > currentRoot.rootValue) {
        currentRoot = currentRoot.right;
      }
    }
    return undefined;
  }

  function height(nodeWithValue) {
    let nodeHeight;
    if (nodeWithValue === null) {
      return 0;
    } else {
      nodeHeight =
        1 + Math.max(height(nodeWithValue.left), height(nodeWithValue.right));
      return nodeHeight;
    }
  }

  function calcHeight(value) {
    let nodeWithValue = findValue(value);
    if (nodeWithValue === undefined) {
      return undefined;
    }

    return height(nodeWithValue);
  }

  function calcDepth(value) {
    let counter = 0;
    let currentNode = rootOne;

    while (currentNode.rootValue !== value && currentNode !== null) {
      if (value < currentNode.rootValue) {
        currentNode = currentNode.left;
        counter++;
      } else {
        currentNode = currentNode.right;
        counter++;
      }
    }
    if (currentNode.rootValue === value) return counter;
    if (currentNode === null) return undefined;
  }

  function isBalanced(root) {
    if (root === null) return true;
    const leftHeight = height(root.left);
    const rightHeight = height(root.right);
    const dif = Math.abs(leftHeight - rightHeight);
    if (dif > 1) return false;
    return isBalanced(root.left) && isBalanced(root.right);
  }

  function callback(root) {
    console.log(root.rootValue);
  }

  function rebalance(root) {
    let newArr = [];

    function inOrder(root) {
      if (root === null) return;
      inOrder(root.left);
      newArr.push(root.rootValue);
      inOrder(root.right);
    }
    inOrder(root);
    return buildTree(newArr, 0, newArr.length - 1);
  }
  const rootOne = buildTree(sorted, 0, sorted.length - 1);

  return {
    rootOne,
    sorted,
    includes,
    insert,
    delNode,
    levelOrderForEach,
    preOrderForEach,
    inOrderForEach,
    postOrderForEach,
    calcHeight,
    calcDepth,
    isBalanced,
    rebalance,
    callback,
  };
}
