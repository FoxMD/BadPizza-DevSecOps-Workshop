const express = require('express');
const router = express.Router();
const ctrl = require('./pizza.controller');

router.get('/pizza', ctrl.builderPage);
router.get('/pizza/price', ctrl.quotePrice);           // NoSQL injection demo
router.post('/pizza/order', ctrl.submitOrder);         // spoof + tamper demo

router.get('/pizza/feed', ctrl.feed);                  // overfetch info disclosure demo
router.get('/pizza/tracker/:id', ctrl.tracker);        // IDOR demo
router.post('/pizza/status/update', ctrl.statusUpdate); // spoofable push demo

module.exports = router;