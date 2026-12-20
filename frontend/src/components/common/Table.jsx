import Badge from './Badge';
import { formatCurrency } from '../../utils/formatCurrency';
import { formatDate, formatDateTime } from '../../utils/formatDate';

const getIn = (obj, path) => path.split('.').reduce((acc, key) => (acc == null ? acc : acc[key]), obj);

const renderCell = (column, row) => {
  const value = getIn(row, column.key);
  if (column.render) return column.render(value, row);
  if (value === undefined || value === null || value === '') return '-';
  switch (column.type) {
    case 'badge': return <Badge value={value} />;
    case 'currency': return formatCurrency(value);
    case 'datetime': return formatDateTime(value);
    case 'date': return formatDate(value);
    case 'count': return Array.isArray(value) ? value.length : value;
    case 'joined': return Array.isArray(value) ? value.join(', ') : value;
    default: return String(value);
  }
};

export default function Table({ columns, rows, actions }) {
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            {columns.map((c) => <th key={c.key} scope="col">{c.label}</th>)}
            {actions && <th scope="col" className="col-actions"><span className="sr-only">Actions</span></th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row._id || row.id}>
              {columns.map((c) => <td key={c.key}>{renderCell(c, row)}</td>)}
              {actions && <td className="col-actions">{actions(row)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
