export type Listing = {
  id: number;
  sellerId: string;
  title: string;
  unit: string;
  unitPrice: number;
  currency: string;
  stock: number;
};

export type PagedResult<T> = {
  items: T[];
  page: number;
  pageSize: number;
  totalCount: number;
};

export type OrderLine = {
  listingId: number;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
};

export type Order = {
  id: number;
  buyerId: string;
  createdAt: string;
  status: string;
  total: number;
  currency: string;
  lines: OrderLine[];
};
