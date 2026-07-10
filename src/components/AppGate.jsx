import { useState } from 'react';
import Loader from './Loader';

export default function AppGate({ children }) {
  const [loading, setLoading] = useState(true);
  return (
    <>
      {loading && <Loader onFinish={() => setLoading(false)} />}
      {children}
    </>
  );
}
