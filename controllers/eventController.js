const Event = require('../models/Event');
const axios = require('axios');

exports.createEvent = async (req, res) => {
	const event = await Event.create({ ...req.body, createdBy: req.user.id });
	res.json(event);
};

exports.getEvents = async (req, res) => {
	const events = await Event.find({ createdBy: req.user.id });
	res.json(events);
};

exports.getEvent = async (req, res) => {
	const event = await Event.findById(req.params.id);
	res.json(event);
};

exports.updateEvent = async (req, res) => {
	const event = await Event.findByIdAndUpdate(req.params.id, req.body, {
		new: true,
	});
	res.json(event);
};

exports.deleteEvent = async (req, res) => {
	await Event.findByIdAndDelete(req.params.id);
	res.json({ message: 'Deleted' });
};

exports.getClubNews = async (req, res) => {
	const news = await axios.get(
		`https://newsapi.org/v2/everything?q=student%20clubs&apiKey=${process.env.NEWS_API_KEY}`,
	);
	res.json(news.data.articles);
};
