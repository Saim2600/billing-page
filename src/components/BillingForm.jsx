import styles from "./BillingForm.module.css";

const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Delhi", "Jammu & Kashmir", "Ladakh", "Puducherry",
];

const CITIES_BY_STATE = {
  Maharashtra: ["Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad"],
  Delhi: ["New Delhi", "Dwarka", "Rohini", "Saket", "Lajpat Nagar"],
  Karnataka: ["Bengaluru", "Mysuru", "Hubli", "Mangalore"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Salem"],
  Gujarat: ["Ahmedabad", "Surat", "Vadodara", "Rajkot"],
};

export default function BillingForm({ formData, onChange }) {
  const cities = CITIES_BY_STATE[formData.state] || [];

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>Review your details</h2>
      <h3 className={styles.subtitle}>Billing Information</h3>

      <div className={styles.formGrid}>
        {/* Row 1 */}
        <div className={styles.field}>
          <label className={styles.label}>Company Name</label>
          <input
            className={styles.input}
            value={formData.companyName}
            onChange={(e) => onChange("companyName", e.target.value)}
            placeholder="Company Name"
          />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Email</label>
          <input
            className={styles.input}
            type="email"
            value={formData.email}
            onChange={(e) => onChange("email", e.target.value)}
            placeholder="Email"
          />
        </div>

        {/* Row 2 */}
        <div className={styles.field}>
          <label className={styles.label}>
            GST Number <span className={styles.optional}>(Optional)</span>
          </label>
          <input
            className={styles.input}
            value={formData.gstNumber}
            onChange={(e) => onChange("gstNumber", e.target.value)}
            placeholder="GST Number"
          />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>
            PAN Number <span className={styles.optional}>(Optional)</span>
          </label>
          <input
            className={styles.input}
            value={formData.panNumber}
            onChange={(e) => onChange("panNumber", e.target.value)}
            placeholder="PAN Number"
          />
        </div>

        {/* Row 3 */}
        <div className={styles.field}>
          <label className={styles.label}>Premise/House no.</label>
          <input
            className={styles.input}
            value={formData.premise}
            onChange={(e) => onChange("premise", e.target.value)}
            placeholder="Premise/House no."
          />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Street</label>
          <input
            className={styles.input}
            value={formData.street}
            onChange={(e) => onChange("street", e.target.value)}
            placeholder="Street"
          />
        </div>

        {/* Row 4 */}
        <div className={styles.field}>
          <label className={styles.label}>State</label>
          <div className={styles.selectWrap}>
            <select
              className={styles.select}
              value={formData.state}
              onChange={(e) => { onChange("state", e.target.value); onChange("city", ""); }}
            >
              <option value="">Select state</option>
              {INDIAN_STATES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <span className={styles.chevron}>▾</span>
          </div>
        </div>
        <div className={styles.field}>
          <label className={styles.label}>City</label>
          <div className={styles.selectWrap}>
            <select
              className={styles.select}
              value={formData.city}
              onChange={(e) => onChange("city", e.target.value)}
              disabled={!formData.state}
            >
              <option value="">Select city</option>
              {cities.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <span className={styles.chevron}>▾</span>
          </div>
        </div>

        {/* Row 5 */}
        <div className={styles.field}>
          <label className={styles.label}>Country</label>
          <input
            className={styles.input}
            value={formData.country}
            onChange={(e) => onChange("country", e.target.value)}
            placeholder="India"
          />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Pin Code</label>
          <input
            className={styles.input}
            value={formData.pinCode}
            onChange={(e) => onChange("pinCode", e.target.value.replace(/\D/, ""))}
            placeholder="Pincode"
            maxLength={6}
          />
        </div>
      </div>

      {/* Actions */}
      <div className={styles.actions}>
        <button className={styles.btnCancel} onClick={() => {}}>
          Cancel
        </button>
        <button className={styles.btnSave} onClick={() => {}}>
          Save Details
        </button>
      </div>
    </div>
  );
}
