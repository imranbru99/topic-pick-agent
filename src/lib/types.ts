export type AppRole = "ADMIN" | "STAFF" | "USER";

export type SessionUser = {
  id: string;
  email: string;
  name: string;
  phone: string;
  address: string;
  notifyOnFiling: boolean;
  role: AppRole;
  permissions: string[];
};

export type FormState = {
  error?: string;
  ok?: string;
};

export type PickFilters = {
  q: string;
  filed: string;
  from: string;
  to: string;
  ownerId: string;
};

export type PickRow = {
  id: string;
  word: string;
  filedTitle: string;
  note: string;
  pickedOn: Date;
  learner: string;
  email: string;
};

export type ProjectRow = {
  id: string;
  word: string;
  title: string;
  materials: string;
  caution: string;
  active: boolean;
  picks: number;
};
