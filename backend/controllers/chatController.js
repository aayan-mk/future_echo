const FuturePath = require('../models/FuturePath');
const User = require('../models/User');
const { chatWithFutureSelf } = require('../services/chatAgent');

exports.chat = async (req, res) => {
  try {
    const { message } = req.body;
    
    if (!message || !message.trim()) {
      return res.status(400).json({ error: 'Message is required.' });
    }
    
    const user = await User.findById(req.userId);
    const paths = await FuturePath.find({ user: req.userId }).sort({ probability: -1 });
    
    const result = await chatWithFutureSelf(message, user, paths);
    
    res.json({
      response: result.response,
      source: result.source,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ error: 'Chat failed. ' + error.message });
  }
};
