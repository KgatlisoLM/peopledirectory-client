import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPerson } from "../../api/peopleApi";
import type { Person } from "../../types";

export function PersonDetailsPage() {
  const { id } = useParams();
  const [person, setPerson] = useState<Person | null>(null);

  useEffect(() => {
    if (id) {
      getPerson(Number(id)).then(setPerson);
    }
  }, [id]);

  if (!person) {
    return <p>Loading...</p>;
  }

  return (
    <section className="card detail">
      <img
        src={person.profilePictureUrl || "https://i.pravatar.cc/150"}
        alt={person.fullName}
      />
      <div>
        <h1>{person.fullName}</h1>
        <p>{person.jobTitle}</p>
        <dl>
          <dt>Email</dt>
          <dd>{person.email}</dd>
          <dt>Mobile</dt>
          <dd>{person.mobileNumber}</dd>
          <dt>Gender</dt>
          <dd>{person.gender}</dd>
          <dt>Address</dt>
          <dd>
            {person.addressLine}, {person.city}, {person.country}
          </dd>
        </dl>
      </div>
    </section>
  );
}
