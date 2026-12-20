import sum from "./sum.js";


// writing multiple unit tests under describe

describe("test for sum fnx", () => {

    // unit test for sum function 

    test("adds 2 + 2 equal to 4", () => {
        expect(sum(2,2)).toBe(4);
    });
    
    // another unit test
    test("adds -5 + -5 equal to -10", () => {
        expect(sum(-5,-5)).toBe(-10);
    });

})


// unit test for sum function 

test("adds 2 + 2 equal to 4", () => {
    expect(sum(2,2)).toBe(4);
});