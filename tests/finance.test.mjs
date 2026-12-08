import test from "node:test";import assert from "node:assert/strict";import {calculateCommissionMinor} from "../lib/finance.mjs";
test("default platform commission is 5 percent in minor units",()=>{assert.equal(calculateCommissionMinor(100000n),5000n);});
test("commission rounds half up without floating point",()=>{assert.equal(calculateCommissionMinor(101n,500),5n);assert.equal(calculateCommissionMinor(110n,500),6n);});
test("zero commission remains zero",()=>{assert.equal(calculateCommissionMinor(25000n,0),0n);});
test("rejects invalid commission rates",()=>{assert.throws(()=>calculateCommissionMinor(1000n,-1),RangeError);assert.throws(()=>calculateCommissionMinor(1000n,10001),RangeError);});
test("rejects negative gross amounts",()=>{assert.throws(()=>calculateCommissionMinor(-1n,500),RangeError);});