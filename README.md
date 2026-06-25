# MapLibre GL JS Benchmarks

This repository contains the code for the experimental evaluation of optimization strategies implemented
in MapLibre GL JS, with a particular focus on the integration of the MapLibre Tile (MLT) format. This POC is based on
MapLibre GL JS in version 4.7.0.

The work is part of the PhD project:

> **Design and Prototype Implementation of the Next Generation Vector Map Rendering Stack with a Special Focus on Web Maps**

## Setup

The following steps are required to set up and run the benchmarks:

1. Download the test data from [Zenodo](https://zenodo.org/records/18888980), unzip it, and copy the contents into the [omt](data/omt) folder.
2. Run `npm install`
3. Run `npm run evaluation`

## Executing the Benchmarks

1. Open a browser and navigate to the Chrome DevTools **Performance** tab, then click **Record**.
2. Open the evaluation page at http://localhost:9966/test/examples/simple-map-benchmark.html
3. Once the user session has finished, click **Stop** in the Performance tab.

## Switching Between MVT and MLT

To switch between the unoptimized version (MVT) and the optimized version (MLT), the following source files need to be
modified. In each file, comment or uncomment the sections marked with `// MLT Benchmark` or `// MVT Benchmark`
depending on which configuration should be active:

- **LineBucket** — Toggle the register method in [line_bucket.ts](src/data/bucket/line_bucket.ts#L653)
- **FillBucket** — Toggle the register method in [fill_bucket.ts](src/data/bucket/fill_bucket.ts#L230)
- **SymbolBucket** — Three changes in [symbol_bucket.ts](src/data/bucket/symbol_bucket.ts):
    - Toggle the register method at [line 271](src/data/bucket/symbol_bucket.ts#L271)
    - Toggle `register('SymbolBuffers', SymbolBuffers)`
    - Toggle `register('CollisionBuffers', CollisionBuffers)`
- **ColumnarSymbolBucket** — Two changes in [columnar_symbol_bucket.ts](src/data/bucket/mlt/columnar_symbol_bucket.ts):
    - Toggle `register('SymbolBuffers', SymbolBuffers)`
    - Toggle `register('CollisionBuffers', CollisionBuffers)`
- **Worker** — Toggle the `useMVT` variable in [worker.ts](src/source/worker.ts#L269)

## Thank you Mapbox 🙏🏽

We'd like to acknowledge the amazing work Mapbox has contributed to open source. The open source community is sad to part ways with them, but we simultaneously feel grateful for everything they already contributed. `mapbox-gl-js` 1.x is an open source achievement that now lives on as `maplibre-gl`. We're proud to develop on the shoulders of giants, thank you Mapbox 🙇🏽‍♀️.


## License

**MapLibre GL JS** is licensed under the [3-Clause BSD license](./LICENSE.txt).
