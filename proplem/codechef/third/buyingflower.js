/*
Problem: Buying Flowers

Chef wants to buy N flowers (N ≥ 2).
He can either:
- Pay 4 coins to receive 2 flowers, or
- Pay 5 coins to receive 3 flowers.
Both types of transactions can be repeated any number of times.

Task:
Find the minimum number of coins Chef needs to pay to buy exactly N flowers.

Input:
- The first line contains T, the number of test cases.
- Each test case contains one integer N, the number of flowers Chef wishes to buy.

Output:
- For each test case, output the minimum number of coins needed to buy N flowers.

Constraints:
1 ≤ T ≤ 100
2 ≤ N ≤ 100

Sample Input:
4
2
3
5
8

Sample Output:
4
5
9
14
*/



        let coin = 0;
        let v1 = Math.floor(N / 3);
        let v2 = N % 3;
        if (N % 3 == 1) {
            v1 = v1 - 1;
            v2 = v2 + 3;
        }
        v1 = v1 * 5;
        v2 = v2 * 2;
        sum = v1 + v2;

        console.log(sum);