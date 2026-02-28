export interface User {
  id: number;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  registeredDate: string;
}

export interface RegistrationData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
}

export interface ApplicationData {
  id: number;
  parentName: string;
  email: string;
  phone: string;
  childName: string;
  childBirthDate: string;
  kitaId: number;
  kitaName: string;
  type: 'krippe' | 'kindergarten';
  preferredStartDate: string;
  specialNeeds: string;
  status: 'pending' | 'approved' | 'rejected';
  applicationDate: string;
}
