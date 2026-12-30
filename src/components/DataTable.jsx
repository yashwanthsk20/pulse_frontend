import { useState } from 'react';

// columns: [{ label, value: row => text, render: row => jsx }]
export default function DataTable({ columns, rows, filter, dateFilter, empty = 'No records yet.' }) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState('');
  const [date, setDate] = useState('');
  const [sort, setSort] = useState(null);
  const [page, setPage] = useState(0);
  const size = 8;

  const text = (row) => columns.map((c) => c.value?.(row) ?? '').join(' ').toLowerCase();
  let list = rows.filter((r) => text(r).includes(query.toLowerCase())
    && (!selected || filter.value(r) === selected) && (!date || dateFilter(r) === date));
  if (sort) {
    const get = columns[sort.index].value;
    list = [...list].sort((a, b) => String(get(a)).localeCompare(String(get(b)), undefined, { numeric: true }) * sort.dir);
  }
  const pages = Math.max(1, Math.ceil(list.length / size));
  const current = Math.min(page, pages - 1);

  return (
    <div className="table-card">
      <div className="table-tools">
        <input placeholder="Search..." value={query} onChange={(e) => { setQuery(e.target.value); setPage(0); }} />
        {filter && (
          <select value={selected} onChange={(e) => { setSelected(e.target.value); setPage(0); }}>
            <option value="">{filter.label}: All</option>
            {filter.options.map((o) => <option key={o}>{o}</option>)}
          </select>
        )}
        {dateFilter && <input type="date" aria-label="Filter by date" value={date} onChange={(e) => { setDate(e.target.value); setPage(0); }} />}
      </div>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              {columns.map((c, i) => (
                <th key={c.label} onClick={() => c.value && setSort({ index: i, dir: sort?.index === i ? -sort.dir : 1 })}>
                  {c.label}{sort?.index === i && (sort.dir === 1 ? ' ▲' : ' ▼')}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.slice(current * size, current * size + size).map((row) => (
              <tr key={row._id}>{columns.map((c) => <td key={c.label}>{c.render ? c.render(row) : c.value(row)}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
      {!list.length && <p className="empty">{empty}</p>}
      {pages > 1 && (
        <div className="pager">
          <button className="btn btn-light" disabled={!current} onClick={() => setPage(current - 1)}>Previous</button>
          <span>Page {current + 1} of {pages}</span>
          <button className="btn btn-light" disabled={current >= pages - 1} onClick={() => setPage(current + 1)}>Next</button>
        </div>
      )}
    </div>
  );
}

const tone = (s) => {
  if (/Confirmed|Completed|Resolved|Credited|Verified|SENT$|^Active/.test(s) && !/NOT SENT/.test(s)) return 'ok';
  if (/Pending|No Response|Callback|Progress|Rescheduled|NOT SENT/.test(s)) return 'warn';
  if (/New|Cancel|URGENT|Rejected|Overdue|FAILED/.test(s)) return 'bad';
  return '';
};
export const Badge = ({ children }) => <span className={`badge ${tone(String(children))}`}>{children}</span>;

export const StatusSelect = ({ value, options, onChange }) => (
  <select className="status-select" value={value} onChange={(e) => onChange(e.target.value)}>
    {options.map((o) => <option key={o}>{o}</option>)}
  </select>
);
