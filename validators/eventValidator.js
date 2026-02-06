const Joi = require('joi');

exports.eventSchema = Joi.object({
	title: Joi.string().required(),
	description: Joi.string(),
	date: Joi.date(),
});
