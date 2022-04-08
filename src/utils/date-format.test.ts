import dateFormat from "./date-format"

describe("Util - dateFormat", () => {
    it("should return right data", () => {
        expect(dateFormat("2022-04-06")).toEqual("Apr 6th, 2022")
    })
})