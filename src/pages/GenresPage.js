import { useEffect, useState } from 'react';
import { Alert, Badge, Col, Row, Spinner } from 'react-bootstrap';
import { fetchCollection } from '../services/api';
import { normalizeText } from '../utils/format';

function GenresPage() {
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadGenres = async () => {
      try {
        setLoading(true);
        const data = await fetchCollection('genres');
        setGenres(data);
      } catch (apiError) {
        setError('Cannot load genres data. Please make sure json-server is running on port 3001.');
      } finally {
        setLoading(false);
      }
    };

    loadGenres();
  }, []);

  return (
    <section className="content-section">
      <h2 className="section-title">Genres List</h2>

      {loading && <LoadingState />}
      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && !error && (
        <Row className="g-3">
          {genres.map((genre) => (
            <Col md={4} sm={6} key={genre.id}>
              <div className="genre-pill shadow-sm border rounded px-3 py-3">
                <Badge bg="secondary" className="me-2">#{genre.id}</Badge>
                <span>{normalizeText(genre.Title)}</span>
              </div>
            </Col>
          ))}
        </Row>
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

export default GenresPage;
