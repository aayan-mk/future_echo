// Future Prediction Engine
// Generates personalized career paths using weighted scoring based on user profile
// Each user gets unique results based on their skills, interests, goals, and personality

const careerDatabase = [
  {
    career_title: 'AI/ML Engineer',
    category: 'tech',
    required_skills: ['Python', 'Machine Learning', 'Deep Learning', 'Mathematics', 'TensorFlow'],
    education_path: 'CS degree → ML specialization → Industry research',
    base_salary_2035: 185000,
    lifestyle_description: 'High-demand tech role with remote flexibility, continuous learning, innovation-driven work environment',
    risk_level: 'medium',
    base_growth_rate: 85,
    // Keywords that boost this career's match score
    interest_keywords: ['ai', 'artificial intelligence', 'machine learning', 'ml', 'deep learning', 'neural', 'data', 'automation', 'research'],
    skill_keywords: ['python', 'tensorflow', 'pytorch', 'numpy', 'pandas', 'scikit', 'math', 'statistics', 'r', 'jupyter'],
    goal_keywords: ['ai', 'research', 'build models', 'machine learning', 'innovation', 'automate'],
    personality_match: ['Analytical', 'Detail-oriented', 'Methodical', 'Innovative'],
    education_boost: { phd: 3, masters: 2, bachelors: 1 },
    skill_weights: { technical: 0.9, creative: 0.2, leadership: 0.3, risk: 0.4, ambition: 0.7 }
  },
  {
    career_title: 'Startup Founder',
    category: 'business',
    required_skills: ['Leadership', 'Product Strategy', 'Fundraising', 'Marketing', 'Technical Understanding'],
    education_path: 'Business/Tech degree → Startup experience → Launch own venture',
    base_salary_2035: 250000,
    lifestyle_description: 'High-risk, high-reward entrepreneurial life. Intense but fulfilling, building something from scratch',
    risk_level: 'very_high',
    base_growth_rate: 70,
    interest_keywords: ['startup', 'entrepreneur', 'business', 'founder', 'venture', 'product', 'saas', 'company', 'ceo'],
    skill_keywords: ['leadership', 'management', 'marketing', 'sales', 'strategy', 'pitch', 'fundraising', 'product'],
    goal_keywords: ['own company', 'startup', 'ceo', 'founder', 'build product', 'scale', 'lead', 'business'],
    personality_match: ['Ambitious', 'Risk-taker', 'Visionary', 'Leader', 'Innovative'],
    education_boost: { masters: 1, bachelors: 1, self_taught: 2 },
    skill_weights: { technical: 0.5, creative: 0.6, leadership: 0.9, risk: 0.9, ambition: 0.95 }
  },
  {
    career_title: 'UX/Product Designer',
    category: 'creative',
    required_skills: ['UI/UX Design', 'Figma', 'User Research', 'Prototyping', 'Visual Design'],
    education_path: 'Design degree → UX bootcamp → Senior design roles',
    base_salary_2035: 140000,
    lifestyle_description: 'Creative tech role balancing aesthetics and functionality. Collaborative and user-focused work',
    risk_level: 'low',
    base_growth_rate: 65,
    interest_keywords: ['design', 'ux', 'ui', 'user experience', 'interface', 'creative', 'art', 'visual', 'product design'],
    skill_keywords: ['figma', 'sketch', 'adobe', 'photoshop', 'illustrator', 'css', 'design', 'prototyping', 'wireframe'],
    goal_keywords: ['design', 'creative', 'user experience', 'product', 'beautiful', 'interface', 'visual'],
    personality_match: ['Creative', 'Detail-oriented', 'Collaborative', 'Innovative'],
    education_boost: { masters: 1, bachelors: 1, self_taught: 1 },
    skill_weights: { technical: 0.4, creative: 0.95, leadership: 0.3, risk: 0.2, ambition: 0.5 }
  },
  {
    career_title: 'Data Scientist',
    category: 'tech',
    required_skills: ['Statistics', 'Python', 'SQL', 'Data Visualization', 'Machine Learning'],
    education_path: 'STEM degree → Data science masters → Industry analytics',
    base_salary_2035: 165000,
    lifestyle_description: 'Analytical role uncovering insights from data. Combines math, programming, and business acumen',
    risk_level: 'low',
    base_growth_rate: 75,
    interest_keywords: ['data', 'analytics', 'statistics', 'insights', 'visualization', 'numbers', 'patterns', 'analysis'],
    skill_keywords: ['python', 'sql', 'r', 'statistics', 'tableau', 'excel', 'pandas', 'data', 'analysis', 'math'],
    goal_keywords: ['data', 'analyst', 'insights', 'analytics', 'research', 'patterns'],
    personality_match: ['Analytical', 'Methodical', 'Detail-oriented', 'Practical'],
    education_boost: { phd: 2, masters: 2, bachelors: 1 },
    skill_weights: { technical: 0.85, creative: 0.3, leadership: 0.3, risk: 0.2, ambition: 0.6 }
  },
  {
    career_title: 'Corporate Tech Manager',
    category: 'business',
    required_skills: ['Project Management', 'Team Leadership', 'Agile', 'Strategic Planning', 'Communication'],
    education_path: 'Tech degree → Team lead roles → Management track',
    base_salary_2035: 175000,
    lifestyle_description: 'Structured corporate environment with clear growth path. Leadership and strategy focused',
    risk_level: 'low',
    base_growth_rate: 60,
    interest_keywords: ['management', 'leadership', 'corporate', 'team', 'strategy', 'planning', 'organization', 'project'],
    skill_keywords: ['management', 'agile', 'scrum', 'jira', 'team lead', 'planning', 'communication', 'presentation'],
    goal_keywords: ['manager', 'lead team', 'director', 'vp', 'corporate', 'strategy', 'leadership'],
    personality_match: ['Leader', 'Practical', 'Collaborative', 'Ambitious', 'Methodical'],
    education_boost: { masters: 2, bachelors: 1 },
    skill_weights: { technical: 0.4, creative: 0.2, leadership: 0.9, risk: 0.15, ambition: 0.7 }
  },
  {
    career_title: 'Digital Nomad / Freelancer',
    category: 'freelance',
    required_skills: ['Versatile Tech Skills', 'Self-Marketing', 'Time Management', 'Networking', 'Adaptability'],
    education_path: 'Self-taught / Bootcamps → Freelance portfolio → Location-independent career',
    base_salary_2035: 120000,
    lifestyle_description: 'Freedom-focused lifestyle working from anywhere. Varied projects, self-directed growth',
    risk_level: 'high',
    base_growth_rate: 55,
    interest_keywords: ['freelance', 'remote', 'travel', 'digital nomad', 'freedom', 'independent', 'location independent', 'portfolio'],
    skill_keywords: ['web', 'freelance', 'marketing', 'writing', 'design', 'full stack', 'wordpress', 'consulting'],
    goal_keywords: ['freedom', 'travel', 'remote', 'freelance', 'independent', 'work from anywhere', 'own schedule'],
    personality_match: ['Independent', 'Creative', 'Risk-taker', 'Innovative'],
    education_boost: { self_taught: 2, bachelors: 0 },
    skill_weights: { technical: 0.5, creative: 0.6, leadership: 0.2, risk: 0.8, ambition: 0.4 }
  },
  {
    career_title: 'Academic Researcher',
    category: 'academic',
    required_skills: ['Research Methodology', 'Academic Writing', 'Deep Domain Knowledge', 'Statistics', 'Teaching'],
    education_path: 'PhD program → Postdoc → Professor / Research Scientist',
    base_salary_2035: 110000,
    lifestyle_description: 'Intellectual pursuit with deep focus on advancing knowledge. University environment with autonomy',
    risk_level: 'medium',
    base_growth_rate: 45,
    interest_keywords: ['research', 'academic', 'science', 'university', 'professor', 'phd', 'theory', 'publish', 'journal'],
    skill_keywords: ['research', 'writing', 'statistics', 'latex', 'publication', 'teaching', 'thesis', 'methodology'],
    goal_keywords: ['research', 'professor', 'phd', 'academic', 'publish', 'teach', 'university', 'discover'],
    personality_match: ['Analytical', 'Detail-oriented', 'Methodical', 'Independent'],
    education_boost: { phd: 4, masters: 2 },
    skill_weights: { technical: 0.6, creative: 0.4, leadership: 0.3, risk: 0.15, ambition: 0.3 }
  },
  {
    career_title: 'Cybersecurity Specialist',
    category: 'tech',
    required_skills: ['Network Security', 'Ethical Hacking', 'Cryptography', 'Incident Response', 'Cloud Security'],
    education_path: 'CS degree → Security certifications → CISO track',
    base_salary_2035: 195000,
    lifestyle_description: 'High-demand defensive tech role. Critical infrastructure protection with continuous threat evolution',
    risk_level: 'low',
    base_growth_rate: 80,
    interest_keywords: ['security', 'cybersecurity', 'hacking', 'ethical hacking', 'network', 'privacy', 'encryption', 'infosec'],
    skill_keywords: ['security', 'linux', 'network', 'firewall', 'penetration', 'kali', 'wireshark', 'encryption', 'cloud'],
    goal_keywords: ['security', 'protect', 'hacking', 'cybersecurity', 'defense', 'infosec'],
    personality_match: ['Analytical', 'Detail-oriented', 'Methodical', 'Practical'],
    education_boost: { masters: 2, bachelors: 1, self_taught: 1 },
    skill_weights: { technical: 0.95, creative: 0.1, leadership: 0.4, risk: 0.3, ambition: 0.6 }
  },
  {
    career_title: 'Content Creator / Influencer',
    category: 'creative',
    required_skills: ['Content Strategy', 'Video Production', 'Social Media', 'Personal Branding', 'Storytelling'],
    education_path: 'Build audience → Monetize → Scale media brand',
    base_salary_2035: 130000,
    lifestyle_description: 'Creative freedom with audience-building focus. Platform-dependent income with personal brand equity',
    risk_level: 'high',
    base_growth_rate: 50,
    interest_keywords: ['content', 'youtube', 'social media', 'influencer', 'video', 'blog', 'tiktok', 'instagram', 'creator'],
    skill_keywords: ['video', 'editing', 'photography', 'writing', 'social media', 'content', 'storytelling', 'branding'],
    goal_keywords: ['content', 'youtube', 'audience', 'brand', 'influence', 'create', 'media', 'followers'],
    personality_match: ['Creative', 'Ambitious', 'Visionary', 'Risk-taker', 'Innovative'],
    education_boost: { self_taught: 2 },
    skill_weights: { technical: 0.2, creative: 0.95, leadership: 0.4, risk: 0.7, ambition: 0.6 }
  },
  {
    career_title: 'Blockchain/Web3 Developer',
    category: 'tech',
    required_skills: ['Solidity', 'Smart Contracts', 'Distributed Systems', 'Cryptography', 'DeFi'],
    education_path: 'CS degree → Web3 specialization → Protocol development',
    base_salary_2035: 200000,
    lifestyle_description: 'Cutting-edge tech building decentralized systems. High growth potential with emerging technology',
    risk_level: 'high',
    base_growth_rate: 75,
    interest_keywords: ['blockchain', 'web3', 'crypto', 'defi', 'nft', 'decentralized', 'ethereum', 'bitcoin', 'smart contract'],
    skill_keywords: ['solidity', 'rust', 'smart contract', 'ethereum', 'web3', 'blockchain', 'crypto', 'javascript'],
    goal_keywords: ['blockchain', 'web3', 'crypto', 'defi', 'decentralized', 'build dapps'],
    personality_match: ['Innovative', 'Risk-taker', 'Analytical', 'Visionary'],
    education_boost: { masters: 1, bachelors: 1, self_taught: 2 },
    skill_weights: { technical: 0.9, creative: 0.3, leadership: 0.2, risk: 0.8, ambition: 0.8 }
  },
  {
    career_title: 'Full-Stack Web Developer',
    category: 'tech',
    required_skills: ['JavaScript', 'React', 'Node.js', 'Databases', 'API Design'],
    education_path: 'CS degree / Bootcamp → Junior dev → Senior / Architect',
    base_salary_2035: 155000,
    lifestyle_description: 'Versatile developer building complete applications. Strong job market with diverse opportunities',
    risk_level: 'low',
    base_growth_rate: 70,
    interest_keywords: ['web development', 'programming', 'coding', 'software', 'apps', 'websites', 'frontend', 'backend', 'fullstack'],
    skill_keywords: ['javascript', 'react', 'node', 'html', 'css', 'typescript', 'nextjs', 'express', 'mongodb', 'sql', 'git'],
    goal_keywords: ['web developer', 'software engineer', 'build apps', 'build websites', 'coding', 'programming'],
    personality_match: ['Practical', 'Analytical', 'Detail-oriented', 'Collaborative'],
    education_boost: { bachelors: 1, self_taught: 2 },
    skill_weights: { technical: 0.8, creative: 0.4, leadership: 0.2, risk: 0.2, ambition: 0.5 }
  },
  {
    career_title: 'Healthcare / Biotech Specialist',
    category: 'science',
    required_skills: ['Biology', 'Research', 'Clinical Trials', 'Data Analysis', 'Regulatory Knowledge'],
    education_path: 'Science degree → Specialization → Industry or Research',
    base_salary_2035: 160000,
    lifestyle_description: 'Impactful work in healthcare and biotechnology. Steady growth with meaningful contribution to society',
    risk_level: 'low',
    base_growth_rate: 65,
    interest_keywords: ['health', 'medical', 'biotech', 'biology', 'medicine', 'pharma', 'healthcare', 'genetics', 'clinical'],
    skill_keywords: ['biology', 'chemistry', 'research', 'lab', 'clinical', 'medical', 'genetics', 'bioinformatics'],
    goal_keywords: ['healthcare', 'medicine', 'save lives', 'biotech', 'research', 'cure', 'health'],
    personality_match: ['Analytical', 'Detail-oriented', 'Methodical', 'Collaborative'],
    education_boost: { phd: 3, masters: 2, bachelors: 1 },
    skill_weights: { technical: 0.7, creative: 0.2, leadership: 0.3, risk: 0.15, ambition: 0.5 }
  }
];

