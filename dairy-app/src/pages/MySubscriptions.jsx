import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  query,
  where,
  updateDoc,
  doc,
} from "firebase/firestore";

import { db, auth } from "../firebase";

function MySubscriptions() {
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    const q = query(
      collection(db, "userSubscriptions"),
      where(
        "userEmail",
        "==",
        auth.currentUser?.email
      )
    );

    const snapshot = await getDocs(q);

    const data = snapshot.docs.map(
      (doc) => ({
        id: doc.id,
        ...doc.data(),
      })
    );

    setPlans(data);
  };

  const cancelSubscription = async (
    id
  ) => {
    await updateDoc(
      doc(
        db,
        "userSubscriptions",
        id
      ),
      {
        status: "Cancelled",
      }
    );

    alert(
      "Subscription Cancelled"
    );

    fetchPlans();
  };

  return (
    <div
      style={{
        padding: "20px",
      }}
    >
      <h1>
        🥛 My Subscriptions
      </h1>

      {plans.length === 0 ? (
        <p>
          No Active Subscriptions
        </p>
      ) : (
        plans.map((plan) => (
          <div
            key={plan.id}
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "15px",
              marginBottom: "20px",
              boxShadow:
                "0 2px 10px rgba(0,0,0,0.1)",
            }}
          >
            <h2>
              {plan.planName}
            </h2>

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

            <p>
              Status:
              {plan.status}
            </p>

            {plan.status ===
              "Active" && (
              <button
                onClick={() =>
                  cancelSubscription(
                    plan.id
                  )
                }
                style={{
                  background:
                    "#ef4444",
                  color: "white",
                  border: "none",
                  padding:
                    "12px 20px",
                  borderRadius:
                    "10px",
                }}
              >
                Cancel Subscription
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default MySubscriptions;