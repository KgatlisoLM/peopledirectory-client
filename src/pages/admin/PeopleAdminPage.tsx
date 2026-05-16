import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deletePerson, getPeople } from "../../api/peopleApi";
import type { Person } from "../../types";

export function PeopleAdminPage() {
  const [people, setPeople] = useState<Person[]>([]);

  async function loadPeople() {
    const results = await getPeople();
    setPeople(results);
  }

  useEffect(() => {
    loadPeople();
  }, []);

  async function handleDelete(id: number) {
    const confirmed = window.confirm("Delete this person?");

    if (!confirmed) {
      return;
    }

    await deletePerson(id);
    await loadPeople();
  }

  return (
    <section>
      <div className="page-header">
        <h1>Manage People</h1>
        <Link className="button" to="/admin/people/new">
          Add Person
        </Link>
      </div>

      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Location</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {people.map((person) => (
              <tr key={person.id}>
                <td>{person.fullName}</td>
                <td>{person.email}</td>
                <td>
                  {person.city}, {person.country}
                </td>
                <td>
                  <Link to={`/admin/people/${person.id}/edit`}>Edit</Link>
                  {" | "}
                  <button
                    className="link-button"
                    onClick={() => handleDelete(person.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
