import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = 'AIzaSyDI9NFtwhx4LMG5u0d5CMqgN-4o7iNjQgs';
const ai = new GoogleGenerativeAI(API_KEY);

async function testModel(modelName) {
    console.log(`\nTesting model: ${modelName}`);
    try {
        const model = ai.getGenerativeModel({ model: modelName });
        const result = await model.generateContent("Hello, respond with 'OK'");
        console.log("SUCCESS!", result.response.text());
    } catch (err) {
        console.error("FAIL:", err.message);
    }
}

async function runTests() {
    await testModel("gemini-flash-latest");
    await testModel("gemini-2.0-flash");
    await testModel("gemini-3.1-pro-preview");
}

runTests();
