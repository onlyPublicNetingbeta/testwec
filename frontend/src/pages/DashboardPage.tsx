import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { api } from "../api/client";
import type {
  NumberItem,
  StatsResponse
} from "../types/number";

export default function DashboardPage() {

  const auth = useAuth();

  const [numbers, setNumbers] =
    useState<NumberItem[]>([]);

  const [stats, setStats] =
    useState<StatsResponse | null>(null);

  const [value, setValue] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  async function load() {

    try {

      setLoading(true);
      setError("");

      const [numbersRes, statsRes] =
        await Promise.all([
          api("/numbers"),
          api("/stats")
        ]);

      if (!numbersRes.ok) {
        throw new Error(
          "No fue posible cargar los números"
        );
      }

      if (!statsRes.ok) {
        throw new Error(
          "No fue posible cargar estadísticas"
        );
      }

      const numbersData =
        await numbersRes.json();

      const statsData =
        await statsRes.json();

      setNumbers(
        numbersData.numbers || []
      );

      setStats(statsData);

    } catch (err) {

      setError(
        err instanceof Error
          ? err.message
          : "Error inesperado"
      );

    } finally {

      setLoading(false);

    }
  }

  useEffect(() => {
    load();
  }, []);

  async function add() {

    if (!value.trim()) {
      return;
    }

    try {

      const response = await api(
        "/numbers",
        {
          method: "POST",
          body: JSON.stringify({
            value: Number(value)
          })
        }
      );

      if (!response.ok) {
        throw new Error(
          "No fue posible guardar"
        );
      }

      setValue("");

      await load();

    } catch (err) {

      setError(
        err instanceof Error
          ? err.message
          : "Error inesperado"
      );
    }
  }

  async function remove(id: string) {

    const confirmed =
      window.confirm(
        "¿Eliminar este número?"
      );

    if (!confirmed) {
      return;
    }

    try {

      const response = await api(
        `/numbers/${id}`,
        {
          method: "DELETE"
        }
      );

      if (!response.ok) {
        throw new Error(
          "No fue posible eliminar"
        );
      }

      await load();

    } catch (err) {

      setError(
        err instanceof Error
          ? err.message
          : "Error inesperado"
      );
    }
  }

  async function edit(
    id: string,
    currentValue: number
  ) {

    const newValue =
      prompt(
        "Nuevo valor",
        String(currentValue)
      );

    if (!newValue) {
      return;
    }

    try {

      const response = await api(
        `/numbers/${id}`,
        {
          method: "PUT",
          body: JSON.stringify({
            value: Number(newValue)
          })
        }
      );

      if (!response.ok) {
        throw new Error(
          "No fue posible actualizar"
        );
      }

      await load();

    } catch (err) {

      setError(
        err instanceof Error
          ? err.message
          : "Error inesperado"
      );
    }
  }

  if (loading) {
    return <p>Cargando...</p>;
  }

  return (
  <div className="min-h-screen bg-slate-100">

    <div className="max-w-6xl mx-auto p-6">

      <div className="bg-white rounded-xl shadow-md p-6 mb-6 flex justify-between items-center">

        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Numbers Dashboard
          </h1>

          <p className="text-slate-500 mt-1">
            Usuario: {auth.user}
          </p>
        </div>

        <button
          onClick={auth.logout}
          className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition"
        >
          Logout
        </button>

      </div>

      {error && (
        <div className="mb-6 p-4 rounded-lg bg-red-100 text-red-700 border border-red-200">
          {error}
        </div>
      )}

      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">

          <div className="bg-white rounded-xl shadow p-5">
            <p className="text-sm text-slate-500">
              Total
            </p>
            <p className="text-3xl font-bold">
              {stats.total}
            </p>
          </div>

          <div className="bg-white rounded-xl shadow p-5">
            <p className="text-sm text-slate-500">
              Promedio
            </p>
            <p className="text-3xl font-bold">
              {stats.average}
            </p>
          </div>

          <div className="bg-white rounded-xl shadow p-5">
            <p className="text-sm text-slate-500">
              Máximo
            </p>
            <p className="text-3xl font-bold text-green-600">
              {stats.max}
            </p>
          </div>

          <div className="bg-white rounded-xl shadow p-5">
            <p className="text-sm text-slate-500">
              Mínimo
            </p>
            <p className="text-3xl font-bold text-blue-600">
              {stats.min}
            </p>
          </div>

        </div>
      )}

      <div className="bg-white rounded-xl shadow p-6 mb-8">

        <h2 className="text-xl font-semibold mb-4">
          Nuevo número
        </h2>

        <div className="flex gap-3">

          <input
            type="number"
            value={value}
            onChange={(e) =>
              setValue(e.target.value)
            }
            placeholder="Ingrese un número"
            className="flex-1 border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={add}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
          >
            Guardar
          </button>

        </div>

      </div>

      <div className="bg-white rounded-xl shadow p-6">

        <h2 className="text-xl font-semibold mb-4">
          Números registrados
        </h2>

        {numbers.length === 0 ? (

          <div className="text-center py-10 text-slate-500">
            No existen números registrados
          </div>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="border-b">

                  <th className="text-left py-3">
                    Valor
                  </th>

                  <th className="text-left py-3">
                    Fecha
                  </th>

                  <th className="text-right py-3">
                    Acciones
                  </th>

                </tr>

              </thead>

              <tbody>

                {numbers.map((n) => (

                  <tr
                    key={n.id}
                    className="border-b hover:bg-slate-50"
                  >

                    <td className="py-3 font-medium">
                      {n.value}
                    </td>

                    <td className="py-3 text-slate-500">
                      {new Date(
                        n.created_at
                      ).toLocaleString()}
                    </td>

                    <td className="py-3 text-right">

                      <button
                        onClick={() =>
                          edit(
                            n.id,
                            n.value
                          )
                        }
                        className="mr-2 px-3 py-1 bg-amber-500 hover:bg-amber-600 text-white rounded"
                      >
                        Editar
                      </button>

                      <button
                        onClick={() =>
                          remove(
                            n.id
                          )
                        }
                        className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded"
                      >
                        Eliminar
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>

  </div>
);
}
