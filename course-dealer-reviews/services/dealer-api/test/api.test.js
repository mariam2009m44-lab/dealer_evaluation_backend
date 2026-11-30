const test=require("node:test");const assert=require("node:assert/strict");const {analyze}=require("../server.js");
test("sentiment analyzer classifies positive phrases",()=>{assert.equal(analyze("great service").sentiment,"positive")});
test("sentiment analyzer classifies negative phrases",()=>{assert.equal(analyze("bad and slow").sentiment,"negative")});
test("neutral phrase remains neutral",()=>{assert.equal(analyze("The car is blue").sentiment,"neutral")});
