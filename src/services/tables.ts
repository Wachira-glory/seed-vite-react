type Entity =
  // App schema entities. Update with yours as needed.
  | 'apps'
  | 'api_keys'
  | 'profiles'
  | 'apis'
  | 'configs'
  // Unda schema entities
  | 'unda.accounts'
  | 'unda.items'
  | 'unda.payments'
  | 'unda.channels'

type TableConfig = { read: string; write: string }

const MAP: Record<Entity, TableConfig> = {
  // App schema
  apps: { read: 'apps_v', write: 'apps_v' },
  api_keys: { read: 'api_keys_v', write: 'api_keys_v' },
  profiles: { read: 'profiles_v', write: 'profiles_v' },
  apis: { read: 'apis_public_v', write: 'apis_public_v' },
  configs: { read: 'configs_public_v', write: 'configs_public_v' },

  // Unda schema (public-facing)
  'unda.accounts': { read: 'accounts_public_v', write: 'accounts_v' },
  'unda.items': { read: 'items_public_v', write: 'items_v' },
  'unda.payments': { read: 'payments_v', write: 'payments_v' },
  'unda.channels': { read: 'channels_public_v', write: 'channels_v' },
}

export function table(entity: Entity): TableConfig {
  return MAP[entity] ?? { read: entity, write: entity }
}
