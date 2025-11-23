import { apiClient, ApiClient } from '@dpfront/core/api';
import { ApiResult } from '@dpfront/core/lib/api/types';

export interface AgentSettingsFormData {
  frequency: number;
  liveFrequency: boolean;
  trendsIntensity: number;
  accounts: string[];
  keywords: string[];
  personaOption: 'myAccount' | 'copyStyle' | 'customPrompt';
  myAccountInfluence?: number;
  copyStyleInfluence?: number;
  copyStyleAccount?: string;
  customPrompt?: string;
  backstory?: string;
}

// Backend response interface
interface BackendAgentSettings {
  trends: {
    intensity: number;
  };
  postingInterval: number;
  trendsLive: boolean;
  mimicAccounts: string[];
  keywords: string[];
  selectedPersonaOption: 'myAccount' | 'copyStyle' | 'customPrompt';
  persona: {
    myAccountInfluence: number;
    copyStyleHandle: string;
    copyStyleIntensity: number;
    customPrompt: string;
  };
  backstory: string;
}

// Error types for better error handling
export class AgentSettingsError extends Error {
  constructor(
    message: string,
    public readonly code: string
  ) {
    super(message);
    this.name = 'AgentSettingsError';
  }
}

export class ValidationError extends AgentSettingsError {
  constructor(message: string) {
    super(message, 'VALIDATION_ERROR');
  }
}

export class MappingError extends AgentSettingsError {
  constructor(message: string) {
    super(message, 'MAPPING_ERROR');
  }
}

export class AgentSettingsService {
  constructor(private api: ApiClient) {}

  /**
   * Validates backend data structure
   */
  private validateBackendData(data: any): data is BackendAgentSettings {
    return (
      data &&
      typeof data === 'object' &&
      data.trends &&
      typeof data.trends.intensity === 'number' &&
      typeof data.postingInterval === 'number' &&
      typeof data.trendsLive === 'boolean' &&
      Array.isArray(data.mimicAccounts) &&
      Array.isArray(data.keywords) &&
      typeof data.selectedPersonaOption === 'string' &&
      data.persona &&
      typeof data.persona.myAccountInfluence === 'number' &&
      typeof data.persona.copyStyleHandle === 'string' &&
      typeof data.persona.copyStyleIntensity === 'number' &&
      typeof data.persona.customPrompt === 'string' &&
      typeof data.backstory === 'string'
    );
  }

  /**
   * Validates form data structure
   */
  private validateFormData(data: any): data is AgentSettingsFormData {
    return (
      data &&
      typeof data === 'object' &&
      typeof data.frequency === 'number' &&
      typeof data.liveFrequency === 'boolean' &&
      typeof data.trendsIntensity === 'number' &&
      Array.isArray(data.accounts) &&
      Array.isArray(data.keywords) &&
      typeof data.personaOption === 'string'
    );
  }

  /**
   * Maps backend response to AgentSettingsFormData interface
   * @throws ValidationError if required fields are missing or invalid
   * @throws MappingError if mapping fails
   */
  mapBackendToFormData(backendData: BackendAgentSettings): AgentSettingsFormData {
    try {
      // Validate backend data structure
      if (!this.validateBackendData(backendData)) {
        throw new ValidationError('Invalid backend data structure');
      }

      return {
        frequency: backendData.postingInterval,
        liveFrequency: backendData.trendsLive,
        trendsIntensity: backendData.trends.intensity,
        accounts: backendData.mimicAccounts,
        keywords: backendData.keywords,
        personaOption: backendData.selectedPersonaOption,
        myAccountInfluence: backendData.persona.myAccountInfluence,
        copyStyleInfluence: backendData.persona.copyStyleIntensity,
        copyStyleAccount: backendData.persona.copyStyleHandle,
        customPrompt: backendData.persona.customPrompt,
        backstory: backendData.backstory,
      };
    } catch (error) {
      if (error instanceof AgentSettingsError) {
        throw error;
      }
      console.error('Error mapping backend data to form data:', error);
      throw new MappingError(
        `Failed to map backend data: ${error instanceof Error ? error.message : 'Unknown error'}`
      );
    }
  }

  /**
   * Maps AgentSettingsFormData to backend format for PATCH requests
   * @throws ValidationError if required fields are missing or invalid
   * @throws MappingError if mapping fails
   */
  mapFormDataToBackend(formData: AgentSettingsFormData): BackendAgentSettings {
    try {
      // Validate form data structure
      if (!this.validateFormData(formData)) {
        throw new ValidationError('Invalid form data structure');
      }

      // Additional business logic validation
      if (formData.frequency < 0) {
        throw new ValidationError('Frequency must be non-negative');
      }
      if (formData.trendsIntensity < 0) {
        throw new ValidationError('Trends intensity must be non-negative');
      }

      return {
        trends: {
          intensity: formData.trendsIntensity,
        },
        postingInterval: formData.frequency,
        trendsLive: formData.liveFrequency,
        mimicAccounts: formData.accounts,
        keywords: formData.keywords,
        selectedPersonaOption: formData.personaOption,
        persona: {
          myAccountInfluence: formData.myAccountInfluence ?? 0,
          copyStyleHandle: formData.copyStyleAccount ?? '',
          copyStyleIntensity: formData.copyStyleInfluence ?? 0,
          customPrompt: formData.customPrompt ?? '',
        },
        backstory: formData.backstory ?? '',
      };
    } catch (error) {
      if (error instanceof AgentSettingsError) {
        throw error;
      }
      console.error('Error mapping form data to backend format:', error);
      throw new MappingError(
        `Failed to map form data: ${error instanceof Error ? error.message : 'Unknown error'}`
      );
    }
  }

  async getSettings(agentId: string): ApiResult<AgentSettingsFormData> {
    try {
      const backendData = await this.api.get<BackendAgentSettings>(`/v2/agent/settings/${agentId}`);
      return this.mapBackendToFormData(backendData);
    } catch (error) {
      console.error(`Failed to get settings for agent ${agentId}:`, error);
      throw error;
    }
  }

  async updateSettings(agentId: string, data: AgentSettingsFormData): ApiResult<void> {
    try {
      const backendData = this.mapFormDataToBackend(data);
      return this.api.patch(`/v2/agent/settings/${agentId}`, backendData);
    } catch (error) {
      console.error(`Failed to update settings for agent ${agentId}:`, error);
      throw error;
    }
  }
}

export const agentSettingsService = new AgentSettingsService(apiClient);
