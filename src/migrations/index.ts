import * as migration_20261021_191134_initial from './20261021_191134_initial';
import * as migration_20261021_204420_profile_photos from './20261021_204420_profile_photos';
import * as migration_20261209_154831_email_settings from './20261209_154831_email_settings';
import * as migration_20261209_165633_positioning_schema from './20261209_165633_positioning_schema';
import * as migration_20261209_170000_positioning_content from './20261209_170000_positioning_content';
import * as migration_20261209_174809_topics_and_posts from './20261209_174809_topics_and_posts';
import * as migration_20261209_180000_content_refresh_dec from './20261209_180000_content_refresh_dec';
import * as migration_20261210_120000_process_headline from './20261210_120000_process_headline';
import * as migration_20261210_142323_hero_video from './20261210_142323_hero_video';
import * as migration_20261213_120000_about_refresh from './20261213_120000_about_refresh';
import * as migration_20261218_120000_socials_refresh from './20261218_120000_socials_refresh';
import * as migration_20261218_130000_booking_url from './20261218_130000_booking_url';
import * as migration_20261219_120000_intro_call_announcement from './20261219_120000_intro_call_announcement';
import * as migration_20261228_170000_weekly_blog_seo from './20261228_170000_weekly_blog_seo';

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
    name: '20261209_165633_positioning_schema',
  },
  {
    up: migration_20261209_170000_positioning_content.up,
    down: migration_20261209_170000_positioning_content.down,
    name: '20261209_170000_positioning_content',
  },
  {
    up: migration_20261209_174809_topics_and_posts.up,
    down: migration_20261209_174809_topics_and_posts.down,
    name: '20261209_174809_topics_and_posts',
  },
  {
    up: migration_20261209_180000_content_refresh_dec.up,
    down: migration_20261209_180000_content_refresh_dec.down,
    name: '20261209_180000_content_refresh_dec',
  },
  {
    up: migration_20261210_120000_process_headline.up,
    down: migration_20261210_120000_process_headline.down,
    name: '20261210_120000_process_headline',
  },
  {
    up: migration_20261210_142323_hero_video.up,
    down: migration_20261210_142323_hero_video.down,
    name: '20261210_142323_hero_video'
  },
  {
    up: migration_20261213_120000_about_refresh.up,
    down: migration_20261213_120000_about_refresh.down,
    name: '20261213_120000_about_refresh',
  },
  {
    up: migration_20261218_120000_socials_refresh.up,
    down: migration_20261218_120000_socials_refresh.down,
    name: '20261218_120000_socials_refresh',
  },
  {
    up: migration_20261218_130000_booking_url.up,
    down: migration_20261218_130000_booking_url.down,
    name: '20261218_130000_booking_url',
  },
  {
    up: migration_20261219_120000_intro_call_announcement.up,
    down: migration_20261219_120000_intro_call_announcement.down,
    name: '20261219_120000_intro_call_announcement',
  },
  {
    up: migration_20261228_170000_weekly_blog_seo.up,
    down: migration_20261228_170000_weekly_blog_seo.down,
    name: '20261228_170000_weekly_blog_seo',
  },
];
