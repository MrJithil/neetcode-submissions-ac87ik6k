/**
 * Definition for singly-linked lists.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode[]} lists
     * @return {ListNode}
     */
    mergeKLists(lists) {
        if (!lists.length) return null;

        let round = 1;

        while (round < lists.length) {
            for (let i = 0; i + round < lists.length; i += round * 2) {
                lists[i] = this.mergeTwoList(lists[i], lists[i + round]);
            }
            round *= 2;
        }

        return lists[0];
    }

    mergeTwoList(first, second) {
        let head = new ListNode(0, null);
        let res = head;
        let left = first;
        let right = second;

        while (left && right) {
            if (left.val <= right.val) {
                res.next = left;
                left = left.next;
            } else {
                res.next = right;
                right = right.next;
            }
            res = res.next;
        }

        if (left) res.next = left;
        if (right) res.next = right;

        return head.next;
    }
}
