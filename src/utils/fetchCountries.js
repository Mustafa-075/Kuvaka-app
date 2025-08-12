export async function fetchCountries() {
  const res = await fetch('https://restcountries.com/v3.1/all');
  if (!res.ok) throw new Error('Failed to fetch countries');
  const data = await res.json();

  return data
    .map((c) => {
      const code =
        c.idd?.root && c.idd?.suffixes
          ? `${c.idd.root}${c.idd.suffixes[0]}`
          : '';
      return {
        name: c.name?.common || '',
        cca2: c.cca2,
        callingCode: code,
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}
