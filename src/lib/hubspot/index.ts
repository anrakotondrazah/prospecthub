/**
 * HubSpot Client
 *
 * TypeScript client for HubSpot CRM API v3.
 * Handles authentication, request/response formatting, and error handling.
 */

import { z } from "zod";
import type {
  HubSpotConfig,
  HubSpotContact,
  HubSpotCompany,
  HubSpotDeal,
  HubSpotListResponse,
  HubSpotSyncResult,
  CreateContactInput,
  UpdateContactInput,
  ApiResponse,
  HubSpotRawObject,
} from "./types";

// ============================================================================
// Configuration Validation
// ============================================================================

const HubSpotConfigSchema = z.object({
  accessToken: z
    .string()
    .min(32, "Access token must be at least 32 characters")
    .regex(/^[a-zA-Z0-9_-]+$/, "Invalid access token format"),
  portalId: z.string().optional(),
  enabled: z.boolean(),
});

// ============================================================================
// HubSpot Client Class
// ============================================================================

export class HubSpotClient {
  private readonly baseUrl = "https://api.hubapi.com";
  private readonly accessToken: string;
  private readonly enabled: boolean;

  constructor(config: HubSpotConfig) {
    // Validate configuration with Zod
    const validated = HubSpotConfigSchema.parse(config);
    this.accessToken = validated.accessToken;
    this.enabled = validated.enabled;
  }

  /**
   * Test API connection by fetching one contact
   */
  async testConnection(): Promise<ApiResponse<boolean>> {
    if (!this.enabled) {
      return {
        success: false,
        error: "HubSpot integration is disabled",
      };
    }

    try {
      const url = `${this.baseUrl}/crm/v3/objects/contacts?limit=1`;
      const response = await fetch(url, {
        method: "GET",
        headers: this.getHeaders(),
      });

      if (!response.ok) {
        const errorData = await this.parseError(response);
        return {
          success: false,
          error: errorData,
        };
      }

      return {
        success: true,
        data: true,
      };
    } catch (error: unknown) {
      return {
        success: false,
        error: this.formatError(error),
      };
    }
  }

  /**
   * Get contacts from HubSpot
   */
  async getContacts(
    limit = 100,
    after?: string
  ): Promise<ApiResponse<HubSpotListResponse<HubSpotContact>>> {
    if (!this.enabled) {
      return {
        success: false,
        error: "HubSpot integration is disabled",
      };
    }

    try {
      const params = new URLSearchParams({
        limit: String(limit),
        ...(after && { after }),
      });

      const url = `${this.baseUrl}/crm/v3/objects/contacts?${params}`;
      const response = await fetch(url, {
        method: "GET",
        headers: this.getHeaders(),
      });

      if (!response.ok) {
        const errorData = await this.parseError(response);
        return {
          success: false,
          error: errorData,
        };
      }

      const data = await response.json();
      const contacts = this.parseContactList(data);

      return {
        success: true,
        data: contacts,
      };
    } catch (error: unknown) {
      return {
        success: false,
        error: this.formatError(error),
      };
    }
  }

  /**
   * Get companies from HubSpot
   */
  async getCompanies(
    limit = 100,
    after?: string
  ): Promise<ApiResponse<HubSpotListResponse<HubSpotCompany>>> {
    if (!this.enabled) {
      return {
        success: false,
        error: "HubSpot integration is disabled",
      };
    }

    try {
      const params = new URLSearchParams({
        limit: String(limit),
        ...(after && { after }),
      });

      const url = `${this.baseUrl}/crm/v3/objects/companies?${params}`;
      const response = await fetch(url, {
        method: "GET",
        headers: this.getHeaders(),
      });

      if (!response.ok) {
        const errorData = await this.parseError(response);
        return {
          success: false,
          error: errorData,
        };
      }

      const data = await response.json();
      const companies = this.parseCompanyList(data);

      return {
        success: true,
        data: companies,
      };
    } catch (error: unknown) {
      return {
        success: false,
        error: this.formatError(error),
      };
    }
  }

  /**
   * Get deals from HubSpot
   */
  async getDeals(
    limit = 100,
    after?: string
  ): Promise<ApiResponse<HubSpotListResponse<HubSpotDeal>>> {
    if (!this.enabled) {
      return {
        success: false,
        error: "HubSpot integration is disabled",
      };
    }

    try {
      const params = new URLSearchParams({
        limit: String(limit),
        ...(after && { after }),
      });

      const url = `${this.baseUrl}/crm/v3/objects/deals?${params}`;
      const response = await fetch(url, {
        method: "GET",
        headers: this.getHeaders(),
      });

      if (!response.ok) {
        const errorData = await this.parseError(response);
        return {
          success: false,
          error: errorData,
        };
      }

      const data = await response.json();
      const deals = this.parseDealList(data);

      return {
        success: true,
        data: deals,
      };
    } catch (error: unknown) {
      return {
        success: false,
        error: this.formatError(error),
      };
    }
  }

