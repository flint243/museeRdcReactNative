/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import { useQuery } from "@tanstack/react-query";
import axiosClient from "../api/axiosClient";

export default function Collections() {
  const { data, isLoading } = useQuery({
    queryKey: ["collections"],
    queryFn: async () => (await axiosClient.get("/admin/collections")).data,
  });

  if (isLoading) return <p>Chargement...</p>;

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Collections</h2>
      <table className="min-w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Titre</th>
            <th className="border p-2">Description</th>
          </tr>
        </thead>
        <tbody>
          {data.map((col) => (
            <tr key={col.id}>
              <td className="border p-2">{col.id}</td>
              <td className="border p-2">{col.titre}</td>
              <td className="border p-2">{col.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
