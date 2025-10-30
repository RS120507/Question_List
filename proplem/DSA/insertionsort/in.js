function insertionSort(arr) {
    for (let i = 1; i < arr.length; i++) {
        let key = arr[i];  // Element to insert
        let j = i - 1;

        // Move elements greater than key one step right
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }

        arr[j + 1] = key;  // Insert key at correct position
    }
    return arr;
}

// Example usage
let numbers = [5, 2, 8, 3];
console.log("Before sorting:", numbers);
console.log("After sorting:", insertionSort(numbers));


// Initial:    5  2  8  3
// Step 1:     5 | 2  8  3
// Step 2:     2  5 | 8  3
// Step 3:     2  5  8 | 3
// Step 4:     2  3  5  8
