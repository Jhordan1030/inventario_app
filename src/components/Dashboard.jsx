
import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function Dashboard({ items }) {
  const categorias = {};
  items.forEach(i => {
    categorias[i.categoria] = (categorias[i.categoria] || 0) + i.stock;
  });
  const data = Object.entries(categorias).map(([categoria, stock]) => ({ categoria, stock }));
  const total = items.reduce((acc, i) => acc + i.stock * i.precio, 0);

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="p-4 bg-white rounded shadow">
        <h2 className="text-lg font-bold mb-2">📊 Stock por Categoría</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="categoria" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="stock" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="p-4 bg-white rounded shadow flex flex-col items-center justify-center">
        <h2 className="text-lg font-bold">💰 Valor Total Inventario</h2>
        <p className="text-3xl font-semibold text-green-600">${total.toFixed(2)}</p>
      </div>
    </div>
  );
}
