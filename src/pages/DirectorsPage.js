import { useEffect, useMemo, useState } from 'react';
import { Alert, Form, Spinner, Table } from 'react-bootstrap';
import { fetchCollection } from '../services/api';
import { formatGender, formatDate, normalizeText } from '../utils/format';

function DirectorsPage() {
  const [directors, setDirectors] = useState([]);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadDirectors = async () => {
      try {
        setLoading(true);
        const data = await fetchCollection('directors');
        setDirectors(data);
      } catch (apiError) {
        setError('Cannot load directors data. Please make sure json-server is running on port 3001.');
      } finally {
        setLoading(false);
      }
    };

    loadDirectors();
  }, []);

  const filteredDirectors = useMemo(() => {
    const keyword = normalizeText(searchKeyword).toLowerCase();

    if (!keyword) {
      return directors;
    }

    return directors.filter((director) =>
      normalizeText(director.FullName).toLowerCase().includes(keyword)
    );
  }, [directors, searchKeyword]);

  return (
    <section className="content-section">
      <h2 className="section-title">Directors List</h2>

      <Form.Control
        type="text"
        placeholder="Search by full name..."
        value={searchKeyword}
        onChange={(event) => setSearchKeyword(event.target.value)}
        className="search-control"
      />

      {loading && <LoadingState />}
      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && !error && (
        <div className="table-responsive shadow-sm rounded border overflow-hidden">
          <Table bordered hover className="mb-0 align-middle directors-table">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>Full Name</th>
                <th>Gender</th>
                <th>DOB</th>
                <th>Nationality</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {filteredDirectors.length > 0 ? (
                filteredDirectors.map((director) => (
                  <tr key={director.id}>
                    <td>{director.id}</td>
                    <td>{normalizeText(director.FullName)}</td>
                    <td>{formatGender(director.Male)}</td>
                    <td>{formatDate(director.Dob)}</td>
                    <td>{normalizeText(director.Nationality)}</td>
                    <td>{normalizeText(director.Description)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="text-center py-4 text-muted">
                    No director found.
                  </td>
                </tr>
              )}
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

export default DirectorsPage;