  /**
   * Create a new contact
   */
  async createContact(
    input: CreateContactInput
  ): Promise<ApiResponse<HubSpotContact>> {
    if (!this.enabled) {
      return {
        success: false,
        error: "HubSpot integration is disabled",
      };
    }

    try {
      const properties: Record<string, string | number | boolean> = {
        email: input.email,
        firstname: input.firstname,
        lastname: input.lastname,
        ...(input.phone && { phone: input.phone }),
        ...(input.company && { company: input.company }),
        ...input.properties,
      };

      const url = `${this.baseUrl}/crm/v3/objects/contacts`;
      const response = await fetch(url, {
        method: "POST",
        headers: this.getHeaders(),
        body: JSON.stringify({ properties }),
      });

      if (!response.ok) {
        const errorData = await this.parseError(response);
        return {
          success: false,
          error: errorData,
        };
      }

      const data = await response.json();
      const contact = this.parseContact(data);

      return {
        success: true,
        data: contact,
      };
    } catch (error: unknown) {
      return {
        success: false,
        error: this.formatError(error),
      };
    }
  }

  /**
   * Update an existing contact
   */
  async updateContact(
    id: string,
    input: UpdateContactInput
  ): Promise<ApiResponse<HubSpotContact>> {
    if (!this.enabled) {
      return {
        success: false,
        error: "HubSpot integration is disabled",
      };
    }

    try {
      const properties: Record<string, string | number | boolean> = {
        ...(input.email && { email: input.email }),
        ...(input.firstname && { firstname: input.firstname }),
        ...(input.lastname && { lastname: input.lastname }),
        ...(input.phone && { phone: input.phone }),
        ...(input.company && { company: input.company }),
        ...input.properties,
      };

      const url = `${this.baseUrl}/crm/v3/objects/contacts/${id}`;
      const response = await fetch(url, {
        method: "PATCH",
        headers: this.getHeaders(),
        body: JSON.stringify({ properties }),
      });

      if (!response.ok) {
        const errorData = await this.parseError(response);
        return {
          success: false,
          error: errorData,
        };
      }

      const data = await response.json();
      const contact = this.parseContact(data);

      return {
        success: true,
        data: contact,
      };
    } catch (error: unknown) {
      return {
        success: false,
        error: this.formatError(error),
      };
    }
  }

  // ==========================================================================
  // Private Helpers
  // ==========================================================================

  private getHeaders(): Record<string, string> {
    return {
      Authorization: `Bearer ${this.accessToken}`,
      "Content-Type": "application/json",
    };
  }

  private async parseError(response: Response): Promise<string> {
    try {
      const error = await response.json();
      return error.message || `HTTP ${response.status}: ${response.statusText}`;
    } catch {
      return `HTTP ${response.status}: ${response.statusText}`;
    }
  }

  private formatError(error: unknown): string {
    if (error instanceof Error) {
      return error.message;
    }
    return String(error);
  }

  private parseContact(raw: HubSpotRawObject): HubSpotContact {
    const props = raw.properties;
    return {
      id: raw.id,
      email: props.email || null,
      firstname: props.firstname || null,
      lastname: props.lastname || null,
      phone: props.phone || null,
      company: props.company || null,
      properties: props,
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
      archived: raw.archived,
    };
  }

  private parseContactList(
    data: HubSpotListResponse<HubSpotRawObject>
  ): HubSpotListResponse<HubSpotContact> {
    return {
      results: data.results.map((raw) => this.parseContact(raw)),
      paging: data.paging,
    };
  }

  private parseCompany(raw: HubSpotRawObject): HubSpotCompany {
    const props = raw.properties;
    return {
      id: raw.id,
      name: props.name || "",
      domain: props.domain || null,
      industry: props.industry || null,
      properties: props,
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
      archived: raw.archived,
    };
  }

  private parseCompanyList(
    data: HubSpotListResponse<HubSpotRawObject>
  ): HubSpotListResponse<HubSpotCompany> {
    return {
      results: data.results.map((raw) => this.parseCompany(raw)),
      paging: data.paging,
    };
  }

  private parseDeal(raw: HubSpotRawObject): HubSpotDeal {
    const props = raw.properties;
    return {
      id: raw.id,
      dealname: props.dealname || "",
      amount: props.amount ? Number(props.amount) : null,
      dealstage: props.dealstage || "",
      pipeline: props.pipeline || "",
      closedate: props.closedate || null,
      properties: props,
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
      archived: raw.archived,
    };
  }

  private parseDealList(
    data: HubSpotListResponse<HubSpotRawObject>
  ): HubSpotListResponse<HubSpotDeal> {
    return {
      results: data.results.map((raw) => this.parseDeal(raw)),
      paging: data.paging,
    };
  }
}

// ============================================================================
// Factory Function
// ============================================================================

/**
 * Create a new HubSpot client instance
 */
export function createHubSpotClient(config: HubSpotConfig): HubSpotClient {
  return new HubSpotClient(config);
}

// ============================================================================
// Re-export Types
// ============================================================================

export * from "./types";
