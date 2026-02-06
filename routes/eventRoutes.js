const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const validate = require('../middleware/validate');
const controller = require('../controllers/eventController');
const { eventSchema } = require('../validators/eventValidator');

router.post('/', auth, validate(eventSchema), controller.createEvent);
router.get('/', auth, controller.getEvents);
router.get('/:id', auth, controller.getEvent);
router.put('/:id', auth, validate(eventSchema), controller.updateEvent);
router.delete('/:id', auth, controller.deleteEvent);
router.get('/news/external', auth, controller.getClubNews);

module.exports = router;
