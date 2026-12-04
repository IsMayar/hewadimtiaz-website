import { company } from './company'

export const registrations = [
  { id: 'business-license', title: 'License number', value: company.license, description: 'The company publishes this business license identifier. Request a current copy and confirm its validity with the issuing authority.', items: ['Business license copy', 'Issuing authority and validity dates'] },
  { id: 'tax-registration', title: 'TIN number', value: company.tin, description: 'A tax identification number identifies a taxpayer for administrative purposes. Confirm current tax documentation directly with the company.', items: ['Tax registration document', 'Registered taxpayer information'] },
  { id: 'ungm-registration', title: 'UNGM number', value: company.ungm, description: 'The United Nations Global Marketplace is a procurement platform. A published registration number does not establish contract awards or current eligibility.', items: ['Supplier registration information', 'Tender-specific eligibility requirements'] },
] as const
