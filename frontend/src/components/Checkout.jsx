import { useState } from "react";
import axios from "axios";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import { PRODUCT } from "@/lib/product";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL.replace(/\/$/, "");
const API = `${BACKEND_URL}/api`;
const RZP_SRC = "https://checkout.razorpay.com/v1/checkout.js";

const loadRazorpay = () =>
  new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve();
    const s = document.createElement("script");
    s.src = RZP_SRC;
    s.onload = resolve;
    s.onerror = () => reject(new Error("Couldn't load the payment window. Check your connection and try again."));
    document.body.appendChild(s);
  });

const FIELDS = [
  { name: "name", label: "Full name", autoComplete: "name", minLength: 2 },
  { name: "phone", label: "Mobile (10 digits)", autoComplete: "tel-national", inputMode: "numeric", pattern: "[6-9][0-9]{9}" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "pincode", label: "PIN code", autoComplete: "postal-code", inputMode: "numeric", pattern: "[0-9]{6}" },
  { name: "address", label: "Delivery address", autoComplete: "street-address", minLength: 8, wide: true },
];

const errorText = (err) => {
  const detail = err?.response?.data?.detail;
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail)) return "Please check your details and try again.";
  return err?.message || "Something went wrong. Please try again.";
};

export const Checkout = () => {
  const [size, setSize] = useState(null);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [paidRef, setPaidRef] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", email: "", pincode: "", address: "" });

  const fail = (err) => {
    const msg = errorText(err);
    setError(msg);
    toast.error(msg);
    setBusy(false);
  };

  const pay = async (e) => {
    e.preventDefault();
    if (!BACKEND_URL) return;
    setBusy(true);
    setError("");
    try {
      const { data: order } = await axios.post(`${API}/orders`, { size, ...form });
      await loadRazorpay();
      const rzp = new window.Razorpay({
        key: order.key_id,
        amount: order.amount,
        currency: order.currency,
        order_id: order.order_id,
        name: "MGRD",
        description: `${order.product_name} · ${size}`,
        prefill: { name: form.name, email: form.email, contact: form.phone },
        theme: { color: "#0B0B0C" },
        modal: { ondismiss: () => setBusy(false) },
        handler: async (res) => {
          try {
            const { data } = await axios.post(`${API}/orders/verify`, res);
            setPaidRef(data.order_ref);
            toast.success("Payment received. Your tee is booked.");
            setBusy(false);
          } catch (err) {
            fail(err);
          }
        },
      });
      rzp.on("payment.failed", (r) => fail(new Error(r?.error?.description || "Payment failed. You have not been charged.")));
      rzp.open();
    } catch (err) {
      fail(err);
    }
  };

  if (paidRef) {
    return (
      <div className="paid" role="status" data-testid="order-confirmation">
        <b>Paid. It's yours.</b>
        <p>
          Size {size} · order ref <span data-testid="order-ref">{paidRef}</span>
        </p>
      </div>
    );
  }

  return (
    <div className="checkout">
      <fieldset className="sizes">
        <legend>Size</legend>
        {PRODUCT.sizes.map((s) => (
          <button
            type="button"
            key={s}
            className={size === s ? "on" : ""}
            aria-pressed={size === s}
            onClick={() => setSize(s)}
            data-testid={`size-selector-btn-${s.toLowerCase()}`}
          >
            {s}
          </button>
        ))}
      </fieldset>

      {!open && (
        <button className="buy" disabled={!size} onClick={() => setOpen(true)} data-testid="checkout-cta">
          {size ? `Checkout · ${PRODUCT.priceLabel}` : "Select a size"}
        </button>
      )}

      <AnimatePresence initial={false}>
        {open && (
          <motion.form
            className="ship"
            onSubmit={pay}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            data-testid="checkout-form"
          >
            {FIELDS.map(({ name, label, wide, ...rest }) => (
              <label key={name} className={wide ? "wide" : ""}>
                <span>{label}</span>
                <input
                  required
                  name={name}
                  value={form[name]}
                  onChange={(e) => setForm({ ...form, [name]: e.target.value })}
                  data-testid={`checkout-input-${name}`}
                  {...rest}
                />
              </label>
            ))}
            {error && (
              <p className="ship-error wide" role="alert" data-testid="checkout-error">
                {error}
              </p>
            )}
            <button className="buy wide" type="submit" disabled={busy || !BACKEND_URL} data-testid="razorpay-pay-btn">
              {!BACKEND_URL ? "Payments unavailable in this preview" : busy ? "Opening payment…" : `Pay ${PRODUCT.priceLabel} · Size ${size}`}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};