const timelineStages = [2026, 2028, 2030, 2033, 2035];

// Enhanced scoring that uses ALL user profile fields
function calculatePathScore(userProfile, career) {
  const w = career.skill_weights;
  const pv = userProfile.profile_vector || { technical_score: 5, creative_score: 5, leadership_score: 5, risk_score: 5, ambition_score: 5 };
  
  // Base score from profile vector (0-40 points)
  let score = 0;
  score += (pv.technical_score / 10) * w.technical * 15;
  score += (pv.creative_score / 10) * w.creative * 10;
  score += (pv.leadership_score / 10) * w.leadership * 8;
  score += (pv.risk_score / 10) * w.risk * 4;
  score += (pv.ambition_score / 10) * w.ambition * 3;
  
  // Interest matching (0-25 points) — BIG differentiator
  const interests = (userProfile.interests || []).map(i => i.toLowerCase());
  const careerInterest = (userProfile.career_interest || '').toLowerCase();
  let interestScore = 0;
  for (const kw of career.interest_keywords) {
    if (interests.some(i => i.includes(kw) || kw.includes(i))) interestScore += 3;
    if (careerInterest.includes(kw) || kw.includes(careerInterest)) interestScore += 4;
  }
  score += Math.min(25, interestScore);
  
  // Skill keyword matching (0-20 points)
  const allSkills = [...(userProfile.technical_skills || []), ...(userProfile.creative_skills || [])].map(s => s.toLowerCase());
  let skillScore = 0;
  for (const kw of career.skill_keywords) {
    if (allSkills.some(s => s.includes(kw) || kw.includes(s))) skillScore += 3;
  }
  score += Math.min(20, skillScore);
  
  // Career goal matching (0-15 points)
  const goals = (userProfile.career_goals || []).map(g => g.toLowerCase());
  let goalScore = 0;
  for (const kw of career.goal_keywords) {
    if (goals.some(g => g.includes(kw) || kw.includes(g))) goalScore += 3;
  }
  score += Math.min(15, goalScore);
  
  // Personality match (0-10 points)
  const traits = (userProfile.personality_traits || []).map(t => t);
  let personalityScore = 0;
  for (const trait of career.personality_match) {
    if (traits.includes(trait)) personalityScore += 2.5;
  }
  score += Math.min(10, personalityScore);
  
  // Education boost (0-4 points)
  const edu = userProfile.education_level || '';
  score += career.education_boost[edu] || 0;
  
  // Add slight randomness to prevent ties (0-2 points)
  score += Math.random() * 2;
  
  return Math.min(100, Math.max(3, Math.round(score)));
}

