import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Alert from '../components/common/Alert';
import ResourceForm from '../components/common/ResourceForm';
import Spinner from '../components/common/Spinner';
import { useToast } from '../context/ToastContext';
import { routeApi } from '../services/routeApi';
import { routeFields, routeDefaults } from '../config/routeFields';

export default function RouteFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const toast = useToast();
  const [initial, setInitial] = useState(isEdit ? null : routeDefaults);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    routeApi.get(id).then(setInitial).catch((err) => setError(err.message));
  }, [id, isEdit]);

  const handleSubmit = async (payload) => {
    setSaving(true);
    setError(null);
    try {
      if (isEdit) await routeApi.update(id, payload);
      else await routeApi.create(payload);
      toast.success(isEdit ? 'Route updated' : 'Route created');
      navigate('/routes');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="form-page">
      <header className="page-head">
        <h1>{isEdit ? 'Edit route' : 'New route'}</h1>
      </header>
      {error && <Alert type="error">{error}</Alert>}
      {!initial ? (
        <Spinner label="Loading route" />
      ) : (
        <ResourceForm
          fields={routeFields}
          initialValues={initial}
          onSubmit={handleSubmit}
          submitting={saving}
          submitLabel={isEdit ? 'Save changes' : 'Create route'}
          onCancel={() => navigate('/routes')}
        />
      )}
    </section>
  );
}
