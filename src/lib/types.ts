export interface ClientData {
  fullName: string;
  companyName: string;
  jobTitle: string;
  email: string;
  address: string;
}

export interface SignatureData {
  dataUrl: string;
  type: 'draw' | 'type';
  typedName?: string;
}

export enum AppStep {
  FORM = 'FORM',
  PREVIEW = 'PREVIEW',
  SUCCESS = 'SUCCESS',
}

export interface SignNDARequest {
  clientData: ClientData;
  signature: SignatureData;
  turnstileToken: string;
}

export interface SignNDAResponse {
  success: boolean;
  message?: string;
  error?: string;
}
