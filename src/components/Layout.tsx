import { Outlet } from 'react-router-dom';
import { Banner } from './Banner';
import { Footer } from './Footer';
import { Header } from './Header';

export function Layout() {
  return (
    <>
      <Header />
      <main className="container">
        <div className="row">
          <div className="col">
            <Banner />
            <Outlet />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
