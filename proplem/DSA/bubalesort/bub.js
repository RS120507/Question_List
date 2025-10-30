// Bubble Sort Function
function bubbleSort(arr) {
    let n = arr.length;

    // Outer loop for passes
    for (let i = 0; i < n - 1; i++) {
        // Inner loop for comparing adjacent elements
        for (let j = 0; j < n - i - 1; j++) {
            // If the current element is greater than the next, swap them
            if (arr[j] > arr[j + 1]) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }

    return arr;
}

// Example usage
let numbers = [5, 2, 8, 3];
console.log("Before sorting:", numbers);
console.log("After sorting:", bubbleSort(numbers));


// Initial:    5   2   8   3
// Pass 1:     2   5   3   8
// Pass 2:     2   3   5   8
// Sorted:     2   3   5   8

