
export default function AdminTable({
  columns = [],
  data = [],
  emptyMessage = "No records found.",
  getRowKey,
}) {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-[#061A2F]">

      {/* Horizontal scroll on small screens */}
      <div className="w-full overflow-x-auto">

        <table className="w-full min-w-[600px] text-left text-sm">

          {/* Table heading */}
          <thead className="border-b border-white/10 bg-white/5">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="whitespace-nowrap px-5 py-4 font-semibold text-gray-300"
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>

          {/* Table body */}
          <tbody className="divide-y divide-white/10">

            {data.length > 0 ? (
              data.map((row, index) => (
                <tr
                  key={
                    getRowKey
                      ? getRowKey(row)
                      : row.id ?? index
                  }
                  className="transition-colors hover:bg-white/[0.03]"
                >
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className="px-5 py-4 text-gray-300"
                    >
                      {column.render
                        ? column.render(row)
                        : row[column.key] ?? "—"}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length || 1}
                  className="px-5 py-10 text-center text-gray-500"
                >
                  {emptyMessage}
                </td>
              </tr>
            )}

          </tbody>
        </table>

      </div>
    </div>
  );
}