function generateTimeline(career, profile, startYear = 2025) {
  const timeline = [];
  const stages = timelineStages;
  
  const salaryGrowthFactors = { 2026: 0.3, 2028: 0.5, 2030: 0.7, 2033: 0.85, 2035: 1.0 };
  const careerStages = {
    2026: 'Entry Level / Learning Phase',
    2028: 'Junior Professional / Building Skills',
    2030: 'Mid-Level Professional / Growing Expertise',
    2033: 'Senior Professional / Leadership',
    2035: 'Expert / Strategic Role'
  };
  
  // Personalized life events based on user goals and interests
  const userGoals = profile.career_goals || [];
  const userInterests = profile.interests || [];
  
  const lifeEvents = {
    2026: [`Started learning ${career.required_skills[0]}`, 'First industry project', 'Built initial network'],
    2028: [`Achieved ${career.required_skills[1]} certification`, 'Career milestone achieved', 'Expanded professional network'],
    2030: [`Became proficient in ${career.career_title}`, 'Leadership opportunity emerged', userGoals[0] ? `Working toward: ${userGoals[0]}` : 'Financial milestone reached'],
    2033: ['Industry recognition earned', 'Mentoring junior professionals', userInterests[0] ? `Deep expertise in ${userInterests[0]}` : 'Strategic career move'],
    2035: [`Expert-level ${career.career_title}`, 'Life goals aligned with career', userGoals[1] ? `Achieved: ${userGoals[1]}` : 'Industry leader status']
  };
  
  const locations = ['Current City', 'Tech Hub City', 'Innovation District', profile.dream_location || 'Dream City', profile.dream_location || 'Global'];
  
  stages.forEach((year, index) => {
    const baseSalary = career.base_salary_2035 * salaryGrowthFactors[year];
    // Vary salary based on user's ambition and risk tolerance
    const ambitionFactor = (profile.profile_vector?.ambition_score || 5) / 10;
    const salaryVariance = baseSalary * (0.85 + ambitionFactor * 0.3);
    
    timeline.push({
      year,
      career_stage: careerStages[year],
      income: Math.round(salaryVariance),
      skills_acquired: career.required_skills.slice(0, index + 2),
      life_events: lifeEvents[year].slice(0, Math.min(2, index + 1)),
      location: locations[index] || locations[locations.length - 1]
    });
  });
  
  return timeline;
}

