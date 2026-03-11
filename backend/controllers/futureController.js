const User = require('../models/User');
const FuturePath = require('../models/FuturePath');
const { generateFuturePaths, generateRealityCheck, generateSkillsGap } = require('../services/futurePrediction');

exports.generatePaths = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ error: 'User not found.' });
    
    // Compute profile vector
    user.computeProfileVector();
    await user.save();
    
    // Generate future paths
    const paths = generateFuturePaths(user);
    
    // Save to database
    await FuturePath.deleteMany({ user: req.userId });
    const savedPaths = await Promise.all(
      paths.map(path => new FuturePath({ ...path, user: req.userId }).save())
    );
    
    // Generate reality check
    const realityCheck = generateRealityCheck(user);
    
    // Generate skills gap for top path
    const skillsGap = generateSkillsGap(user, paths[0]);
    
    res.json({
      message: 'Future paths generated',
      paths: savedPaths,
      realityCheck,
      skillsGap,
      profileVector: user.profile_vector
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate paths. ' + error.message });
  }
};

exports.getTimeline = async (req, res) => {
  try {
    const paths = await FuturePath.find({ user: req.userId }).sort({ probability: -1 });
    
    if (!paths || paths.length === 0) {
      return res.status(404).json({ error: 'No future paths found. Generate paths first.' });
    }
    
    const pathId = req.query.pathId;
    const selectedPath = pathId 
      ? paths.find(p => p._id.toString() === pathId) 
      : paths[0];
    
    res.json({
      paths,
      selectedTimeline: selectedPath ? selectedPath.timeline : paths[0].timeline,
      selectedPath: selectedPath || paths[0]
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch timeline. ' + error.message });
  }
};

exports.getSkillsGap = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    const paths = await FuturePath.find({ user: req.userId }).sort({ probability: -1 });
    
    if (!paths.length) return res.status(404).json({ error: 'Generate future paths first.' });
    
    const pathId = req.query.pathId;
    const targetPath = pathId ? paths.find(p => p._id.toString() === pathId) : paths[0];
    
    const skillsGap = generateSkillsGap(user, targetPath);
    
    res.json({ skillsGap, targetCareer: targetPath.career_title });
  } catch (error) {
    res.status(500).json({ error: 'Failed to analyze skills gap.' });
  }
};
