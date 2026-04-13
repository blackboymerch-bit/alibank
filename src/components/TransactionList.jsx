import { transactions } from "../data/mockData";

export default function TransactionList() {
  return (
    <div className="transactionList glass">
      {transactions.map((item) => (
        <div key={item.id} className="transactionItem">
          <div className="avatar">{item.name.charAt(0)}</div>
          <div className="transactionMeta">
            <strong>{item.name}</strong>
            <span>{item.type}</span>
          </div>
          <div className="transactionAmount">
            <strong
              className={item.amount.startsWith("+") ? "credit" : "debit"}
            >
              {item.amount}
            </strong>
            <span>{item.time}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
