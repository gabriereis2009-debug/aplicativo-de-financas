import React, { useState, useEffect, useMemo } from 'react';
import { Transaction, SummaryData } from './types';
import SummaryCard from './components/SummaryCard';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import FinancialCharts from './components/FinancialCharts';
import { Wallet, TrendingUp, TrendingDown, PieChart, List } from 'lucide-react';

const LOCAL_STORAGE_KEY = 'financas_simples_transactions';

const App: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [activeTab, setActiveTab] = useState<'list' | 'charts'>('list');

  // Load from LocalStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        setTransactions(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse transactions", e);
      }
    } else {
      // Seed some initial data for better UX on first load
      const initialData: Transaction[] = [
        { id: '1', description: 'Salário Mensal', amount: 5000, type: 'income', date: new Date().toISOString().split('T')[0], category: 'Trabalho' },
        { id: '2', description: 'Supermercado', amount: 450.50, type: 'expense', date: new Date().toISOString().split('T')[0], category: 'Alimentação' },
        { id: '3', description: 'Aluguel', amount: 1200, type: 'expense', date: new Date(Date.now() - 86400000).toISOString().split('T')[0], category: 'Moradia' },
      ];
      setTransactions(initialData);
    }
  }, []);

  // Save to LocalStorage whenever transactions change
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction: Transaction) => {
    setTransactions(prev => [transaction, ...prev]);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const summary: SummaryData = useMemo(() => {
    const income = transactions
      .filter(t => t.type === 'income')
      .reduce((acc, t) => acc + t.amount, 0);
    const expense = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => acc + t.amount, 0);
    return {
      totalIncome: income,
      totalExpense: expense,
      totalBalance: income - expense
    };
  }, [transactions]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-20 md:pb-10">
      {/* Header */}
      <header className="bg-blue-600 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
              <Wallet className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">Finanças Simples</h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Summary Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SummaryCard 
            title="Saldo Total" 
            amount={summary.totalBalance} 
            icon={<Wallet className="w-6 h-6 text-white" />} 
            type="balance" 
          />
          <SummaryCard 
            title="Receitas" 
            amount={summary.totalIncome} 
            icon={<TrendingUp className="w-6 h-6 text-white" />} 
            type="income" 
          />
          <SummaryCard 
            title="Despesas" 
            amount={summary.totalExpense} 
            icon={<TrendingDown className="w-6 h-6 text-white" />} 
            type="expense" 
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Form */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
              <h2 className="text-lg font-semibold text-slate-800 mb-4 flex items-center">
                Nova Transação
              </h2>
              <TransactionForm onAdd={addTransaction} />
            </div>
          </div>

          {/* Right Column: List & Charts */}
          <div className="lg:col-span-2 space-y-6">
             {/* Mobile Tabs / Desktop Header */}
             <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <h2 className="text-lg font-semibold text-slate-800 hidden md:block">
                  Visão Geral
                </h2>
                <div className="flex space-x-2 bg-slate-100 p-1 rounded-lg w-full md:w-auto">
                  <button
                    onClick={() => setActiveTab('list')}
                    className={`flex-1 md:flex-none flex items-center justify-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                      activeTab === 'list' 
                        ? 'bg-white text-blue-600 shadow-sm' 
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    <List className="w-4 h-4" />
                    <span>Transações</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('charts')}
                    className={`flex-1 md:flex-none flex items-center justify-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                      activeTab === 'charts' 
                        ? 'bg-white text-blue-600 shadow-sm' 
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    <PieChart className="w-4 h-4" />
                    <span>Gráficos</span>
                  </button>
                </div>
             </div>

             <div className="min-h-[400px]">
                {activeTab === 'list' ? (
                  <TransactionList transactions={transactions} onDelete={deleteTransaction} />
                ) : (
                  <FinancialCharts transactions={transactions} />
                )}
             </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
