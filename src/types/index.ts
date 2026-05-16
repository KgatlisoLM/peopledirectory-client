export interface Person {
  id: number;
  firstName: string;
  surname: string;
  fullName: string;
  email: string;
  mobileNumber: string;
  gender: string;
  addressLine: string;
  profilePictureUrl: string;
  jobTitle: string;
  countryId: number;
  country: string;
  cityId: number;
  city: string;
}

export interface PersonRequest {
  firstName: string;
  surname: string;
  email: string;
  mobileNumber: string;
  gender: string;
  addressLine: string;
  profilePictureUrl: string;
  jobTitle: string;
  countryId: number;
  cityId: number;
  countryName?: string;
  cityName?: string;
}

export interface Country {
  id: number;
  name: string;
}

export interface City {
  id: number;
  name: string;
  countryId: number;
}
