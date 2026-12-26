(function (global) {
    'use strict';
    /** @template T @param {readonly T[] | null | undefined} items @param {() => number} [random] @returns {T[]} */
    function shuffleArray(items, random = Math.random) {
        const shuffled = Array.from(items || []);
        for (let index = shuffled.length - 1; index > 0; index--) {
            const swapIndex = Math.floor(random() * (index + 1));
            [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
        }
        return shuffled;
    }
    /** @param {readonly string[]} words @param {readonly string[] | null | undefined} [correctOrder] @param {() => number} [random] @returns {string[]} */
    function shuffleOrderWords(words, correctOrder, random = Math.random) {
        const shuffled = shuffleArray(words, random);
        const expected = Array.isArray(correctOrder) ? correctOrder : words;
        if (shuffled.length > 1 && shuffled.length === expected.length &&
            shuffled.every((word, index) => word === expected[index])) {
            const swapIndex = shuffled.findIndex((word, index) => index > 0 && word !== shuffled[0]);
            if (swapIndex > 0) [shuffled[0], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[0]];
        }
        return shuffled;
    }
    global.ExerciseShuffle = Object.freeze({ shuffleArray, shuffleOrderWords });
})(window);
