import React, { useState } from 'react';
import { ShoppingBag, Zap, Coffee, Smartphone, Shirt, Check } from 'lucide-react';
import { Voucher } from '../types';

interface ShopViewProps {
  studyPwr: number;
  onRedeem: (cost: number) => void;
}

const ShopView: React.FC<ShopViewProps> = ({ studyPwr, onRedeem }) => {
  const [filter, setFilter] = useState<'all' | 'food' | 'tech' | 'lifestyle'>('all');

  const vouchers: Voucher[] = [
    { id: '1', title: 'Free Cappuccino', partner: 'Campus Café', cost: 500, category: 'food', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80' },
    { id: '2', title: '15% Off Repair', partner: 'TechFix Local', cost: 1200, category: 'tech', image: 'https://images.unsplash.com/photo-1597872258084-dd313ce03e4e?w=400&q=80' },
    { id: '3', title: '€5 Voucher', partner: 'Vintage Thrift', cost: 800, category: 'lifestyle', image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=400&q=80' },
    { id: '4', title: 'Lunch Deal', partner: 'Burger Joint', cost: 650, category: 'food', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80' },
    { id: '5', title: 'Power Bank', partner: 'ElectroWorld', cost: 2500, category: 'tech', image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&q=80' },
  ];

  const filteredVouchers = filter === 'all' ? vouchers : vouchers.filter(v => v.category === filter);

  return (
    <div className="px-6 pb-32 animate-in slide-in-from-right duration-500">
      <header className="pt-8 pb-6 flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-[#5D4037]">Rewards</h1>
          <p className="text-slate-500">Treat yourself for hard work</p>
        </div>
        <div className="bg-gradient-to-r from-yellow-400 to-amber-500 text-white px-4 py-2 rounded-2xl shadow-lg shadow-amber-200 flex items-center gap-2">
          <Zap className="w-5 h-5 fill-white" />
          <span className="font-black text-lg">{studyPwr}</span>
        </div>
      </header>

      {/* Categories */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2 no-scrollbar">
        {[
          { id: 'all', label: 'All', icon: <ShoppingBag className="w-4 h-4" /> },
          { id: 'food', label: 'Food & Drink', icon: <Coffee className="w-4 h-4" /> },
          { id: 'tech', label: 'Tech', icon: <Smartphone className="w-4 h-4" /> },
          { id: 'lifestyle', label: 'Lifestyle', icon: <Shirt className="w-4 h-4" /> }
        ].map(cat => (
          <button
            key={cat.id}
            onClick={() => setFilter(cat.id as any)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
              filter === cat.id 
                ? 'bg-slate-800 text-white shadow-md transform scale-105' 
                : 'bg-white text-slate-500 border border-slate-100'
            }`}
          >
            {cat.icon}
            {cat.label}
          </button>
        ))}
      </div>

      {/* Vouchers Grid */}
      <div className="grid grid-cols-1 gap-6">
        {filteredVouchers.map(voucher => (
          <VoucherCard key={voucher.id} voucher={voucher} canAfford={studyPwr >= voucher.cost} onRedeem={onRedeem} />
        ))}
      </div>
    </div>
  );
};

interface VoucherCardProps {
  voucher: Voucher;
  canAfford: boolean;
  onRedeem: (cost: number) => void;
}

const VoucherCard: React.FC<VoucherCardProps> = ({ voucher, canAfford, onRedeem }) => {
  const [redeemed, setRedeemed] = useState(false);

  const handleRedeem = () => {
    if (!canAfford || redeemed) return;
    onRedeem(voucher.cost);
    setRedeemed(true);
  };

  return (
    <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 flex gap-4 hover:shadow-lg transition-shadow duration-300">
      <div className="w-24 h-24 shrink-0 rounded-2xl overflow-hidden bg-slate-100">
        <img src={voucher.image} alt={voucher.title} className="w-full h-full object-cover" />
      </div>
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-bold text-slate-800 leading-tight">{voucher.title}</h3>
          <p className="text-xs text-slate-400 font-semibold">{voucher.partner}</p>
        </div>
        
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-1 text-amber-500 font-bold text-sm">
            <Zap className="w-4 h-4 fill-current" />
            {voucher.cost}
          </div>
          
          <button
            onClick={handleRedeem}
            disabled={!canAfford || redeemed}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-1 ${
              redeemed 
                ? 'bg-emerald-100 text-emerald-600' 
                : canAfford 
                  ? 'bg-slate-900 text-white shadow-lg hover:scale-105 active:scale-95' 
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
          >
            {redeemed ? (
              <>
                <Check className="w-3 h-3" /> Claimed
              </>
            ) : (
              'Redeem'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShopView;