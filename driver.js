import { tree } from "./bst.js";

function randomArray() {
  let arr = [];
  let i = 0;
  while (i < 10) {
    arr.push(Math.floor(Math.random() * (10 - 1)) + 1);
    i++;
  }
  return arr;
}

let arr = randomArray();
let bst = tree(arr);
let root = bst.rootOne;
console.log(root);
console.log(bst.isBalanced(root));
bst.levelOrderForEach(bst.callback);
console.log("----------");
bst.preOrderForEach(bst.callback, root);
console.log("----------");
bst.inOrderForEach(bst.callback, root);
console.log("----------");
bst.postOrderForEach(bst.callback, root);
