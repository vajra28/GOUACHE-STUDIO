/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-7e5eb42b'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "registerSW.js",
    "revision": "402b66900e731ca748771b6fc5e7a068"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "801ae88e14f9129e9ca09c095a55a143"
  }, {
    "url": "pwa-512x512.png",
    "revision": "3899a2d27c1ac7de45cbfdee4fafc982"
  }, {
    "url": "pwa-192x192.png",
    "revision": "2708927a36d49be18e357f08f36e8440"
  }, {
    "url": "index.html",
    "revision": "c8268d119960981d7041a9c5629de2c0"
  }, {
    "url": "icon.svg",
    "revision": "c4390f047a376e4f0ef168f167555d04"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "dac2dc40abb9ef473667e7a63d960e21"
  }, {
    "url": "assets/index-DoBPNr_v.css",
    "revision": null
  }, {
    "url": "assets/index-DLJ0NSQk.js",
    "revision": null
  }, {
    "url": "assets/gouacheWorker-IB0iTDnj.js",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "dac2dc40abb9ef473667e7a63d960e21"
  }, {
    "url": "icon.svg",
    "revision": "c4390f047a376e4f0ef168f167555d04"
  }, {
    "url": "pwa-192x192.png",
    "revision": "2708927a36d49be18e357f08f36e8440"
  }, {
    "url": "pwa-512x512.png",
    "revision": "3899a2d27c1ac7de45cbfdee4fafc982"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "801ae88e14f9129e9ca09c095a55a143"
  }, {
    "url": "manifest.webmanifest",
    "revision": "0555079b7a81ccf7fd7c29d4ba1d6092"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html")));

}));
