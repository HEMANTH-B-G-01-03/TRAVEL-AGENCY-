import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Alert from '../components/common/Alert';
import ResourceForm from '../components/common/ResourceForm';
import Spinner from '../components/common/Spinner';
import { useToast } from '../context/ToastContext';
import { paymentApi } from '../services/paymentApi';
import { paymentFields, paymentDefaults } from '../config/paymentFields';

export default function PaymentFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const toast = useToast();
  const [initial, setInitial] = useState(isEdit ? null : paymentDefaults);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    paymentApi.get(id).then(setInitial).catch((err) => setError(err.message));
  }, [id, isEdit]);

  const handleSubmit = async (payload) => {
    setSaving(true);
    setError(null);
    try {
      if (isEdit) await paymentApi.update(id, payload);
      else await paymentApi.create(payload);
      toast.success(isEdit ? 'Payment updated' : 'Payment created');
      navigate('/payments');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="form-page">
      <header className="page-head">
        <h1>{isEdit ? 'Edit payment' : 'New payment'}</h1>
      </header>
      {error && <Alert type="error">{error}</Alert>}
      {!initial ? (
        <Spinner label="Loading payment" />
      ) : (
        <ResourceForm
          fields={paymentFields}
          initialValues={initial}
          onSubmit={handleSubmit}
          submitting={saving}
          submitLabel={isEdit ? 'Save changes' : 'Create payment'}
          onCancel={() => navigate('/payments')}
        />
      )}
    </section>
  );
}
