let str = "loveleetcode";
for (let i = 0; i < str.length; i++) {
    if (str[i] !== -1) {
        let count = 0;
        for (let j = i + 1; j < str.length; j++) {
            if (str[i] == str[j]) {
                count++;
                str[j] = -1;
            }
        }
        if (count === 0) {
            console.log(i);
            break;
        }

        // console.log(str[i], "=", count);

    }
}