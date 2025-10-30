function selectionSort(arr) {
    let n = arr.length;

    for (let i = 0; i < n - 1; i++) {
        let minIndex = i; // Assume the current index is the smallest

        // Find the minimum element in remaining array
        for (let j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIndex]) {
                minIndex = j;
            }
        }

        // Swap the found minimum with the first unsorted element
        let temp = arr[i];
        arr[i] = arr[minIndex];
        arr[minIndex] = temp;
    }

    return arr;
}

// Example usage
let numbers = [5, 2, 8, 3];
console.log("Before sorting:", numbers);
console.log("After sorting:", selectionSort(numbers));




// Initial:    5  2  8  3
// Step 1:     2  5  8  3  (2 is smallest → swapped with 5)
// Step 2:     2  3  8  5  (3 is smallest → swapped with 5)
// Step 3:     2  3  5  8  (5 is smallest → swapped with 8)
// Sorted:     2  3  5  8

