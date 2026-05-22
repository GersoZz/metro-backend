const Alert = require('../models/Alert');

exports.getAlerts = async (_req, res) => {
  try {
    const alerts = await Alert.find({ resolved: false }).sort({ createdAt: -1 });
    res.json(alerts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
