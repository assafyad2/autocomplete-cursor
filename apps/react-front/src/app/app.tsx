import { useEffect, useState } from 'react';
import styles from './app.module.scss';
import { AutoCompletePage, Header } from './components';

import { Route, Routes, Link } from 'react-router-dom';

export function App() {
  return (
    <div className={styles.app}>
      <Routes>
        <Route
          path="/"
          element={
            <div>
              <Header />
              <Link to="/autocomplete">go to autocomplete page</Link>
            </div>
          }
        />
        <Route path="/autocomplete" element={<AutoCompletePage />} />
        <Route
          path="/error"
          element={
            <div>
              {/** layout */}
              <Header />
              <div>Opps... Error</div>
              <Link to="/">go back to homepage</Link>
            </div>
          }
        />
        <Route
          path="/notFound"
          element={
            <div>
              {/** layout */}
              <Header />
              <div>page not found</div>
              <Link to="/">go back to homepage</Link>
            </div>
          }
        />
      </Routes>
      {/* END: routes */}
    </div>
  );
}

// module.exports
export default App;
