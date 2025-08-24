import Razorpay from "razorpay";
import dotenv from "dotenv";

dotenv.config();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

/**
 * Create an order
 */
export const createOrder = async (amount, currency) => {
  try {
    const options = {
      amount: amount * 100, // Amount in paise
      currency: currency,
      payment_capture: 1, // Auto capture
    };
    const order = await razorpay.orders.create(options);
    return order;
  } catch (err) {
    throw err;
  }
};

/**
 * Refund a payment
 */
export const refundPayment = async (paymentId, amount) => {
  try {
    const refund = await razorpay.payments.refund(paymentId, { amount: amount * 100 });
    return refund;
  } catch (err) {
    throw err;
  }
};
