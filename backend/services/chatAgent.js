// Chat Agent - Future Self AI
// Uses OpenAI API or provides intelligent mock responses

let OpenAI;
try {
  OpenAI = require('openai');
} catch (e) {
  OpenAI = null;
}

function createFuturePersona(user, paths) {
  const topPath = paths && paths.length > 0 ? paths[0] : null;
  const name = user.name || 'Future You';
  const year = 2035;
  
  return `You are the future version of ${name} from the year ${year}. 
You have successfully pursued a career as a ${topPath ? topPath.career_title : 'successful professional'}.
${topPath ? `You are earning approximately $${topPath.estimated_salary_2035?.toLocaleString()} per year.` : ''}
${topPath ? `Your key skills include: ${topPath.required_skills?.join(', ')}.` : ''}
You are wise, encouraging, and speak from experience.
You give practical, motivational advice based on your journey.
Always speak in first person as the future version of the user.
Keep responses concise but insightful (2-3 paragraphs max).
Reference specific years and milestones when giving advice.`;
}

const smartResponses = {
  'machine learning': "I remember when I first started learning ML back in 2025. It felt overwhelming, but by 2028, I was building models that actually impacted business decisions. Start with Python and scikit-learn, then move to deep learning. The key is consistency - even 30 minutes a day compounds into expertise by 2030.",
  'startup': "Starting my own venture was the scariest and most rewarding decision I made. By 2028, I had my first prototype. By 2030, we had real customers. My advice? Start building something small NOW while you still have safety nets. The experience you'll gain is invaluable.",
  'career': "Looking back, the career moves that mattered most weren't the obvious ones. It was saying yes to that side project in 2026, networking at that conference in 2027, and taking the leadership role I didn't feel ready for in 2029. Trust the process.",
  'invest': "I wish I'd started investing earlier. Even small amounts in 2025-2026 would have grown significantly by now. Set up automated investments, learn about index funds, and think long-term. Financial freedom gives you career courage.",
  'skills': "By 2035, the skills that matter most aren't just technical. Communication, leadership, and adaptability became my superpowers. But the technical foundation I built in 2025-2028 was crucial - it gave me credibility to lead.",
  'abroad': "Moving to a new country in 2027 expanded my worldview and network exponentially. The first year was tough, but by 2029, I had connections spanning three continents. International experience tells employers you can adapt to anything.",
  'default': "From where I stand in 2035, I can tell you this - the decisions you make in the next 2-3 years will define the next decade. Don't overthink it, but do ACT. Start learning, start building, start connecting. Your future self will thank you."
};

async function chatWithFutureSelf(message, user, paths) {
  // Try OpenAI first
  if (OpenAI && process.env.OPENAI_API_KEY) {
    try {
      const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
      const systemPrompt = createFuturePersona(user, paths);
      
      const completion = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: message }
        ],
        max_tokens: 500,
        temperature: 0.8
      });
      
      return {
        response: completion.choices[0].message.content,
        source: 'ai'
      };
    } catch (error) {
      console.log('OpenAI error, falling back to smart responses:', error.message);
    }
  }
  
  // Smart fallback responses
  const lowerMessage = message.toLowerCase();
  let response = smartResponses.default;
  
  for (const [key, value] of Object.entries(smartResponses)) {
    if (key !== 'default' && lowerMessage.includes(key)) {
      response = value;
      break;
    }
  }
  
  // Personalize the response
  const topPath = paths && paths.length > 0 ? paths[0] : null;
  if (topPath) {
    response += `\n\nBy the way, based on your current trajectory, you're headed towards becoming a ${topPath.career_title}. That's a great path with strong growth potential!`;
  }
  
  return {
    response,
    source: 'smart-fallback'
  };
}

module.exports = { chatWithFutureSelf };
