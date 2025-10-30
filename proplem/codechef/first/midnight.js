// Chef's most anticipated game, Empty Knight: Wool Aria, released on September 
// 4 4-th at midnight.Since the instant it released, Chef has been playing it non-stop, 
// and completely lost track of time. If the current date is the 
// X-th of September, and the current time is  H hours past midnight, how many hours has Chef been playing? 
// Note that each day has  24 hours.
// Input
// The first line of the input contains two integers 
// X  and  H  (4≤X≤30,0≤H<24) — the current date and time.
// Output
// Print a single integer — the number of hours Chef has been playing Empty Knight: Wool Aria.
// Example
// Sample Input 1
// 5 10
// Sample Output 1
// 34
// Sample Input 2
// 4 18
// Sample Output 2
// 18
// Sample Input 3
// 10 2
// Sample Output 3
// 146
// Explanation
// In the first example, Chef has been playing for 1 day and 10 hours, which is a total of 34 hours.
// In the second example, Chef has been playing for 18 hours.
// In the third example, Chef has been playing for 6 days and 2 hours, which is a total of 146 hours.

    let hours = h;
    let day = x - 4;
    day = day * 24;
    console.log(hours+day);//170
    
