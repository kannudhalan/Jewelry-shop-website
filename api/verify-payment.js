const crypto = require('node:crypto');

module.exports = async function verifyPayment(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const secret = process.env.RAZORPAY_KEY_SECRET;
  const { razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature } = req.body || {};
  if (!secret || !orderId || !paymentId || !signature) {
    return res.status(400).json({ error: 'Payment verification data is incomplete.' });
  }

  const expected = crypto.createHmac('sha256', secret).update(`${orderId}|${paymentId}`).digest();
  const supplied = Buffer.from(signature, 'hex');
  if (supplied.length !== expected.length || !crypto.timingSafeEqual(expected, supplied)) {
    return res.status(400).json({ verified: false, error: 'Payment signature did not match.' });
  }
  return res.status(200).json({ verified: true });
};

