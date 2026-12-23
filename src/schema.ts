import type {JsonObject} from '@angular-devkit/core';

/** Prefetch builder */
export interface PrefetchBuilderSchema extends JsonObject {
  /** The target build where prefetch should be applied. Used for identifying the `outputPath` of the build. It will be mandatory in the next major version.*/
  targetBuild: string;

  /** An object describing the resource types that should be prefetched. */
  resourceTypes: JsonObject;

  /** Flag that sets crossorigin attribute on links. If true it will be set for all prefetched resources. */
  crossorigin: boolean;

  /** Flag for creating a production (minified) version of the js file or a development one. */
  production: boolean;

  /** By default the prefetched static resources are hosted next to the `ngxPrefetch.js` file, on the same server. If it is not the case, you can configure the full path of the static resources that will be prefetched. It is also possible to set this value at runtime. Instead of setting it in the Builder's options, you can search for `{STATICS_FULL_PATH}` and replace it on the server side in order to inject a path. */
  staticsFullPath: string;

  /** Pattern (or list of patterns) for the path of the localization files. By default, the pattern corresponds to the JSON file in a folder called localizations. */
  localizationPattern: string | string[];

  /** List of fallback locales mapping */
  fallbackLocalesMap?: {[locale: string]: string};

  /**
   * Glob patterns, relative to the build output folder, of the files to prefetch (e.g. `["*.js", "*.css", "!*.map"]`).
   * A pattern starting with `!` excludes the matching files, and the whole content of the matching folders (e.g. `!media`).
   * `ngxPrefetch.js`, its source map, `ngsw.json` and `3rdpartylicenses.txt` are always excluded.
   * When set, `ngsw.json` is not read, so the Angular Service Worker is not required. If not defined, `ngsw.json` is used.
   */
  resources?: string[];

  /**
   * Path to the build output folder (where `ngsw.json` is read when `resources` is not set).
   * If not defined, will try to compute it from the executor options.
   */
  outputPath?: string;
}
