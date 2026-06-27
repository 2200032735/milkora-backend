import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  addDoc,
} from "firebase/firestore";
import { db, auth } from "../firebase";

function Subscriptions() {
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    const snapshot = await getDocs(
      collection(db, "subscriptions")
    );

    const data = snapshot.docs.map(
      (doc) => ({
        id: doc.id,
        ...doc.data(),
      })
    );

    setPlans(data);
  };

const subscribePlan = async (plan) => {

  const startDate = new Date();

  const endDate = new Date();

  endDate.setDate(startDate.getDate() + Number(plan.days));

  await addDoc(
    collection(db, "userSubscriptions"),
    {
      userEmail: auth.currentUser.email,

      planName: plan.planName,

      product: plan.product,

      quantity: plan.quantity,

      days: plan.days,

      price: plan.price,

      status: "Active",

      startDate,

      endDate,

      createdAt: new Date(),
    }
  );
};
const openPayment = (plan) => {
  const options = {
    key: "rzp_test_ABC123XYZ456",

    amount: plan.price * 100,

    currency: "INR",

    name: "Milkora",

    description: plan.planName,

    handler: async function () {
      await subscribePlan(plan);

      alert("Subscription Activated");

      window.location.href = "/my-subscriptions";
    },

    theme: {
      color: "#22c55e",
    },
  };

  const payment = new window.Razorpay(options);

  payment.open();
};
  return (
    <div
      style={{
        padding: "20px",
      }}
    >
      <h1>
        🥛 Milk Subscription Plans
      </h1>

      {plans.map((plan) => (
        <div
          key={plan.id}
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "15px",
            marginBottom: "15px",
            boxShadow:
              "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
         <h2>{plan["plan Name"]}</h2>

          <p>
            Product:
            {plan.product}
          </p>

          <p>
            Quantity:
            {plan.quantity}
          </p>

          <p>
            Duration:
            {plan.days} Days
          </p>

          <h3>
            ₹{plan.price}
          </h3>

          <button
            onClick={() => openPayment(plan)}
            style={{
              background:
                "#22c55e",
              color: "white",
              border: "none",
              padding:
                "12px 20px",
              borderRadius:
                "10px",
            }}
          >
            Subscribe
          </button>
        </div>
      ))}
    </div>
  );
}

export default Subscriptions;