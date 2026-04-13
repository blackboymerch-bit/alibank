import { cards } from "../data/mockData";
import SectionTitle from "../components/SectionTitle";

export default function CardsPage() {
  return (
    <div className="page">
      <SectionTitle
        title="Cards"
        subtitle="Manage your virtual and physical cards."
        action="Add card"
      />

      <div className="cardsGrid">
        <section className="walletCard">
          <p>AliPay Premium</p>
          <h2>**** **** **** 1934</h2>
          <div className="walletCard__footer">
            <span>VALID THRU 11/29</span>
            <strong>Boss</strong>
          </div>
        </section>

        <section className="panel glass">
          <h3>Card controls</h3>
          <div className="controlRow">
            <span>Online payments</span>
            <button className="toggle on">ON</button>
          </div>
          <div className="controlRow">
            <span>ATM withdrawal</span>
            <button className="toggle on">ON</button>
          </div>
          <div className="controlRow">
            <span>International usage</span>
            <button className="toggle">OFF</button>
          </div>
          <div className="controlRow">
            <span>Freeze card</span>
            <button className="toggle">OFF</button>
          </div>
        </section>
      </div>

      <section className="stack">
        <SectionTitle
          title="Your card list"
          subtitle="Status, type and usage at a glance."
        />
        <div className="transactionList glass">
          {cards.map((card) => (
            <div className="transactionItem" key={card.id}>
              <div className="avatar">◫</div>
              <div className="transactionMeta">
                <strong>{card.name}</strong>
                <span>Ending in {card.last4}</span>
              </div>
              <div className="transactionAmount">
                <strong>{card.status}</strong>
                <span>{card.type}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
