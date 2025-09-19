const Settings = require('../models/Settings');

exports.getSettings = async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = new Settings();
      await settings.save();
    }
    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateSettings = async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) settings = new Settings();

    settings.schoolInfo = { ...settings.schoolInfo, ...req.body.schoolInfo };
    settings.academic = { ...settings.academic, ...req.body.academic };
    settings.theme = { ...settings.theme, ...req.body.theme };
    settings.account = { ...settings.account, ...req.body.account };

    await settings.save();
    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};