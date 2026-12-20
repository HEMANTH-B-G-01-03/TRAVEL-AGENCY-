import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Alert from '../components/common/Alert';
import ResourceForm from '../components/common/ResourceForm';
import Spinner from '../components/common/Spinner';
import { useToast } from '../context/ToastContext';
import { stopApi } from '../services/stopApi';
import { stopFields, stopDefaults } from '../config/stopFields';

export default function StopFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const toast = useToast();
  const [initial, setInitial] = useState(isEdit ? null : stopDefaults);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    stopApi.get(id).then(setInitial).catch((err) => setError(err.message));
  }, [id, isEdit]);

  const handleSubmit = async (payload) => {
    setSaving(true);
    setError(null);
    try {
      if (isEdit) await stopApi.update(id, payload);
      else await stopApi.create(payload);
      toast.success(isEdit ? 'Stop updated' : 'Stop created');
      navigate('/stops');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="form-page">
      <header className="page-head">
        <h1>{isEdit ? 'Edit stop' : 'New stop'}</h1>
      </header>
      {error && <Alert type="error">{error}</Alert>}
      {!initial ? (
        <Spinner label="Loading stop" />
      ) : (
        <ResourceForm
          fields={stopFields}
          initialValues={initial}
          onSubmit={handleSubmit}
          submitting={saving}
          submitLabel={isEdit ? 'Save changes' : 'Create stop'}
          onCancel={() => navigate('/stops')}
        />
      )}
    </section>
  );
}
