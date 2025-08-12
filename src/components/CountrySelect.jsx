import React, { useEffect, useState } from 'react';
import { fetchCountries } from '../utils/fetchCountries';
import LoadingSkeleton from './LoadingSkeleton';

export default function CountrySelect({ value, onChange }) {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCountries()
      .then((data) => {
        setCountries(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSkeleton className="h-10 w-full" />;

  return (
    <select
      value={value?.cca2 || ''}
      onChange={(e) =>
        onChange(countries.find((c) => c.cca2 === e.target.value))
      }
      className="border rounded p-2 w-full"
    >
      <option value="">Select country</option>
      {countries.map((c) => (
        <option key={c.cca2} value={c.cca2}>
          {c.name} {c.callingCode && `(${c.callingCode})`}
        </option>
      ))}
    </select>
  );
}
