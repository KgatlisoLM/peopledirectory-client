import { http } from "./http";
import type { City, Country } from "../types";

export async function getCountries() {
  const response = await http.get<Country[]>("/locations/countries");
  return response.data;
}

export async function getCities(countryId: number) {
  const response = await http.get<City[]>(
    `/locations/countries/${countryId}/cities`,
  );
  return response.data;
}