function generateFuturePaths(userProfile) {
  // Ensure profile vector exists
  if (!userProfile.profile_vector || !userProfile.profile_vector.technical_score) {
    if (typeof userProfile.computeProfileVector === 'function') {
      userProfile.computeProfileVector();
    }
  }
  
  // Score each career path using the full user profile
  const scoredPaths = careerDatabase.map(career => ({
    ...career,
    probability: calculatePathScore(userProfile, career)
  }));
  
  // Sort by score descending and pick top 5
  scoredPaths.sort((a, b) => b.probability - a.probability);
  let topPaths = scoredPaths.slice(0, 5);
  
  // DYNAMIC PERSONALIZATION: If the user explicitly typed a career_interest, 
  // inject it as the #1 absolute guaranteed path to be "specific to the user only".
  if (userProfile.career_interest && userProfile.career_interest.trim().length > 2) {
    const customTitle = userProfile.career_interest.trim();
    const formattedTitle = customTitle.charAt(0).toUpperCase() + customTitle.slice(1);
    
    // Check if we don't already have an exact match in the top
    if (!topPaths.some(p => p.career_title.toLowerCase() === formattedTitle.toLowerCase())) {
      const allSkills = [...(userProfile.technical_skills || []), ...(userProfile.creative_skills || [])];
      
      const customPath = {
        career_title: formattedTitle,
        category: 'other',
        required_skills: allSkills.length > 0 ? allSkills : ['Domain Expertise', 'Communication', 'Adaptability', 'Strategic Thinking'],
        education_path: `${userProfile.education_level ? userProfile.education_level.replace('_', ' ') : 'Self-guided'} → Specialization → Expert`,
        base_salary_2035: 150000 + Math.floor(Math.random() * 50000),
        lifestyle_description: `Your custom chosen path combining your unique skills and ambitions. A highly personalized journey to achieving your goals.`,
        risk_level: 'medium',
        base_growth_rate: 75,
        probability: 98 // Very high because it's their specific choice
      };
      
      topPaths.unshift(customPath);
      topPaths = topPaths.slice(0, 5); // ensure max 5
    }
  }
  
  // Generate personalized timeline for each path
  return topPaths.map(path => ({
    career_title: path.career_title,
    category: path.category,
    description: path.lifestyle_description,
    required_skills: path.required_skills,
    education_path: path.education_path,
    estimated_salary_2035: path.base_salary_2035,
    lifestyle_description: path.lifestyle_description,
    risk_level: path.risk_level,
    growth_rate: path.base_growth_rate,
    probability: path.probability,
    timeline: generateTimeline(path, userProfile)
  }));
}

