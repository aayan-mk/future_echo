const Simulation = require('../models/Simulation');
const FuturePath = require('../models/FuturePath');
const User = require('../models/User');
const { applyDecisions, decisionEffects } = require('../services/decisionImpact');
const { generateFuturePaths, generateRealityCheck, generateSkillsGap } = require('../services/futurePrediction');

exports.runSimulation = async (req, res) => {
  try {
    const { decisions, pathId } = req.body;
    const user = await User.findById(req.userId);
    
    if (!user) return res.status(404).json({ error: 'User not found.' });
    
    // Get existing paths or generate new ones
    let paths = await FuturePath.find({ user: req.userId });
    if (!paths.length) {
      user.computeProfileVector();
      const generatedPaths = generateFuturePaths(user);
      paths = await Promise.all(
        generatedPaths.map(p => new FuturePath({ ...p, user: req.userId }).save())
      );
    }
    
    // Convert to plain objects for modification
    let pathData = paths.map(p => p.toObject());
    
    // Apply decisions
    const formattedDecisions = (decisions || []).map(d => ({
      decision: d.decision || d,
      weight: d.weight || 1,
      impact_area: d.impact_area || 'general'
    }));
    
    const modifiedPaths = applyDecisions(pathData, formattedDecisions);
    
    // Generate reality check and skills gap
    const realityCheck = generateRealityCheck(user);
    const targetPath = pathId ? modifiedPaths.find(p => p._id?.toString() === pathId) : modifiedPaths[0];
    const skillsGap = generateSkillsGap(user, targetPath || modifiedPaths[0]);
    
    // Save simulation
    const simulation = new Simulation({
      user: req.userId,
      path: targetPath?._id || paths[0]._id,
      decisions: formattedDecisions,
      results: targetPath?.timeline || modifiedPaths[0]?.timeline || [],
      reality_check: realityCheck,
      skills_gap: skillsGap
    });
    await simulation.save();
    
    res.json({
      message: 'Simulation completed',
      simulation_id: simulation._id,
      modifiedPaths,
      realityCheck,
      skillsGap,
      decisions: formattedDecisions
    });
  } catch (error) {
    res.status(500).json({ error: 'Simulation failed. ' + error.message });
  }
};

exports.getResults = async (req, res) => {
  try {
    const simulations = await Simulation.find({ user: req.userId })
      .sort({ createdAt: -1 })
      .limit(10)
      .populate('path');
    
    res.json({ simulations });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch results.' });
  }
};

exports.getDecisionOptions = async (req, res) => {
  res.json({ decisions: Object.entries(decisionEffects).map(([key, value]) => ({ id: key, label: value.label, impacts: value.impacts })) });
};
