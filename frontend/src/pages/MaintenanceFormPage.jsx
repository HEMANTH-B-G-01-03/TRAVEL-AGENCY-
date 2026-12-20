import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Alert from '../components/common/Alert';
import ResourceForm from '../components/common/ResourceForm';
import Spinner from '../components/common/Spinner';
import { useToast } from '../context/ToastContext';
import { maintenanceApi } from '../services/maintenanceApi';
import { maintenanceFields, maintenanceDefaults } from '../config/maintenanceFields';

export default function MaintenanceFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const toast = useToast();
  const [initial, setInitial] = useState(isEdit ? null : maintenanceDefaults);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    maintenanceApi.get(id).then(setInitial).catch((err) => setError(err.message));
  }, [id, isEdit]);

  const handleSubmit = async (payload) => {
    setSaving(true);
    setError(null);
    try {
      if (isEdit) await maintenanceApi.update(id, payload);
      else await maintenanceApi.create(payload);
      toast.success(isEdit ? 'Maintenance record updated' : 'Maintenance record created');
      navigate('/maintenance');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="form-page">
      <header className="page-head">
        <h1>{isEdit ? 'Edit maintenance record' : 'New maintenance record'}</h1>
      </header>
      {error && <Alert type="error">{error}</Alert>}
      {!initial ? (
        <Spinner label="Loading maintenance record" />
      ) : (
        <ResourceForm
          fields={maintenanceFields}
          initialValues={initial}
          onSubmit={handleSubmit}
          submitting={saving}
          submitLabel={isEdit ? 'Save changes' : 'Create maintenance record'}
          onCancel={() => navigate('/maintenance')}
        />
      )}
    </section>
  );
}
