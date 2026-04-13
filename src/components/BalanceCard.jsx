export default function BalanceCard() {
  return (
    <section className="balanceCard">
      <div className="balanceCard__top">
        <div>
          <p className="muted">Available Balance</p>
          <h1>₦1,284,900.00</h1>
        </div>
        <div className="chip">Tier 3</div>
      </div>

      <div className="balanceMeta">
        <div>
          <span>Account Number</span>
          <strong>2149 0881 23</strong>
        </div>
        <div>
          <span>Bank</span>
          <strong>AliBank Microfinance</strong>
        </div>
      </div>

      <div className="balanceActions">
        <button className="whiteBtn">Add Money</button>
        <button className="ghostWhiteBtn">Withdraw</button>
      </div>
    </section>
  );
}
