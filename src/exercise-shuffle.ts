type ExerciseShuffleApi = Readonly<{
    shuffleArray<T>(items: readonly T[] | null | undefined, random?: () => number): T[];
    shuffleOrderWords(words: readonly string[], correctOrder?: readonly string[] | null, random?: () => number): string[];
}>;
type ExerciseShuffleRoot = typeof globalThis & { ExerciseShuffle?: ExerciseShuffleApi };
(function (global: ExerciseShuffleRoot) {
    'use strict';
    function shuffleArray<T>(items: readonly T[] | null | undefined, random: () => number = Math.random): T[] {
        const shuffled = Array.from(items || []);
        for (let index = shuffled.length - 1; index > 0; index--) {
            const swapIndex = Math.floor(random() * (index + 1));
            [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
        }
        return shuffled;
    }
    function shuffleOrderWords(words: readonly string[], correctOrder?: readonly string[] | null, random: () => number = Math.random): string[] {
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
})(window as ExerciseShuffleRoot);
