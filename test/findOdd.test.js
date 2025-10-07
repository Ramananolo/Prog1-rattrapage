const { expect } = require("chai");
const findOdd = require("../findOdd");

describe("findOdd", () => {
    it("return 7", () => {
        expect(findOdd([7])).to.equal(7);
    });

    it("return 0", () => {
        expect(findOdd([0, 1, 0, 1, 0])).to.equal(0);
    });

    it("return 4", () => {
        expect(findOdd([1,2,2,3,3,3,4,3,3,3,2,2,1])).to.equal(4);
    });
});