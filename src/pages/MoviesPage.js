import { useEffect, useMemo, useState } from 'react';
import { Alert, Button, Col, Form, Pagination, Row, Spinner, Table } from 'react-bootstrap';
import { fetchCollection } from '../services/api';
import { formatDate, normalizeText } from '../utils/format';

const PAGE_SIZE = 5;

function MoviesPage() {
  const [movies, setMovies] = useState([]);
  const [producers, setProducers] = useState([]);
  const [directors, setDirectors] = useState([]);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedProducer, setSelectedProducer] = useState('All');
  const [selectedDirector, setSelectedDirector] = useState('All');
  const [sortDirection, setSortDirection] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadMoviesPage = async () => {
      try {
        setLoading(true);

        const [moviesData, producersData, directorsData] = await Promise.all([
          fetchCollection('movies'),
          fetchCollection('producers'),
          fetchCollection('directors')
        ]);

        setMovies(moviesData);
        setProducers(producersData);
        setDirectors(directorsData);
      } catch (apiError) {
        setError('Cannot load movies data. Please make sure json-server is running on port 3001.');
      } finally {
        setLoading(false);
      }
    };

    loadMoviesPage();
  }, []);

  const producerMap = useMemo(
    () => new Map(producers.map((producer) => [producer.id, normalizeText(producer.Name)])),
    [producers]
  );

  const directorMap = useMemo(
    () => new Map(directors.map((director) => [director.id, normalizeText(director.FullName)])),
    [directors]
  );

  const filteredMovies = useMemo(() => {
    const keyword = normalizeText(searchKeyword).toLowerCase();

    const result = movies.filter((movie) => {
      const title = normalizeText(movie.Title);
      const producerName = producerMap.get(movie.ProducerId) ?? '';
      const directorName = directorMap.get(movie.DirectorId) ?? '';

      const matchesKeyword = !keyword || title.toLowerCase().includes(keyword);
      const matchesProducer = selectedProducer === 'All' || producerName === selectedProducer;
      const matchesDirector = selectedDirector === 'All' || directorName === selectedDirector;

      return matchesKeyword && matchesProducer && matchesDirector;
    });

    return result.sort((firstMovie, secondMovie) => {
      const firstDate = new Date(firstMovie.ReleaseDate).getTime();
      const secondDate = new Date(secondMovie.ReleaseDate).getTime();

      return sortDirection === 'asc' ? firstDate - secondDate : secondDate - firstDate;
    });
  }, [movies, searchKeyword, selectedProducer, selectedDirector, sortDirection, producerMap, directorMap]);

  const totalPages = Math.max(1, Math.ceil(filteredMovies.length / PAGE_SIZE));

  const paginatedMovies = useMemo(() => {
    const safePage = Math.min(currentPage, totalPages);
    const startIndex = (safePage - 1) * PAGE_SIZE;
    return filteredMovies.slice(startIndex, startIndex + PAGE_SIZE);
  }, [filteredMovies, currentPage, totalPages]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchKeyword, selectedProducer, selectedDirector, sortDirection]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  return (
    <section className="content-section">
      <h2 className="section-title">Movies List</h2>

      <Row className="g-3 align-items-center mb-3">
        <Col lg={3} md={6}>
          <Form.Control
            type="text"
            placeholder="Search title..."
            value={searchKeyword}
            onChange={(event) => setSearchKeyword(event.target.value)}
          />
        </Col>
        <Col lg={3} md={6}>
          <Form.Select value={selectedProducer} onChange={(event) => setSelectedProducer(event.target.value)}>
            <option value="All">All Producers</option>
            {producers.map((producer) => (
              <option key={producer.id} value={normalizeText(producer.Name)}>
                {normalizeText(producer.Name)}
              </option>
            ))}
          </Form.Select>
        </Col>
        <Col lg={3} md={6}>
          <Form.Select value={selectedDirector} onChange={(event) => setSelectedDirector(event.target.value)}>
            <option value="All">All Directors</option>
            {directors.map((director) => (
              <option key={director.id} value={normalizeText(director.FullName)}>
                {normalizeText(director.FullName)}
              </option>
            ))}
          </Form.Select>
        </Col>
        <Col lg={3} md={6}>
          <Button
            variant="primary"
            className="sort-button"
            onClick={() => setSortDirection((currentValue) => (currentValue === 'asc' ? 'desc' : 'asc'))}
          >
            Sort Date ({sortDirection})
          </Button>
        </Col>
      </Row>

      {loading && <LoadingState />}
      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && !error && (
        <>
          <div className="table-responsive shadow-sm rounded border overflow-hidden">
            <Table bordered hover className="mb-0 align-middle">
              <thead className="table-light">
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Release</th>
                  <th>Language</th>
                  <th>Producer</th>
                  <th>Director</th>
                </tr>
              </thead>
              <tbody>
                {paginatedMovies.length > 0 ? (
                  paginatedMovies.map((movie) => (
                    <tr key={movie.id}>
                      <td>{movie.id}</td>
                      <td>{normalizeText(movie.Title)}</td>
                      <td>{formatDate(movie.ReleaseDate)}</td>
                      <td>{normalizeText(movie.Language)}</td>
                      <td>{producerMap.get(movie.ProducerId) ?? 'Unknown'}</td>
                      <td>{directorMap.get(movie.DirectorId) ?? 'Unknown'}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="text-center py-4 text-muted">
                      No movie found.
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </div>

          <div className="pagination-wrapper">
            <Pagination className="mb-0">
              {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
                <Pagination.Item
                  key={pageNumber}
                  active={pageNumber === currentPage}
                  onClick={() => setCurrentPage(pageNumber)}
                >
                  {pageNumber}
                </Pagination.Item>
              ))}
            </Pagination>
          </div>
        </>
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

export default MoviesPage;
