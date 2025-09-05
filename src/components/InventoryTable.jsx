
import React from "react";

export default function InventoryTable({ items, updateItem, deleteItem }) {
  return (
    <div className="overflow-x-auto">
      <table className="table-auto w-full border-collapse border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Id</th>
            <th className="border p-2">Producto</th>
            <th className="border p-2">Categoría</th>
            <th className="border p-2">Stock</th>
            <th className="border p-2">Mínimo</th>
            <th className="border p-2">Proveedor</th>
            <th className="border p-2">Precio</th>
            <th className="border p-2">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className={item.stock < item.minimo ? "bg-red-100" : ""}>
              <td className="border p-2">{item.id}</td>
              <td className="border p-2"><input value={item.producto} onChange={(e) => updateItem(item.id, "producto", e.target.value)} className="w-full"/></td>
              <td className="border p-2"><input value={item.categoria} onChange={(e) => updateItem(item.id, "categoria", e.target.value)} className="w-full"/></td>
              <td className="border p-2"><input type="number" value={item.stock} onChange={(e) => updateItem(item.id, "stock", parseInt(e.target.value))} className="w-full"/></td>
              <td className="border p-2"><input type="number" value={item.minimo} onChange={(e) => updateItem(item.id, "minimo", parseInt(e.target.value))} className="w-full"/></td>
              <td className="border p-2"><input value={item.proveedor} onChange={(e) => updateItem(item.id, "proveedor", e.target.value)} className="w-full"/></td>
              <td className="border p-2"><input type="number" value={item.precio} onChange={(e) => updateItem(item.id, "precio", parseFloat(e.target.value))} className="w-full"/></td>
              <td className="border p-2"><button onClick={() => deleteItem(item.id)} className="px-2 py-1 bg-red-500 text-white rounded">🗑</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
