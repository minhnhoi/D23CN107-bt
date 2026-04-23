import { useEffect, useMemo, useState } from 'react';
import { Alert, Card, Col, Form, Row, Spinner } from 'react-bootstrap';
import { fetchCollection } from '../services/api';
import { formatGender, formatDate, normalizeText } from '../utils/format';

function StarsPage() {
  const [stars, setStars] = useState([]);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [genderFilter, setGenderFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadStars = async () => {
      try {
        setLoading(true);
        const data = await fetchCollection('stars');
        setStars(data);
      } catch (apiError) {
        setError('Cannot load stars data. Please make sure json-server is running on port 3001.');
      } finally {
        setLoading(false);
      }
    };

    loadStars();
  }, []);

  const filteredStars = useMemo(() => {
    const keyword = normalizeText(searchKeyword).toLowerCase();

    return stars.filter((star) => {
      const matchesKeyword = !keyword || normalizeText(star.FullName).toLowerCase().includes(keyword);
      const starGender = formatGender(star.Male);
      const matchesGender = genderFilter === 'All' || starGender === genderFilter;

      return matchesKeyword && matchesGender;
    });
  }, [stars, searchKeyword, genderFilter]);

  return (
    <section className="content-section">
      <h2 className="section-title">Stars List</h2>

      <Row className="g-3 mb-4">
        <Col md={6}>
          <Form.Control
            type="text"
            placeholder="Search by full name..."
            value={searchKeyword}
            onChange={(event) => setSearchKeyword(event.target.value)}
          />
        </Col>
        <Col md={3}>
          <Form.Select value={genderFilter} onChange={(event) => setGenderFilter(event.target.value)}>
            <option value="All">All</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </Form.Select>
        </Col>
      </Row>

      {loading && <LoadingState />}
      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && !error && (
        <Row className="g-3">
          {filteredStars.length > 0 ? (
            filteredStars.map((star) => (
              <Col lg={4} md={6} key={star.id}>
                <Card className="h-100 shadow-sm star-card">
                  <Card.Body>
                    <Card.Title className="star-name">{normalizeText(star.FullName)}</Card.Title>
                    <Card.Text className="star-field"><strong>Gender:</strong> {formatGender(star.Male)}</Card.Text>
                    <Card.Text className="star-field"><strong>DOB:</strong> {formatDate(star.Dob)}</Card.Text>
                    <Card.Text className="star-field"><strong>Nationality:</strong> {normalizeText(star.Nationality)}</Card.Text>
                    <Card.Text className="star-description"><strong>Description:</strong> {normalizeText(star.Description)}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))
          ) : (
            <Col xs={12}>
              <div className="empty-result shadow-sm border rounded">No star found.</div>
            </Col>
          )}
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

export default StarsPage;
