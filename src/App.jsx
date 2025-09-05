
import React, { useState, useEffect } from "react";
import InventoryTable from "./components/InventoryTable";
import Dashboard from "./components/Dashboard";

export default function App() {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("inventario");
    return saved ? JSON.parse(saved) : [
      { id: 1, producto: "Laptop", categoria: "Tecnología", stock: 5, minimo: 3, proveedor: "Dell", precio: 800 },
      { id: 2, producto: "Mouse", categoria: "Accesorios", stock: 2, minimo: 5, proveedor: "Logitech", precio: 20 },
    ];
  });

  useEffect(() => {
    localStorage.setItem("inventario", JSON.stringify(items));
  }, [items]);

  const addItem = () => {
    const nextId = items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1;
    setItems([...items, { id: nextId, producto: "", categoria: "", stock: 0, minimo: 0, proveedor: "", precio: 0 }]);
  };

  const updateItem = (id, field, value) => {
    setItems(items.map(i => (i.id === id ? { ...i, [field]: value } : i)));
  };

  const deleteItem = (id) => setItems(items.filter(i => i.id !== id));

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-bold text-center">📦 Inventario</h1>
      <div className="flex gap-2">
        <button onClick={addItem} className="px-3 py-1 bg-green-500 text-white rounded">+ Nuevo ítem</button>
        <button onClick={() => localStorage.removeItem("inventario") || window.location.reload()} className="px-3 py-1 bg-gray-400 text-white rounded">Restaurar demo</button>
      </div>
      <InventoryTable items={items} updateItem={updateItem} deleteItem={deleteItem} />
      <Dashboard items={items} />
    </div>
  );
}
