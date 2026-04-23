import { Container } from 'react-bootstrap';
import { Outlet } from 'react-router-dom';
import NavigationTabs from './NavigationTabs';

function GridIcon() {
  return (
    <span className="grid-icon" aria-hidden="true">
      <span></span>
      <span></span>
      <span></span>
      <span></span>
    </span>
  );
}

function MainLayout() {
  return (
    <div className="app-shell">
      <header className="top-strip">
        <Container className="top-strip-inner">
          <GridIcon />
        </Container>
      </header>

      <main className="page-content">
        <Container>
          <section className="dashboard-panel">
            <h1 className="dashboard-title">Dashboard</h1>
            <NavigationTabs />
            <Outlet />
          </section>
        </Container>
      </main>
    </div>
  );
}

export default MainLayout;
