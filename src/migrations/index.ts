import * as migration_20261021_191134_initial from './20261021_191134_initial';
import * as migration_20261021_204420_profile_photos from './20261021_204420_profile_photos';

export const migrations = [
  {
    up: migration_20261021_191134_initial.up,
    down: migration_20261021_191134_initial.down,
    name: '20261021_191134_initial',
  },
  {
    up: migration_20261021_204420_profile_photos.up,
    down: migration_20261021_204420_profile_photos.down,
    name: '20261021_204420_profile_photos'
  },
];
