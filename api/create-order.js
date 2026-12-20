const crypto = require('node:crypto');

module.exports = async function createOrder(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keyId.startsWith('rzp_test_') || !keySecret) {
    return res.status(503).json({ error: 'Razorpay test credentials are not configured on Vercel yet.' });
  }

  const pricesInPaise = { 1: 685000, 2: 215000, 3: 340000, 4: 295000, 5: 495000, 6: 1240000, 7: 145000, 8: 265000 };
  const items = req.body?.items;
  const currency = req.body?.currency;
  if (!Array.isArray(items) || items.length === 0 || items.length > 20 || currency !== 'INR') {
    return res.status(400).json({ error: 'Invalid order items or currency.' });
  }
  let amount = 0;
  for (const item of items) {
    const price = pricesInPaise[item?.id];
    const qty = Number(item?.qty);
    if (!price || !Number.isSafeInteger(qty) || qty < 1 || qty > 10) {
      return res.status(400).json({ error: 'Invalid jewelry item or quantity.' });
    }
    amount += price * qty;
  }

  try {
    const receipt = `sbgc_${crypto.randomBytes(12).toString('hex')}`;
    const response = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString('base64')}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ amount, currency: 'INR', receipt })
    });
    const order = await response.json();
    if (!response.ok) return res.status(502).json({ error: 'Razorpay could not create a test order.' });
    return res.status(200).json({ id: order.id, amount: order.amount, currency: order.currency, keyId });
  } catch {
    return res.status(502).json({ error: 'Could not connect to Razorpay test services.' });
  }
};

