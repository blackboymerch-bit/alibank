import SectionTitle from "../components/SectionTitle";

export default function ProfilePage() {
  return (
    <div className="page">
      <SectionTitle
        title="Profile & settings"
        subtitle="Account details, security and preferences."
      />

      <div className="formGrid">
        <section className="panel glass">
          <label>Full name</label>
          <input value="Boss User" readOnly />

          <label>Email</label>
          <input value="boss@example.com" readOnly />

          <label>Phone number</label>
          <input value="+234 800 000 0000" readOnly />

          <label>Home address</label>
          <textarea
            rows="4"
            defaultValue="No. 12 Demo Avenue, Abuja, Nigeria"
          />

          <button className="primaryBtn wide">Save changes</button>
        </section>

        <section className="panel glass">
          <h3>Security</h3>
          <div className="controlRow">
            <span>Transaction PIN</span>
            <button className="ghostBtn">Change</button>
          </div>
          <div className="controlRow">
            <span>Biometric login</span>
            <button className="toggle on">ON</button>
          </div>
          <div className="controlRow">
            <span>2-factor authentication</span>
            <button className="toggle on">ON</button>
          </div>
          <div className="controlRow">
            <span>Device management</span>
            <button className="ghostBtn">Review</button>
          </div>
        </section>
      </div>
    </div>
  );
}
