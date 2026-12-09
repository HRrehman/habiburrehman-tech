import * as migration_20261209_170000_positioning_content from './20261209_170000_positioning_content';
import * as migration_20261021_191134_initial from './20261021_191134_initial';
import * as migration_20261021_204420_profile_photos from './20261021_204420_profile_photos';
import * as migration_20261209_154831_email_settings from './20261209_154831_email_settings';
import * as migration_20261209_165633_positioning_schema from './20261209_165633_positioning_schema';

export const migrations = [
  {
    up: migration_20261021_191134_initial.up,
    down: migration_20261021_191134_initial.down,
    name: '20261021_191134_initial',
  },
  {
    up: migration_20261021_204420_profile_photos.up,
    down: migration_20261021_204420_profile_photos.down,
    name: '20261021_204420_profile_photos',
  },
  {
    up: migration_20261209_154831_email_settings.up,
    down: migration_20261209_154831_email_settings.down,
    name: '20261209_154831_email_settings',
  },
  {
    up: migration_20261209_165633_positioning_schema.up,
    down: migration_20261209_165633_positioning_schema.down,
    name: '20261209_165633_positioning_schema'
  },
  {
    up: migration_20261209_170000_positioning_content.up,
    down: migration_20261209_170000_positioning_content.down,
    name: '20261209_170000_positioning_content'
  },
];
