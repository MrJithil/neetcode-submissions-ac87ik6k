/**
 * Definition for singly-linked list.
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
        if(lists.length < 1){
            return null;
        }
        
        while (lists.length > 1) {
            let mergedLists = [];
            for (let i = 0; i < lists.length; i += 2) {
                let l1 = lists[i];
                let l2 = (i + 1 < lists.length) ? lists[i + 1] : null;
                mergedLists.push(this.mergeTwoList(l1, l2));
            }
            lists = mergedLists;
        }

        return lists[0];
    }

    mergeTwoList(first, second){
        let head = new ListNode(0, null);
        let res = head;
        let left = first;
        let right = second;

        while(left && right){
            if(left.val <= right.val){
                res.next = left;
                left = left.next;
            }
            else{
                res.next = right;
                right = right.next;
            }
            res = res.next;
        }

        if(left) res.next = left;
        if(right) res.next = right;

        return head.next;
    }
}