import { useState } from 'react';
import { Plus } from 'lucide-react';
import DataTable, { Badge } from './DataTable.jsx';
import Modal from './Modal.jsx';
import Form from './Form.jsx';
import Loader from './Loader.jsx';
import { useAction } from './Toast.jsx';
import { useFetch } from '../services/api.js';

// Shared add / edit / enable-disable screen for catalogue records
export default function CrudManager({ title, path, columns, fields, defaults = {}, toForm = (x) => x, flag = 'active', flagLabels = ['Active', 'Disabled'], children }) {
  const { data, loading, error, reload } = useFetch(`/${path}?all=1`);
  const [editing, setEditing] = useState(null);
  const run = useAction(reload);

  const save = async (values) => {
    const ok = await run(editing._id ? 'put' : 'post', editing._id ? `/${path}/${editing._id}` : `/${path}`, values);
    if (ok) setEditing(null);
    return ok;
  };
  const toggle = (row) => window.confirm('Change the status of this record?') && run('put', `/${path}/${row._id}`, { [flag]: !row[flag] });

  return (
    <>
      <div className="page-head">
        <h2>{title}</h2>
        <button className="btn btn-green" onClick={() => setEditing(defaults)}><Plus size={16} /> Add</button>
      </div>
      <Loader loading={loading} error={error}>
        <DataTable
          rows={data}
          columns={[
            ...columns,
            { label: 'Status', value: (r) => flagLabels[r[flag] ? 0 : 1], render: (r) => <Badge>{flagLabels[r[flag] ? 0 : 1]}</Badge> },
            { label: 'Actions', render: (r) => (
              <div className="actions">
                <button className="btn btn-sm" onClick={() => setEditing(r)}>Edit</button>
                <button className="btn btn-sm btn-light" onClick={() => toggle(r)}>{r[flag] ? 'Disable' : 'Enable'}</button>
              </div>
            ) },
          ]}
        />
      </Loader>
      {children}
      {editing && (
        <Modal title={`${editing._id ? 'Edit' : 'Add'} ${title}`} onClose={() => setEditing(null)}>
          <Form fields={fields} initial={editing._id ? toForm(editing) : editing} submit="Save" onSubmit={save} />
        </Modal>
      )}
    </>
  );
}
