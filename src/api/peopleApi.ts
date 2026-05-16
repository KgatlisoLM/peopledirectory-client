import { http } from "./http";
import type { Person, PersonRequest } from "../types";

export async function searchPeople(
  query: string,
  countryId?: number,
  cityId?: number,
) {
  const params = new URLSearchParams();

  if (query) params.append("query", query);
  if (countryId) params.append("countryId", String(countryId));
  if (cityId) params.append("cityId", String(cityId));

  const response = await http.get<Person[]>(
    `/people/search?${params.toString()}`,
  );
  return response.data;
}

export async function getPeople() {
  const response = await http.get<Person[]>("/people");
  return response.data;
}

export async function getPerson(id: number) {
  const response = await http.get<Person>(`/people/${id}`);
  return response.data;
}

export async function createPerson(payload: PersonRequest) {
  const response = await http.post<Person>("/people", payload);
  return response.data;
}

export async function updatePerson(id: number, payload: PersonRequest) {
  const response = await http.put<Person>(`/people/${id}`, payload);
  return response.data;
}

export async function deletePerson(id: number) {
  await http.delete(`/people/${id}`);
}