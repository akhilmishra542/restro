import React from 'react';
import OrderList from '@/components/orders/OrderList';

export default function DashboardPage() {
  return (
    <main className="p-6">
      <h2 className="text-xl font-bold">Dashboard</h2>
      <div className="mt-4">
        <OrderList />
      </div>
    </main>
  );
}
