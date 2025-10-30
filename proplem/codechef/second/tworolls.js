/*
Problem Statement:
Chef's most anticipated game, Empty Knight: Wool Aria, released on September 4th at midnight.
Since the instant it released, Chef has been playing it non-stop and completely lost track of time.

Given:
- The current date is the X-th of September.
- The current time is H hours past midnight.

Task:
Calculate how many hours Chef has been playing the game.

Constraints:
- 4 ≤ X ≤ 30
- 0 ≤ H < 24
- Each day has 24 hours.

Input:
Two integers X and H.

Output:
Print a single integer — the number of hours Chef has been playing.

Examples:
Input: 5 10
Output: 34

Input: 4 18
Output: 18

Input: 10 2
Output: 146
*/


 let [X, Y] = line[i].split(" ").map(Number);
        let T = 50;
        let result = "No";
        for (let i = Y; i < Y + 6; i++) {
            for (let j = Y; j < Y + 6; j++) {
                if (X + i + j == T) {
                    result = "Yes";
                }
            }
        }

        console.log(result);