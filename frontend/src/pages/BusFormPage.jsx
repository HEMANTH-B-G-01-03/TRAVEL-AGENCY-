import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Alert from '../components/common/Alert';
import ResourceForm from '../components/common/ResourceForm';
import Spinner from '../components/common/Spinner';
import { useToast } from '../context/ToastContext';
import { busApi } from '../services/busApi';
import { busFields, busDefaults } from '../config/busFields';

export default function BusFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const toast = useToast();
  const [initial, setInitial] = useState(isEdit ? null : busDefaults);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    busApi.get(id).then(setInitial).catch((err) => setError(err.message));
  }, [id, isEdit]);

  const handleSubmit = async (payload) => {
    setSaving(true);
    setError(null);
    try {
      if (isEdit) await busApi.update(id, payload);
      else await busApi.create(payload);
      toast.success(isEdit ? 'Bus updated' : 'Bus created');
      navigate('/buses');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="form-page">
      <header className="page-head">
        <h1>{isEdit ? 'Edit bus' : 'New bus'}</h1>
      </header>
      {error && <Alert type="error">{error}</Alert>}
      {!initial ? (
        <Spinner label="Loading bus" />
      ) : (
        <ResourceForm
          fields={busFields}
          initialValues={initial}
          onSubmit={handleSubmit}
          submitting={saving}
          submitLabel={isEdit ? 'Save changes' : 'Create bus'}
          onCancel={() => navigate('/buses')}
        />
      )}
    </section>
  );
}
