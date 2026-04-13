import SectionTitle from "../components/SectionTitle";
import TransactionList from "../components/TransactionList";

export default function HistoryPage() {
  return (
    <div className="page">
      <SectionTitle
        title="Transaction history"
        subtitle="Everything neatly organized in one place."
      />
      <TransactionList />
    </div>
  );
}
