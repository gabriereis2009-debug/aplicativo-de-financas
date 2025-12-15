import React, { useState } from 'react';
import { Transaction, TransactionType } from '../types';
import { PlusCircle, CheckCircle } from 'lucide-react';

interface TransactionFormProps {
  onAdd: (transaction: Transaction) => void;
}

const CATEGORIES = [
  'Alimentação',
  'Moradia',
  'Transporte',
  'Saúde',
  'Lazer',
  'Trabalho',
  'Educação',
  'Outros'
];

const TransactionForm: React.FC<TransactionFormProps> = ({ onAdd }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<TransactionType>('expense');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !amount || !date) return;

    const newTransaction: Transaction = {
      id: crypto.randomUUID(),
      description,
      amount: parseFloat(amount),
      type,
      date,
      category
    };

    onAdd(newTransaction);
    
    // Reset form
    setDescription('');
    setAmount('');
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 2000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-slate-700 mb-1">
          Descrição
        </label>
        <input
          type="text"
          id="description"
          placeholder="Ex: Compra supermercado"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-sm"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-slate-700 mb-1">
            Valor (R$)
          </label>
          <input
            type="number"
            id="amount"
            placeholder="0,00"
            step="0.01"
            min="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-sm"
            required
          />
        </div>
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-slate-700 mb-1">
            Categoria
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-sm bg-white"
          >
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Tipo de Transação
        </label>
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => setType('income')}
            className={`py-2 px-4 rounded-lg text-sm font-medium border transition-all ${
              type === 'income'
                ? 'bg-emerald-50 border-emerald-500 text-emerald-700 ring-1 ring-emerald-500'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            Receita
          </button>
          <button
            type="button"
            onClick={() => setType('expense')}
            className={`py-2 px-4 rounded-lg text-sm font-medium border transition-all ${
              type === 'expense'
                ? 'bg-rose-50 border-rose-500 text-rose-700 ring-1 ring-rose-500'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            Despesa
          </button>
        </div>
      </div>

      <div>
        <label htmlFor="date" className="block text-sm font-medium text-slate-700 mb-1">
          Data
        </label>
        <input
          type="date"
          id="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-sm text-slate-600"
          required
        />
      </div>

      <button
        type="submit"
        className={`w-full py-2.5 px-4 rounded-lg font-medium text-white shadow-md transition-all flex items-center justify-center space-x-2 ${
          isSuccess 
          ? 'bg-green-600 hover:bg-green-700' 
          : 'bg-slate-900 hover:bg-slate-800 hover:shadow-lg hover:-translate-y-0.5'
        }`}
      >
        {isSuccess ? (
          <>
            <CheckCircle className="w-5 h-5" />
            <span>Adicionado!</span>
          </>
        ) : (
          <>
            <PlusCircle className="w-5 h-5" />
            <span>Adicionar Transação</span>
          </>
        )}
      </button>
    </form>
  );
};

export default TransactionForm;