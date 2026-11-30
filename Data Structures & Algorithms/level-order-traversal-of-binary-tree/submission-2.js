/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number[][]}
     */
    levelOrder(root) {
        if (!root) return [];

        const res = [];
        let q = [root];

        while (q.length) {
            const nextQ = [];
            const level = [];
            for (const node of q) {
                level.push(node.val);
                if (node.left) {
                    nextQ.push(node.left);
                }

                if (node.right) {
                    nextQ.push(node.right);
                }
            }
            q = nextQ;
            res.push(level);
        }
        
        return res;
    }
}
