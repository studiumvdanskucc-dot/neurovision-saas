// The three NeuroVision questionnaires, as they appear in the app, and the
// audience filters people can choose from. `demo` holds made-up results for the
// landing-page demo only: five shares (disagree to agree) for scale questions,
// labelled shares for choice questions and short replies for open ones.
export type SurveyQuestion =
  | { type: "scale"; text: string; demo: readonly number[] }
  | { type: "choice"; text: string; demo: readonly (readonly [string, number])[] }
  | { type: "open"; text: string; demo: readonly string[] };

export type Survey = { key: string; name: string; summary: string; basis: string; questions: readonly SurveyQuestion[] };

export const surveys: readonly Survey[] = [
  {
    key: "emotion", name: "Emotional Response",
    summary: "Examines how people feel about the design: their visceral, behavioural and reflective reactions to its colours, tone, content and mood.",
    basis: "Norman’s Emotional Design theory, Russell’s Circumplex Model of Affect and pleasure-arousal-dominance frameworks",
    questions: [
      { type: "scale", text: "I feel positive emotions (e.g. happy, excited) when seeing this design.", demo: [5, 12, 27, 38, 18] },
      { type: "scale", text: "This design makes me feel calm and comfortable.", demo: [14, 29, 33, 18, 6] },
      { type: "scale", text: "The colors and imagery in this design are appealing.", demo: [5, 9, 22, 41, 23] },
      { type: "scale", text: "This design evokes a strong emotion (positive or negative).", demo: [7, 16, 30, 32, 15] },
      { type: "scale", text: "I feel intrigued or curious about the content.", demo: [6, 15, 26, 36, 17] },
      { type: "choice", text: "Which emotion best describes your reaction?", demo: [["Motivated", 44], ["Curious", 27], ["Indifferent", 18], ["Confused", 11]] },
      { type: "choice", text: "Does this design feel warm/friendly or cold/impersonal?", demo: [["Warm/friendly", 41], ["Cold/impersonal", 59]] },
      { type: "open", text: "In one or two words, what emotion does this design evoke? Why?", demo: ["“Determination. She looks like she won’t stop.”", "“Restless. The letters keep pulling me away from her.”"] },
    ],
  },
  {
    key: "brand", name: "Brand Perception",
    summary: "Measures trust, professionalism and the identity people perceive behind the design, and checks whether its look supports a positive view of the brand.",
    basis: "Halo effect theory and brand personality dimensions (Aaker, 1997)",
    questions: [
      { type: "scale", text: "This design makes the brand seem trustworthy.", demo: [4, 9, 29, 39, 19] },
      { type: "scale", text: "The design gives me confidence in the brand’s professionalism.", demo: [4, 11, 24, 40, 21] },
      { type: "scale", text: "The visual style is consistent with what I would expect from this brand.", demo: [3, 8, 19, 43, 27] },
      { type: "scale", text: "The brand seems sincere and authentic.", demo: [6, 14, 34, 32, 14] },
      { type: "scale", text: "I would consider buying a product from this brand.", demo: [6, 11, 28, 35, 20] },
      { type: "choice", text: "Which brand personality fits this design?", demo: [["Competent", 34], ["Exciting", 31], ["Rugged", 24], ["Sincere", 11]] },
      { type: "choice", text: "Does the brand feel more traditional or innovative?", demo: [["Traditional", 38], ["Innovative", 62]] },
      { type: "open", text: "Describe the brand in one word, based on this design.", demo: ["“Driven.”", "“Confident.”", "“Serious.”"] },
    ],
  },
  {
    key: "clarity", name: "Message Clarity",
    summary: "Evaluates how efficiently the design communicates. It tests legibility, structure and whether people keep the key message.",
    basis: "Cognitive Load Theory and UX heuristics (Nielsen, 1994)",
    questions: [
      { type: "scale", text: "The main message is easy to understand.", demo: [12, 26, 27, 24, 11] },
      { type: "scale", text: "Important elements like headlines and calls-to-action stand out clearly.", demo: [16, 30, 25, 20, 9] },
      { type: "scale", text: "The layout feels organized and uncluttered.", demo: [10, 22, 28, 28, 12] },
      { type: "scale", text: "Text is legible and readable in context.", demo: [18, 32, 24, 18, 8] },
      { type: "scale", text: "I was able to find the most important information quickly.", demo: [13, 28, 27, 22, 10] },
      { type: "choice", text: "Which part caught your eye first?", demo: [["The runner", 61], ["The headline", 26], ["The logo", 7], ["The background", 6]] },
      { type: "choice", text: "What information would you most likely remember?", demo: [["The runner", 45], ["The brand", 29], ["The message", 26]] },
      { type: "open", text: "What was the most confusing element, if any?", demo: ["“The headline. I had to piece it together letter by letter.”", "“The small line at the bottom. I almost missed it.”"] },
    ],
  },
];

export const questionTypes = { scale: "Scale 1–5", choice: "Choice", open: "Open" } as const;

export const ageGroups = ["18–24", "25–34", "35–44", "45–54", "55–64", "65+"] as const;
export const incomeLevels = ["Low", "Below Average", "Average", "Above Average", "High"] as const;
export const educationLevels = ["No Formal Education", "Middle School", "High School", "Bachelor’s Degree", "Master’s Degree", "Doctorate"] as const;
export const demoCountries = ["Argentina", "Australia", "Austria", "Belgium", "Brazil", "Canada", "Chile", "China", "Croatia", "Czech Republic", "Denmark", "Egypt", "Estonia", "Finland", "France", "Germany", "Greece", "Hungary", "India", "Indonesia", "Ireland", "Italy", "Japan", "Kenya", "Latvia", "Lithuania", "Mexico", "Netherlands", "New Zealand", "Nigeria", "Norway", "Poland", "Portugal", "Romania", "Singapore", "Slovakia", "Slovenia", "South Africa", "South Korea", "Spain", "Sweden", "Switzerland", "Turkey", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Vietnam"] as const;
