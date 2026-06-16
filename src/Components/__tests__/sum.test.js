import { sum } from "../sum"

test("calculate sum of two numbers",()=>{
    const result = sum(5,7);

    //Assertion
    expect(result).toBe(12);
});