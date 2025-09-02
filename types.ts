export interface CartItemType {
  id: number;
  name: string;
  description: string[];
  imageUrl: string;
  quantity: number;
  pricePerPiece: number;
}

export interface ShippingFormData {
  name: string;
  attName: string;
  address: string;
  address2: string;
  zip: string;
  city: string;
  state: string;
  country: string;
}

export interface BillingFormData {
  isBusiness: boolean;
  companyName: string;
  vatNumber: string;
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  address2: string;
  zip: string;
  city: string;
  state: string;
  country: string;
  phone: string;
  orderReference: string;
  useDifferentShipping: boolean;
  shipping: ShippingFormData;
}

export type FormErrors = {
  [K in keyof Omit<BillingFormData, 'shipping' | 'isBusiness' | 'useDifferentShipping' | 'address2' | 'vatNumber' | 'orderReference' | 'companyName'>]?: string;
} & {
  companyName?: string;
  shipping?: {
    [K in keyof Omit<ShippingFormData, 'address2' | 'attName'>]?: string;
  }
};
