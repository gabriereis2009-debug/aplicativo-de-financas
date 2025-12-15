import React from 'react';

interface SummaryCardProps {
  title: string;
  amount: number;
  icon: React.ReactNode;
  type: 'balance' | 'income' | 'expense';
}

const SummaryCard: React.FC<SummaryCardProps> = ({ title, amount, icon, type }) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const getStyles = () => {
    switch (type) {
      case 'income':
        return {
          bg: 'bg-emerald-500',
          text: 'text-emerald-600',
          border: 'border-emerald-100',
          gradient: 'from-emerald-500 to-emerald-400'
        };
      case 'expense':
        return {
          bg: 'bg-rose-500',
          text: 'text-rose-600',
          border: 'border-rose-100',
          gradient: 'from-rose-500 to-rose-400'
        };
      default:
        return {
          bg: 'bg-blue-600',
          text: 'text-blue-600',
          border: 'border-blue-100',
          gradient: 'from-blue-600 to-blue-500'
        };
    }
  };

  const styles = getStyles();

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 relative overflow-hidden transition-all duration-200 hover:shadow-md hover:translate-y-[-2px]">
      <div className="relative z-10 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 mb-1 uppercase tracking-wider">{title}</p>
          <h3 className={`text-2xl font-bold ${amount < 0 && type === 'balance' ? 'text-rose-600' : 'text-slate-800'}`}>
            {formatCurrency(amount)}
          </h3>
        </div>
        <div className={`p-3 rounded-xl bg-gradient-to-br ${styles.gradient} shadow-lg shadow-${styles.bg}/30`}>
          {icon}
        </div>
      </div>
      
      {/* Decorative circle */}
      <div className={`absolute -bottom-6 -right-6 w-24 h-24 rounded-full opacity-5 ${styles.bg}`}></div>
    </div>
  );
};

export default SummaryCard;