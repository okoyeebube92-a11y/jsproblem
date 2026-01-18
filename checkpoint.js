/*
 Problem 1:
 Given two sets (arrays), find the sum of elements
 that are present in one set but NOT in the other.
*/

function sumDistinctElements(set1, set2) {
    let sum = 0;

    // Check elements in set1 that are not in set2
    for (let i = 0; i < set1.length; i++) {
        let found = false;

        for (let j = 0; j < set2.length; j++) {
            if (set1[i] === set2[j]) {
                found = true;
                break;
            }
        }

        if (!found) {
            sum += set1[i];
        }
    }

    // Check elements in set2 that are not in set1
    for (let i = 0; i < set2.length; i++) {
        let found = false;

        for (let j = 0; j < set1.length; j++) {
            if (set2[i] === set1[j]) {
                found = true;
                break;
            }
        }

        if (!found) {
            sum += set2[i];
        }
    }

    return sum;
}

// Example usage
const set1 = [3, 1, 7, 9];
const set2 = [2, 4, 1, 9, 3];
console.log(sumDistinctElements(set1, set2)); // Output: 13

/*
 Procedure-style dot product
 Result is stored inside an object (reference simulation)
*/

function dotProductProcedure(v1, v2, result) {
    result.ps = 0;

    for (let i = 0; i < v1.length; i++) {
        result.ps += v1[i] * v2[i];
    }
}

function checkOrthogonalityProcedure(vectorPairs) {
    for (let i = 0; i < vectorPairs.length; i++) {
        const v1 = vectorPairs[i][0];
        const v2 = vectorPairs[i][1];

        let result = { ps: 0 };
        dotProductProcedure(v1, v2, result);

        if (result.ps === 0) {
            console.log("Vectors are orthogonal");
        } else {
            console.log("Vectors are not orthogonal");
        }
    }
}

// Example usage
checkOrthogonalityProcedure([
    [[1, 2, 3], [-6, 3, 0]],
    [[1, 1], [1, 1]]
]);

function checkOrthogonalityFunction(vectorPairs) {
    for (let i = 0; i < vectorPairs.length; i++) {
        const v1 = vectorPairs[i][0];
        const v2 = vectorPairs[i][1];

        const ps = dotProductFunction(v1, v2);

        if (ps === 0) {
            console.log("Vectors are orthogonal");
        } else {
            console.log("Vectors are not orthogonal");
        }
    }
}

// Example usage
checkOrthogonalityFunction([
    [[2, -1], [1, 2]],
    [[3, 4], [5, 6]]
]);
