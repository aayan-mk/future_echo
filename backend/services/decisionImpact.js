// Decision Impact Engine
// Modifies future paths based on user decisions using weighted scoring

const decisionEffects = {
  'learn_ai': {
    label: 'Learn AI & Machine Learning',
    impacts: {
      technical_boost: 2.5,
      salary_multiplier: 1.25,
      growth_boost: 15,
      skills_added: ['Machine Learning', 'Neural Networks', 'Python'],
      career_boost: ['AI/ML Engineer', 'Data Scientist'],
      risk_change: 0,
      life_event: 'Completed AI specialization program'
    }
  },
  'start_startup': {
    label: 'Start a Startup',
    impacts: {
      technical_boost: 1,
      salary_multiplier: 1.5,
      growth_boost: 20,
      skills_added: ['Entrepreneurship', 'Fundraising', 'Product Strategy'],
      career_boost: ['Startup Founder'],
      risk_change: 3,
      life_event: 'Founded a tech startup'
    }
  },
  'move_abroad': {
    label: 'Move Abroad',
    impacts: {
      technical_boost: 0.5,
      salary_multiplier: 1.15,
      growth_boost: 10,
      skills_added: ['Cross-cultural Communication', 'Adaptability', 'Global Networking'],
      career_boost: ['Digital Nomad / Freelancer', 'Corporate Tech Manager'],
      risk_change: 1,
      life_event: 'Relocated to international tech hub'
    }
  },
  'continue_studies': {
    label: 'Continue Higher Studies',
    impacts: {
      technical_boost: 2,
      salary_multiplier: 1.2,
      growth_boost: 10,
      skills_added: ['Research Methodology', 'Advanced Theory', 'Academic Writing'],
      career_boost: ['Academic Researcher', 'AI/ML Engineer'],
      risk_change: -1,
      life_event: 'Earned advanced degree'
    }
  },
  'change_career': {
    label: 'Change Career Path',
    impacts: {
      technical_boost: 0,
      salary_multiplier: 0.85,
      growth_boost: 25,
      skills_added: ['Versatility', 'Quick Learning', 'New Domain Knowledge'],
      career_boost: [],
      risk_change: 2,
      life_event: 'Made a strategic career pivot'
    }
  },
  'build_network': {
    label: 'Focus on Networking',
    impacts: {
      technical_boost: 0.5,
      salary_multiplier: 1.1,
      growth_boost: 12,
      skills_added: ['Professional Networking', 'Personal Branding', 'Communication'],
      career_boost: ['Corporate Tech Manager', 'Startup Founder', 'Content Creator / Influencer'],
      risk_change: 0,
      life_event: 'Built strong professional network'
    }
  },
  'learn_design': {
    label: 'Learn Design & UX',
    impacts: {
      technical_boost: 0.5,
      salary_multiplier: 1.1,
      growth_boost: 10,
      skills_added: ['UI/UX Design', 'Figma', 'User Research'],
      career_boost: ['UX/Product Designer', 'Content Creator / Influencer'],
      risk_change: 0,
      life_event: 'Completed UX design certification'
    }
  },
  'invest_early': {
    label: 'Start Investing Early',
    impacts: {
      technical_boost: 0,
      salary_multiplier: 1.3,
      growth_boost: 5,
      skills_added: ['Financial Literacy', 'Portfolio Management', 'Risk Assessment'],
      career_boost: [],
      risk_change: 1,
      life_event: 'Built diversified investment portfolio'
    }
  }
};

function applyDecisions(futurePaths, decisions) {
  if (!decisions || decisions.length === 0) return futurePaths;
  
  return futurePaths.map(path => {
    let modifiedPath = { ...path };
    let totalSalaryMultiplier = 1;
    let totalGrowthBoost = 0;
    let additionalSkills = [];
    let additionalEvents = [];
    
    decisions.forEach(decision => {
      const effect = decisionEffects[decision.decision];
      if (!effect) return;
      
      const weight = decision.weight || 1;
      const impacts = effect.impacts;
      
      // Boost career-specific paths more
      const isBoostTarget = impacts.career_boost.includes(path.career_title);
      const boostMultiplier = isBoostTarget ? 1.5 : 1;
      
      totalSalaryMultiplier *= (1 + (impacts.salary_multiplier - 1) * weight * boostMultiplier);
      totalGrowthBoost += impacts.growth_boost * weight * boostMultiplier;
      additionalSkills.push(...impacts.skills_added);
      additionalEvents.push(impacts.life_event);
      
      // Modify probability
      if (isBoostTarget) {
        modifiedPath.probability = Math.min(100, modifiedPath.probability + 10 * weight);
      }
    });
    
    // Apply modifications
    modifiedPath.estimated_salary_2035 = Math.round(path.estimated_salary_2035 * totalSalaryMultiplier);
    modifiedPath.growth_rate = Math.min(100, path.growth_rate + totalGrowthBoost);
    
    // Modify timeline
    if (modifiedPath.timeline) {
      modifiedPath.timeline = modifiedPath.timeline.map((stage, index) => ({
        ...stage,
        income: Math.round(stage.income * totalSalaryMultiplier),
        skills_acquired: [...new Set([...stage.skills_acquired, ...additionalSkills.slice(0, index + 1)])],
        life_events: index >= 1 ? [...stage.life_events, ...additionalEvents.slice(0, 1)] : stage.life_events
      }));
    }
    
    return modifiedPath;
  });
}

module.exports = { applyDecisions, decisionEffects };
