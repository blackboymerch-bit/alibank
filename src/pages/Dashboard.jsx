import BalanceCard from "../components/BalanceCard";
import QuickActions from "../components/QuickActions";
import SectionTitle from "../components/SectionTitle";
import TransactionList from "../components/TransactionList";

export default function DashboardPage() {
  return (
    <div className="page">
      <div className="heroGrid">
        <BalanceCard />

        <section className="insightCard glass">
          <p className="eyebrow">Spend Insight</p>
          <h3>Your spend is 12% lower than last week.</h3>
          <p className="muted">
            Food, subscriptions and transfers are your highest categories this
            month.
          </p>
          <div className="barWrap">
            <div className="bar">
              <span style={{ width: "72%" }} />
            </div>
            <div className="bar">
              <span style={{ width: "48%" }} />
            </div>
            <div className="bar">
              <span style={{ width: "64%" }} />
            </div>
          </div>
        </section>
      </div>

      <section className="stack">
        <SectionTitle
          title="Quick actions"
          subtitle="Everything you need, just one tap away."
        />
        <QuickActions />
      </section>

      <section className="stack">
        <SectionTitle
          title="Recent transactions"
          subtitle="Track money in and out."
          action="View all"
        />
        <TransactionList />
      </section>
    </div>
  );
}
