import { useLocation } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { useEffect, useState } from "react";
import api from "../services/api";

const stripePromise = loadStripe("pk_test_51SaChl2dqsk2fPQPCT3mujqnz6Nr3NK7w2daDx70irhmokW2d0Ts7tD9j4RNfSpriwmURNraQUQWG7MzojoNqSrg00WjnMrFXM");

function CheckoutForm() {
  const stripe = useStripe();
  const elements = useElements();
  const location = useLocation();

  const bookingId = location.state?.bookingId;

  const [clientSecret, setClientSecret] = useState("");

  useEffect(() => {
    if (bookingId) createPaymentIntent();
  }, [bookingId]);

  const createPaymentIntent = async () => {
    const res = await api.post("bookings/payment-intent/", {
      booking_id: bookingId,
    });

    setClientSecret(res.data.client_secret);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    const card = elements.getElement(CardElement);

    const result = await stripe.confirmCardPayment(clientSecret, {
      payment_method: { card },
    });

    if (result.error) {
      alert(result.error.message);
    } else {
      if (result.paymentIntent.status === "succeeded") {
        await api.post("bookings/confirm-payment/", {
          booking_id: bookingId,
        });

        alert("Payment Successful 🎉");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-10">
      <h2 className="text-xl font-bold mb-4">Payment</h2>

      <div className="border p-4 rounded">
        <CardElement />
      </div>

      <button
        type="submit"
        className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
      >
        Pay Now
      </button>
    </form>
  );
}

function Checkout() {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm />
    </Elements>
  );
}

export default Checkout;