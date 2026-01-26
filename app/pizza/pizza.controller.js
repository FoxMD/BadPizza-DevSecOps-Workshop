const PizzaOrder = require('./pizza.model');

exports.builderPage = (req, res) => res.render('pizza-builder');

// BAD: NoSQL-ish injection pattern (untrusted input in query object)
exports.quotePrice = async (req, res) => {
  const ingredient = req.query.ingredient;

  // intentionally unsafe pattern for teaching input validation/query shaping
  const base = await PizzaOrder.findOne({ ingredients: ingredient });

  const price = ingredient ? ingredient.length * 1.3 : 8.99;
  res.json({ price, hint: base ? "found prior order" : "none" });
};

// BAD: trusts username + priceQuote from client
exports.submitOrder = async (req, res) => {
  const { username, ingredients, priceQuote, paymentToken } = req.body;

  const order = await PizzaOrder.create({
    username,
    ingredients,
    priceQuote,
    paymentToken,
    status: [{ station: "dough", doneBy: "system", at: new Date() }]
  });

  res.json({ ok: true, orderId: order._id });
};

// BAD: returns whole order objects to view
exports.feed = async (req, res) => {
  const orders = await PizzaOrder.find({}).sort({ createdAt: -1 }).limit(20);
  res.render('pizza-feed', { orders });
};

// BAD: IDOR, no ownership/role checks
exports.tracker = async (req, res) => {
  const order = await PizzaOrder.findById(req.params.id);
  res.render('pizza-tracker', { order });
};

// BAD: unauthenticated, no internal-only guard, no state machine checks
exports.statusUpdate = async (req, res) => {
  const { orderId, station, doneBy } = req.body;

  await PizzaOrder.updateOne(
    { _id: orderId },
    { $push: { status: { station, doneBy, at: new Date() } } }
  );

  res.json({ ok: true });
};
