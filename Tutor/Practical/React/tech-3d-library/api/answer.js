const apiKey = process.env.OPENAI_API_KEY;
const model = process.env.OPENAI_MODEL;
console.log(apiKey ? "API Key Available" : "API Key Missing");