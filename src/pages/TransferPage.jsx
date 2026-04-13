import { contacts } from "../data/mockData";
import SectionTitle from "../components/SectionTitle";

export default function TransferPage() {
  return (
    <div className="page">
      <SectionTitle
        title="Transfer money"
        subtitle="Fast, smooth and easy transfers."
      />

      <div className="formGrid">
        <section className="panel glass">
          <label>Recipient name</label>
          <input placeholder="Enter recipient name" />

          <label>Bank</label>
          <select defaultValue="AriPay Microfinance">
            <option>AliPay Microfinance</option>
            <option>GTBank</option>
            <option>UBA</option>
            <option>Access Bank</option>
          </select>

          <label>Account number</label>
          <input placeholder="0123456789" />

          <label>Amount</label>
          <input placeholder="₦0.00" />

          <label>Narration</label>
          <textarea rows="4" placeholder="What is this payment for?" />

          <button className="primaryBtn wide">Continue transfer</button>
        </section>

        <section className="panel glass">
          <h3>Recent beneficiaries</h3>
          <div className="beneficiaries">
            {contacts.map((name) => (
              <div className="beneficiary" key={name}>
                <div className="avatar">{name.charAt(0)}</div>
                <div>
                  <strong>{name}</strong>
                  <p>Saved beneficiary</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
