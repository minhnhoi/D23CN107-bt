import { useEffect, useState } from 'react';
import { Alert, Spinner, Table } from 'react-bootstrap';
import { fetchCollection } from '../services/api';
import { normalizeText } from '../utils/format';

function ProducersPage() {
  const [producers, setProducers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadProducers = async () => {
      try {
        setLoading(true);
        const data = await fetchCollection('producers');
        setProducers(data);
      } catch (apiError) {
        setError('Cannot load producers data. Please make sure json-server is running on port 3001.');
      } finally {
        setLoading(false);
      }
    };

    loadProducers();
  }, []);

  return (
    <section className="content-section">
      <h2 className="section-title">Producers List</h2>

      {loading && <LoadingState />}
      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && !error && (
        <div className="table-responsive shadow-sm rounded border overflow-hidden">
          <Table bordered hover className="mb-0 align-middle">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>Name</th>
              </tr>
            </thead>
            <tbody>
              {producers.map((producer) => (
                <tr key={producer.id}>
                  <td>{producer.id}</td>
                  <td>{normalizeText(producer.Name)}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}
    </section>
  );
}

function LoadingState() {
  return (
    <div className="loading-state">
      <Spinner animation="border" size="sm" />
      <span>Loading data...</span>
    </div>
  );
}

export default ProducersPage;
