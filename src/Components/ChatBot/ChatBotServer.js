require('dotenv').config({ path: 'D:/projects/PROJECT CTS/emailassistant/.env' });

// Summarisation
async function Summarisation(data) {
	const response = await fetch(
		"https://router.huggingface.co/hf-inference/models/sshleifer/distilbart-cnn-12-6",
		{
			headers: {
				Authorization: `Bearer ${process.env.HF_TOKEN}`,
				"Content-Type": "application/json",
			},
			method: "POST",
			body: JSON.stringify(data),
		}
	);
	const result = await response.json();
	return result;
}

// Summarisation({ inputs: "The tower is 324 metres (1,063 ft) tall, about the same height as an 81-storey building, and the tallest structure in Paris. Its base is square, measuring 125 metres (410 ft) on each side. During its construction, the Eiffel Tower surpassed the Washington Monument to become the tallest man-made structure in the world, a title it held for 41 years until the Chrysler Building in New York City was finished in 1930. It was the first structure to reach a height of 300 metres. Due to the addition of a broadcasting aerial at the top of the tower in 1957, it is now taller than the Chrysler Building by 5.2 metres (17 ft). Excluding transmitters, the Eiffel Tower is the second tallest free-standing structure in France after the Millau Viaduct." }).then((response) => {
//     console.log(JSON.stringify(response));
// });

// LLM GENERATION
async function query(data) {
	const response = await fetch(
		"https://router.huggingface.co/v1/chat/completions",
		{
			headers: {
				Authorization: `Bearer ${process.env.HF_TOKEN}`,
				"Content-Type": "application/json",
			},
			method: "POST",
			body: JSON.stringify(data),
		}
	);
	const result = await response.json();
	return result;
}

// query({ 
//     messages: [
//         {
//             role: "user",
//             content: "What is the capital of France?",
//         },
//     ],
//     model: "meta-llama/Llama-3.1-8B-Instruct:fireworks-ai",
// }).then((response) => {
//     console.log(JSON.stringify(response));
// });

module.exports = {
    Summarisation,
    query
};