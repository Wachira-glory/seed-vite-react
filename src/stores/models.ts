/**
 * Shared models for the whole application.
 * These align with the public schema in schema.dbml.
 */

export type WeightedKey = [string, number];

export interface MetaRecord {
  [key: string]: unknown;
}

export interface ApiKeySymbolPermissions {
  [symbol: string]: string[];
}

export interface ApiKeyMetadata {
  [apiSlug: string]: string[] | ApiKeySymbolPermissions;
}

export type PackageStatus = "active" | "expired" | "cancelled" | "pending";

export interface PackageIdata {
  status?: PackageStatus;
  expires_at?: string;
}

export interface PackageData {
  table_name?: "packages";
  order_amount?: number;
  valid_days?: number;
  streaming?: boolean;
}

export interface PackagePFK {
  hisani_app_id?: number;
}

export interface PackagesApiDataScope {
  symbols?: WeightedKey[];
  sectors?: WeightedKey[];
  markets?: WeightedKey[];
}

export interface PackagesApiData {
  fields_whitelist?: WeightedKey[];
  data_scope?: PackagesApiDataScope;
  api_slug?: string;
}

export interface PackagesApiPFK {
  [key: string]: number;
}

export interface ConfigModel {
  id?: number;
  config_key: string;
  config_value: unknown;
  description?: string;
}

export interface AuthUserModel {
  id: string;
  user_metadata?: MetaRecord;
  app_metadata?: MetaRecord;
}

export interface ProfileModel {
  id?: number;
  auth_id?: string;
  full_name?: string;
  email?: string;
  created_at?: string;
  updated_at?: string;
  metadata?: MetaRecord;
  imetadata?: MetaRecord;
}

export interface AppModel {
  id?: number;
  profile_id?: number;
  app_name?: string;
  description?: string;
  status?: "active" | "expired" | "cancelled" | "pending";
  created_at?: string;
  updated_at?: string;
  metadata?: MetaRecord;
  imetadata?: MetaRecord;
}

export interface ApiModel {
  id?: number;
  slug: string;
  api_name: string;
  data_scope: "symbol" | "sector" | "market";
  fields_weights: Record<string, number>;
  metadata?: MetaRecord;
  imetadata?: MetaRecord;
}

export interface ApiKeyModel {
  id?: number;
  app_id?: number;
  key_hash: string;
  key_name: string;
  status: "active" | "expired" | "cancelled" | "pending";
  created_at?: string;
  expires_at: string;
  metadata?: ApiKeyMetadata;
  imetadata?: MetaRecord;
}

export interface UndaAccountModel {
  id?: number;
  uid?: string;
  slug?: string;
  type?: string;
  balance?: number;
  status?: string;
  aliases?: string;
  idata?: PackageIdata;
  data?: PackageData;
  p_fk?: PackagePFK;
  participant_ids?: number[];
  created_at?: string;
  updated_at?: string;
}

export type PackageModel = UndaAccountModel;

export interface UndaItemModel {
  id?: number;
  account_id: number;
  amount?: number;
  data?: PackagesApiData;
  idata?: MetaRecord;
  p_fk?: PackagesApiPFK;
  created_at?: string;
  updated_at?: string;
}

export type PackagesApiModel = UndaItemModel;

export interface UndaPaymentModel {
  id?: number;
  channel_id?: number;
  from_ac_id: number;
  to_ac_id: number;
  uid?: string;
  txn_id?: string;
  amount: number;
  reference?: string;
  category: 'inbound' | 'outbound' | 'settlement' | 'refund' | 'transfer' | 'subscription'; 
  status: 'initiated' | 'processing' | 'completed' | 'failed' | 'suspended' | 'settled';
  fees?: MetaRecord;
  data?: MetaRecord;
  idata?: MetaRecord;
  p_fk?: MetaRecord;
  participant_ids?: number[];
  created_at?: string;
  updated_at?: string;
}

export type PaymentModel = UndaPaymentModel;

export interface UndaChannelPublicModel {
  id?: number;
  p_id?: number;
  parent_uid?: string | null;
  uid?: string;
  name?: string;
  api_key?: string;
  mode?: string;
  category?: string;
  provider?: string;
  parent_channel_id?: number | null;
  idata?: MetaRecord;
  data?: MetaRecord;
  status?: string;
  p_fk?: MetaRecord;
}

export type ChannelPublicModel = UndaChannelPublicModel;
