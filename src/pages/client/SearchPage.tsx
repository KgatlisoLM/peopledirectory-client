import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { searchPeople } from "../../api/peopleApi";
import { getCities, getCountries } from "../../api/locationApi";
import type { City, Country, Person } from "../../types";

export function SearchPage() {
  const [query, setQuery] = useState("");
  const [people, setPeople] = useState<Person[]>([]);
  const [countries, setCountries] = useState<Country[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [countryId, setCountryId] = useState<number | undefined>();
  const [cityId, setCityId] = useState<number | undefined>();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getCountries().then(setCountries);
  }, []);

  useEffect(() => {
    if (!countryId) {
      setCities([]);
      setCityId(undefined);
      return;
    }

    getCities(countryId).then(setCities);
  }, [countryId]);

  useEffect(() => {
    const handle = window.setTimeout(async () => {
      setLoading(true);

      try {
        const results = await searchPeople(query, countryId, cityId);
        setPeople(results);
      } finally {
        setLoading(false);
      }
    }, 350);

    return () => window.clearTimeout(handle);
  }, [query, countryId, cityId]);

  return (
    <section>
      <h1>People Directory</h1>
      <p>Search by first name or surname. Filter by country and city.</p>

      <div className="card controls">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by first name or surname"
        />

        <select
          value={countryId ?? ""}
          onChange={(event) =>
            setCountryId(
              event.target.value ? Number(event.target.value) : undefined,
            )
          }
        >
          <option value="">All countries</option>
          {countries.map((country) => (
            <option key={country.id} value={country.id}>
              {country.name}
            </option>
          ))}
        </select>

        <select
          value={cityId ?? ""}
          onChange={(event) =>
            setCityId(
              event.target.value ? Number(event.target.value) : undefined,
            )
          }
          disabled={!countryId}
        >
          <option value="">All cities</option>
          {cities.map((city) => (
            <option key={city.id} value={city.id}>
              {city.name}
            </option>
          ))}
        </select>
      </div>

      {loading && <p>Loading...</p>}

      <div className="grid">
        {people.map((person) => (
          <Link
            className="person-card"
            to={`/people/${person.id}`}
            key={person.id}
          >
            <img
              src={person.profilePictureUrl || "https://i.pravatar.cc/150"}
              alt={person.fullName}
            />
            <div>
              <strong>{person.fullName}</strong>
              <p>{person.jobTitle}</p>
              <small>
                {person.city}, {person.country}
              </small>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
