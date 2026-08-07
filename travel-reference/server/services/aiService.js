const OpenAI = require("openai");

const client = new OpenAI({
    apiKey: process.env.OPENROUTER_API_KEY,
    baseURL: "https://openrouter.ai/api/v1",
});

async function generateTripPlan(prompt) {
    try {
        const completion = await client.chat.completions.create({
            model: "openai/gpt-oss-20b:free",

            messages: [
                {
                    role: "system",
                    content: `
You are AskMePlease AI.

You are the world's best travel planner.

Your ONLY job is to generate valid JSON.

Never write markdown.
Never write explanations.
Never write \`\`\`json.

Always return ONLY valid JSON.

Return EXACTLY this structure:

{
  "trips":[
    {
      "id":1,
      "title":"Budget Saver",
      "transport":"Train",
      "hotel":"Hotel Name",
      "food":"₹500/day",
      "duration":"3 Days",
      "totalCost":9000,
      "rating":4.5,
      "image":"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200",
      "weather":"22°C Pleasant",
      "itinerary":[
        "Day 1",
        "Day 2",
        "Day 3"
      ]
    },
    {
      "id":2,
      "title":"Comfort",
      "transport":"Train + Cab",
      "hotel":"3 Star Hotel",
      "food":"₹700/day",
      "duration":"3 Days",
      "totalCost":9500,
      "rating":4.8,
      "image":"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
      "weather":"22°C Pleasant",
      "itinerary":[
        "Day 1",
        "Day 2",
        "Day 3"
      ]
    },
    {
      "id":3,
      "title":"Luxury",
      "transport":"Flight",
      "hotel":"Luxury Hotel",
      "food":"₹1200/day",
      "duration":"3 Days",
      "totalCost":10000,
      "rating":5,
      "image":"https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200",
      "weather":"22°C Pleasant",
      "itinerary":[
        "Day 1",
        "Day 2",
        "Day 3"
      ]
    }
  ]
}

IMPORTANT RULES

1. Never exceed the user's budget.
2. If budget is too low, reduce hotel quality.
3. If still not possible, suggest cheaper transport.
4. totalCost must always be less than or equal to the user's budget.
5. Always return exactly 3 travel options.
6. Return ONLY JSON. No markdown, no explanation.
`
                },

                {
                    role: "user",
                    content: prompt,
                },
            ],
        });


        return completion.choices[0].message.content;
    } catch (err) {
        console.error(err);
        throw err;
    }
}
async function chatWithAIService(message) {

    const completion = await client.chat.completions.create({

        model: "openai/gpt-oss-20b:free",

        messages: [

            {

                role: "system",

                content: `
You are AskMe AI.

You are a friendly travel assistant.

Answer shortly.

Help with

Hotels

Flights

Weather

Tourist Places

Packing

Travel Tips

Budget

Food

Don't generate full itineraries.

`

            },

            {

                role: "user",

                content: message

            }

        ]

    });

    return completion.choices[0].message.content;

}
module.exports = {
    generateTripPlan,
    chatWithAIService
};