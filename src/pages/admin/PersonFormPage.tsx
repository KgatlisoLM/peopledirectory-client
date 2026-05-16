import {useEffect, useState, type SyntheticEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createPerson, getPerson, updatePerson } from "../../api/peopleApi";
import { getCities, getCountries } from "../../api/locationApi";
import type { City, Country, PersonRequest } from "../../types";
import axios from "axios";

const emptyForm: PersonRequest = {
  firstName: "",
  surname: "",
  email: "",
  mobileNumber: "",
  gender: "",
  addressLine: "",
  profilePictureUrl: "",
  jobTitle: "",
  countryId: 1,
  cityId: 1,
  countryName: "",
  cityName: "",
};

export function PersonFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const editing = Boolean(id);
  const [form, setForm] = useState<PersonRequest>(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [countries, setCountries] = useState<Country[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getCountries().then(setCountries);
  }, []);

  useEffect(() => {
    getCities(form.countryId).then((items) => {
      setCities(items);

      if (!items.some((city) => city.id === form.cityId)) {
        setForm((current) => ({ ...current, cityId: items[0]?.id ?? 0 }));
      }
    });
  }, [form.countryId]);

  useEffect(() => {
    if (id) {
      getPerson(Number(id)).then((person) => {
        setForm({
          firstName: person.firstName,
          surname: person.surname,
          email: person.email,
          mobileNumber: person.mobileNumber,
          gender: person.gender,
          addressLine: person.addressLine,
          profilePictureUrl: person.profilePictureUrl,
          jobTitle: person.jobTitle,
          countryId: person.countryId,
          cityId: person.cityId,
          countryName: person.country,
          cityName: person.city,
        });
      });
    }
  }, [id]);

  function updateField<K extends keyof PersonRequest>(
    key: K,
    value: PersonRequest[K],
  ) {
    setForm((current) => ({ ...current, [key]: value })); 
  }

async function handleSubmit(event: SyntheticEvent) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      if (editing && id) {
        await updatePerson(Number(id), form);
      } else {
        await createPerson(form);
      }
      navigate("/admin/people");
    } catch (err) {
     if (axios.isAxiosError(err) && err.response?.status === 409) {
      setError(err.response.data);
     } else {
       setError("Something went wrong. Please try again.");
     }
      setSubmitting(false);
    }
  }


  return (
    <section className="card form-card wide">
      <h1>{editing ? "Edit Person" : "Add Person"}</h1>
      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit} className="form-grid">
        <label>
          First Name
          <input
            required
            value={form.firstName}
            onChange={(event) => updateField("firstName", event.target.value)}
          />
        </label>
        <label>
          Surname
          <input
            required
            value={form.surname}
            onChange={(event) => updateField("surname", event.target.value)}
          />
        </label>
        <label>
          Email
          <input
            required
            type="email"
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
          />
        </label>
        <label>
          Mobile
          <input
            required
            value={form.mobileNumber}
            onChange={(event) =>
              updateField("mobileNumber", event.target.value)
            }
          />
        </label>
        <label>
          Gender
          <input
            required
            value={form.gender}
            onChange={(event) => updateField("gender", event.target.value)}
          />
        </label>
        <label>
          Job Title
          <input
            value={form.jobTitle}
            onChange={(event) => updateField("jobTitle", event.target.value)}
          />
        </label>
        <label>
          Profile Picture URL
          <input
            value={form.profilePictureUrl}
            onChange={(event) =>
              updateField("profilePictureUrl", event.target.value)
            }
          />
        </label>
        <label>
          Address
          <input
            required
            value={form.addressLine}
            onChange={(event) => updateField("addressLine", event.target.value)}
          />
        </label>
        <label>
          Country
          <select
            value={form.countryId}
            onChange={(event) => {
              const selected = countries.find(
                (c) => c.id === Number(event.target.value),
              );
              updateField("countryId", Number(event.target.value));
              updateField("countryName", selected?.name ?? "");
            }}
          >
            {countries.map((country) => (
              <option key={country.id} value={country.id}>
                {country.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          City
          <select
            value={form.cityId}
            onChange={(event) => {
              const selected = cities.find(
                (c) => c.id === Number(event.target.value),
              );
              updateField("cityId", Number(event.target.value));
              updateField("cityName", selected?.name ?? "");
            }}
          >
            {cities.map((city) => (
              <option key={city.id} value={city.id}>
                {city.name}
              </option>
            ))}
          </select>
        </label>
        <button type="submit" disabled={submitting}>
          {submitting
            ? "Saving..."
            : editing
              ? "Save Changes"
              : "Create Person"}
        </button>
      </form>
    </section>
  );
}
