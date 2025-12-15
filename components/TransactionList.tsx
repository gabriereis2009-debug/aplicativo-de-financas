import React from 'react';
import { Transaction } from '../types';
import { Trash2, ArrowUpCircle, ArrowDownCircle, Calendar } from 'lucide-react';

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

const TransactionList: React.FC<TransactionListProps> = ({ transactions, onDelete }) => {
  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-slate-400 bg-white rounded-2xl border border-slate-100 shadow-sm p-8 text-center">
        <div className="bg-slate-50 p-4 rounded-full mb-4">
          <Calendar className="w-8 h-8 text-slate-300" />
        </div>
        <p className="text-lg font-medium text-slate-600">Nenhuma transação ainda</p>
        <p className="text-sm">Adicione suas receitas e despesas para começar.</p>
      </div>
    );
  }

  // Sort by date desc
  const sortedTransactions = [...transactions].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  // Group by Month and then Day for a nice timeline view
  const groupedTransactions: Record<string, Transaction[]> = {};
  
  sortedTransactions.forEach(transaction => {
    // Key format: YYYY-MM
    const key = transaction.date.substring(0, 7);
    if (!groupedTransactions[key]) {
      groupedTransactions[key] = [];
    }
    groupedTransactions[key].push(transaction);
  });

  const formatMonth = (dateString: string) => {
    const [year, month] = dateString.split('-');
    const date = new Date(parseInt(year), parseInt(month) - 1);
    return new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }).format(date);
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const formatDateDay = (dateString: string) => {
     const [year, month, day] = dateString.split('-');
     // Ensure we construct date without timezone shifts for display
     const date = new Date(parseInt(year), parseInt(month)-1, parseInt(day));
     return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit' }).format(date);
  };

  return (
    <div className="space-y-6">
      {Object.entries(groupedTransactions).map(([monthKey, monthTransactions]) => (
        <div key={monthKey} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="bg-slate-50 px-6 py-3 border-b border-slate-100 flex justify-between items-center">
            <h3 className="font-semibold text-slate-700 capitalize">
              {formatMonth(monthKey)}
            </h3>
            <span className="text-xs font-medium text-slate-400 bg-white px-2 py-1 rounded border border-slate-200">
              {monthTransactions.length} lançamentos
            </span>
          </div>
          <div className="divide-y divide-slate-100">
            {monthTransactions.map((transaction) => (
              <div 
                key={transaction.id} 
                className="group flex items-center justify-between p-4 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <div className={`p-2 rounded-full ${
                    transaction.type === 'income' 
                      ? 'bg-emerald-100 text-emerald-600' 
                      : 'bg-rose-100 text-rose-600'
                  }`}>
                    {transaction.type === 'income' ? <ArrowUpCircle size={20} /> : <ArrowDownCircle size={20} />}
                  </div>
                  <div>
                    <p className="font-medium text-slate-800">{transaction.description}</p>
                    <div className="flex items-center space-x-2 text-xs text-slate-500">
                      <span>{formatDateDay(transaction.date)}</span>
                      <span>•</span>
                      <span className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-600">
                        {transaction.category}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <span className={`font-semibold whitespace-nowrap ${
                    transaction.type === 'income' ? 'text-emerald-600' : 'text-slate-800'
                  }`}>
                    {transaction.type === 'expense' ? '- ' : '+ '}
                    {formatCurrency(transaction.amount)}
                  </span>
                  <button
                    onClick={() => onDelete(transaction.id)}
                    className="p-2 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-full transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
                    title="Excluir"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TransactionList;