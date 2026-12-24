export function Table({
  columns = [],
  rows = [],
  caption,
  emptyMessage = 'No data available.',
}) {
  const normalizedColumns = columns.map((col, index) => {
    if (typeof col === 'string') {
      return { key: col, label: col, align: 'left', index };
    }
    return {
      key: col.key ?? col.label ?? String(index),
      label: col.label ?? col.key ?? '',
      align: col.align === 'right' || col.align === 'center' ? col.align : 'left',
      index,
    };
  });

  return (
    <div className="sun-table-wrapper">
      <table className="sun-table">
        {caption ? <caption>{caption}</caption> : null}

        {normalizedColumns.length > 0 ? (
          <thead>
            <tr>
              {normalizedColumns.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  className={col.align !== 'left' ? `align-${col.align}` : undefined}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
        ) : null}

        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td className="sun-table-empty" colSpan={Math.max(normalizedColumns.length, 1)}>
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row, rowIndex) => (
              <tr key={row.id ?? rowIndex}>
                {Array.isArray(row)
                  ? row.map((cellValue, cellIndex) => {
                      const align = normalizedColumns[cellIndex]?.align;
                      return (
                        <td
                          key={cellIndex}
                          className={align && align !== 'left' ? `align-${align}` : undefined}
                        >
                          {cellValue ?? ''}
                        </td>
                      );
                    })
                  : normalizedColumns.map((col) => (
                      <td
                        key={col.key}
                        className={col.align !== 'left' ? `align-${col.align}` : undefined}
                      >
                        {row[col.key] ?? ''}
                      </td>
                    ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
