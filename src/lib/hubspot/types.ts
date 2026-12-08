/**
 * HubSpot Client Types
 *
 * Type definitions for HubSpot CRM API integration.
 * Strict TypeScript types with zero `any` usage.
 */

// ============================================================================
// Configuration Types
// ============================================================================

/**
 * HubSpot API Configuration
 */
export interface HubSpotConfig {
  /** HubSpot Private App Access Token (min 32 characters) */
  accessToken: string;
  /** HubSpot Portal ID (optional, used for reference) */
  portalId?: string;
  /** Whether HubSpot integration is enabled */
  enabled: boolean;
}

// ============================================================================
// CRM Object Types
// ============================================================================

/**
 * HubSpot Contact
 *
 * Represents a contact in HubSpot CRM.
 * Maps to /crm/v3/objects/contacts
 */
export interface HubSpotContact {
  /** HubSpot internal ID */
  id: string;
  /** Email address (null if not provided) */
  email: string | null;
  /** First name (null if not provided) */
  firstname: string | null;
  /** Last name (null if not provided) */
  lastname: string | null;
  /** Phone number */
  phone: string | null;
  /** Company name */
  company: string | null;
  /** Additional custom properties */
  properties: Record<string, string | number | boolean | null>;
  /** Creation timestamp (ISO 8601) */
  createdAt: string;
  /** Last update timestamp (ISO 8601) */
  updatedAt: string;
  /** Archive status */
  archived: boolean;
}

/**
 * HubSpot Company
 *
 * Represents a company in HubSpot CRM.
 * Maps to /crm/v3/objects/companies
 */
export interface HubSpotCompany {
  /** HubSpot internal ID */
  id: string;
  /** Company name */
  name: string;
  /** Company domain */
  domain: string | null;
  /** Industry */
  industry: string | null;
  /** Additional custom properties */
  properties: Record<string, string | number | boolean | null>;
  /** Creation timestamp (ISO 8601) */
  createdAt: string;
  /** Last update timestamp (ISO 8601) */
  updatedAt: string;
  /** Archive status */
  archived: boolean;
}

/**
 * HubSpot Deal
 *
 * Represents a deal in HubSpot CRM.
 * Maps to /crm/v3/objects/deals
 */
export interface HubSpotDeal {
  /** HubSpot internal ID */
  id: string;
  /** Deal name */
  dealname: string;
  /** Deal amount in cents */
  amount: number | null;
  /** Deal stage ID */
  dealstage: string;
  /** Pipeline ID */
  pipeline: string;
  /** Expected close date (ISO 8601) */
  closedate: string | null;
  /** Additional custom properties */
  properties: Record<string, string | number | boolean | null>;
  /** Creation timestamp (ISO 8601) */
  createdAt: string;
  /** Last update timestamp (ISO 8601) */
  updatedAt: string;
  /** Archive status */
  archived: boolean;
}

// ============================================================================
// API Response Types
// ============================================================================

/**
 * Generic API Response wrapper
 */
export interface ApiResponse<T> {
  /** Whether the request succeeded */
  success: boolean;
  /** Response data (if success) */
  data?: T;
  /** Error message (if failure) */
  error?: string;
}

/**
 * Paginated list response from HubSpot
 */
export interface HubSpotListResponse<T> {
  /** Results array */
  results: T[];
  /** Pagination cursor for next page */
  paging?: {
    next?: {
      after: string;
      link: string;
    };
  };
}

/**
 * Sync operation result
 */
export interface HubSpotSyncResult {
  /** Number of records created */
  created: number;
  /** Number of records updated */
  updated: number;
  /** Array of error messages */
  errors: string[];
}

// ============================================================================
// Input/Output Types for API calls
// ============================================================================

/**
 * Input data for creating a contact
 */
export interface CreateContactInput {
  email: string;
  firstname: string;
  lastname: string;
  phone?: string;
  company?: string;
  /** Additional properties to set */
  properties?: Record<string, string | number | boolean>;
}

/**
 * Input data for updating a contact
 */
export interface UpdateContactInput {
  email?: string;
  firstname?: string;
  lastname?: string;
  phone?: string;
  company?: string;
  /** Additional properties to update */
  properties?: Record<string, string | number | boolean>;
}

/**
 * Raw HubSpot API object (as returned by API)
 */
export interface HubSpotRawObject {
  id: string;
  properties: Record<string, string>;
  createdAt: string;
  updatedAt: string;
  archived: boolean;
}
