import { useState } from "react";
import "./BillingPage.css";

const INDIAN_STATES = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh",
  "Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka",
  "Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram",
  "Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana",
  "Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Delhi","Jammu & Kashmir",
];

const CITIES = {
  Maharashtra: ["Mumbai","Pune","Nagpur","Nashik","Aurangabad"],
  Karnataka:   ["Bengaluru","Mysuru","Hubli","Mangaluru","Belagavi"],
  Delhi:       ["New Delhi","Dwarka","Rohini","Saket","Lajpat Nagar"],
  Gujarat:     ["Ahmedabad","Surat","Vadodara","Rajkot","Gandhinagar"],
  "Tamil Nadu":["Chennai","Coimbatore","Madurai","Salem","Tiruchirappalli"],
};

const PLAN = {
  name: "Startup", price: 4999, credits: "5,000 credits/mo.",
  subtotal: 14999, gst: 1079.64, total: 16078.64,
};

const COUPONS = [
  { code: "WELCOME20", label: "20% off on your first month" },
  { code: "ANNUAL50",  label: "50% off on annual plans" },
];

export default function BillingPage() {
  const [form, setForm] = useState({
    companyName: "abhigyan",
    email: "abhigyan.pandey@getreelax.com",
    gstNumber: "", panNumber: "",
    premise: "", street: "",
    state: "", city: "",
    country: "India", pinCode: "",
  });
  const [selectedCoupon, setSelectedCoupon] = useState("WELCOME20");
  const [couponInput, setCouponInput] = useState("");
  const [walletApplied, setWalletApplied] = useState(false);
  const cities = CITIES[form.state] || [];

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value, ...(name === "state" ? { city: "" } : {}) }));
  }

  function handleSave(e) {
    e.preventDefault();
    alert("Details saved successfully!");
  }

  return (
    <div className="bp-root">
      <nav className="bp-nav">
        <div className="bp-nav-search">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <input placeholder="Find influencers to collaborate with" readOnly />
        </div>
        <div className="bp-nav-actions">
          <button className="bp-btn-upgrade">⭐ Upgrade</button>
          <button className="bp-btn-create">+ Create</button>
          <div className="bp-avatar-nav">M</div>
          <div className="bp-menu-icon">
            <span/><span/><span/>
          </div>
        </div>
      </nav>

      <div className="bp-body">
        <a className="bp-back" href="#">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
          Back to plans
        </a>

        <div className="bp-layout">
          {/* LEFT */}
          <section className="bp-form-section">
            <h1 className="bp-form-title">Review your details</h1>
            <h2 className="bp-form-subtitle">Billing Information</h2>

            <form className="bp-form" onSubmit={handleSave} noValidate>
              <div className="bp-form-row">
                <div className="bp-field">
                  <label>Company Name</label>
                  <input name="companyName" value={form.companyName} onChange={handleChange} placeholder="Company Name" />
                </div>
                <div className="bp-field">
                  <label>Email</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email" />
                </div>
              </div>

              <div className="bp-form-row">
                <div className="bp-field">
                  <label>GST Number <span className="bp-optional">(Optional)</span></label>
                  <input name="gstNumber" value={form.gstNumber} onChange={handleChange} placeholder="GST Number" />
                </div>
                <div className="bp-field">
                  <label>PAN Number <span className="bp-optional">(Optional)</span></label>
                  <input name="panNumber" value={form.panNumber} onChange={handleChange} placeholder="PAN Number" />
                </div>
              </div>

              <div className="bp-form-row">
                <div className="bp-field">
                  <label>Premise/House no.</label>
                  <input name="premise" value={form.premise} onChange={handleChange} placeholder="Premise/House no." />
                </div>
                <div className="bp-field">
                  <label>Street</label>
                  <input name="street" value={form.street} onChange={handleChange} placeholder="Street" />
                </div>
              </div>

              <div className="bp-form-row">
                <div className="bp-field">
                  <label>State</label>
                  <div className="bp-select-wrap">
                    <select name="state" value={form.state} onChange={handleChange}>
                      <option value="">Select state</option>
                      {INDIAN_STATES.map(s => <option key={s}>{s}</option>)}
                    </select>
                    <svg className="bp-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2.5"><path d="m6 9 6 6 6-6"/></svg>
                  </div>
                </div>
                <div className="bp-field">
                  <label>City</label>
                  <div className="bp-select-wrap">
                    <select name="city" value={form.city} onChange={handleChange} disabled={!form.state}>
                      <option value="">Select city</option>
                      {cities.map(c => <option key={c}>{c}</option>)}
                    </select>
                    <svg className="bp-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2.5"><path d="m6 9 6 6 6-6"/></svg>
                  </div>
                </div>
              </div>

              <div className="bp-form-row">
                <div className="bp-field">
                  <label>Country</label>
                  <input name="country" value={form.country} onChange={handleChange} />
                </div>
                <div className="bp-field">
                  <label>Pin Code</label>
                  <input name="pinCode" value={form.pinCode} onChange={handleChange} placeholder="Pincode" maxLength={6} />
                </div>
              </div>

              <div className="bp-form-actions">
                <button type="button" className="bp-btn-cancel">Cancel</button>
                <button type="submit" className="bp-btn-save">Save Details</button>
              </div>
            </form>
          </section>

          {/* RIGHT */}
          <aside className="bp-summary">
            <h2 className="bp-summary-title">Order Summary</h2>

            <div className="bp-plan-card">
              <div className="bp-plan-left">
                <div className="bp-plan-price">
                  ₹{PLAN.price.toLocaleString("en-IN")}
                  <span className="bp-plan-period">/month</span>
                </div>
                <div className="bp-plan-credits">Includes {PLAN.credits}</div>
              </div>
              <div className="bp-plan-right">
                <div className="bp-plan-badge">SELECTED PLAN</div>
                <div className="bp-plan-name">{PLAN.name}</div>
              </div>
            </div>

            <button className="bp-upgrade-plan">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>
              Upgrade to Growth Plan
            </button>

            <div className="bp-divider" />

            <div className="bp-wallet-row">
              <div className="bp-wallet-left">
                <div className="bp-wallet-icon-wrap">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>
                </div>
                <div>
                  <div className="bp-wallet-label">Wallet Balance</div>
                  <div className="bp-wallet-amount">₹500.00 available</div>
                </div>
              </div>
              <button className={`bp-apply-btn${walletApplied ? " applied" : ""}`} onClick={() => setWalletApplied(p => !p)}>
                {walletApplied ? "Applied ✓" : "Apply"}
              </button>
            </div>

            <div className="bp-divider" />

            <div className="bp-coupon-section">
              <div className="bp-coupon-header">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1.5" fill="#555"/></svg>
                <span className="bp-coupon-label">Apply Coupon</span>
                <div className="bp-av-stack">
                  <div className="bp-av av-t">T</div>
                  <div className="bp-av av-m">👤</div>
                </div>
              </div>

              <input
                className="bp-coupon-input"
                placeholder="Enter coupon code"
                value={couponInput}
                onChange={e => setCouponInput(e.target.value)}
              />

              {COUPONS.map(c => (
                <div key={c.code} className={`bp-coupon-row${selectedCoupon === c.code ? " active" : ""}`} onClick={() => setSelectedCoupon(c.code)}>
                  <div>
                    <div className="bp-coupon-code">{c.code}</div>
                    <div className="bp-coupon-desc">{c.label}</div>
                  </div>
                  <div className={`bp-radio${selectedCoupon === c.code ? " checked" : ""}`}>
                    {selectedCoupon === c.code
                      ? <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3"><path d="M18 6 7 17l-5-5"/></svg>
                      : null}
                  </div>
                </div>
              ))}
            </div>

            <div className="bp-divider" />

            <div className="bp-totals">
              <div className="bp-total-row">
                <span>Subtotal</span>
                <span>₹{PLAN.subtotal.toLocaleString("en-IN")}.00</span>
              </div>
              <div className="bp-total-row">
                <span>Tax (18% GST)</span>
                <span>₹{PLAN.gst.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <div className="bp-due-row">
              <div className="bp-due-label-wrap">
                <span className="bp-due-label">Total due today</span>
              </div>
              <span className="bp-due-amount">
                {PLAN.total.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
              </span>
            </div>

            <button className="bp-proceed-btn">Proceed to Payment</button>
          </aside>
        </div>
      </div>
    </div>
  );
}