function generateRealityCheck(userProfile) {
  const currentSkills = [...(userProfile.technical_skills || []), ...(userProfile.creative_skills || [])];
  const skillCount = currentSkills.length;
  
  // Base no-action income varies by current skill level and education
  const eduMultiplier = { phd: 1.3, masters: 1.15, bachelors: 1.0, high_school: 0.8, self_taught: 0.9, other: 0.85 };
  const baseIncome = 30000 + (skillCount * 2000);
  const eduFactor = eduMultiplier[userProfile.education_level] || 0.9;
  
  return {
    no_action_income: Math.round(baseIncome * eduFactor + Math.random() * 5000),
    no_action_skills: currentSkills.length > 0 ? currentSkills.slice(0, Math.min(3, currentSkills.length)) : ['Basic Office Skills'],
    no_action_career: skillCount > 3
      ? 'Mid-level role with slow progression and capped earnings'
      : 'Entry-level role with limited growth potential and stagnant trajectory',
    warning_message: `Without deliberate action and skill development, your career trajectory may plateau at $${Math.round(baseIncome * eduFactor).toLocaleString()}/year. Starting now gives you a 10-year runway to build expertise that will define your 2035 outcomes. Your current ${skillCount} skill(s) are a foundation — but the future demands more.`
  };
}

function generateSkillsGap(userProfile, careerPath) {
  const currentSkills = [...(userProfile.technical_skills || []), ...(userProfile.creative_skills || [])].map(s => s.toLowerCase());
  
  return careerPath.required_skills.map(skill => {
    const hasSkill = currentSkills.some(cs => cs.includes(skill.toLowerCase()) || skill.toLowerCase().includes(cs));
    // Users with matching skills get higher current levels
    const currentLevel = hasSkill ? Math.floor(Math.random() * 3) + 5 : Math.floor(Math.random() * 2) + 1;
    const requiredLevel = Math.floor(Math.random() * 2) + 8;
    
    return {
      skill,
      current_level: currentLevel,
      required_level: requiredLevel,
      gap: requiredLevel - currentLevel,
      priority: requiredLevel - currentLevel > 5 ? 'critical' : requiredLevel - currentLevel > 3 ? 'high' : 'medium'
    };
  });
}

module.exports = { generateFuturePaths, generateRealityCheck, generateSkillsGap, careerDatabase };
