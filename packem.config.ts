import { defineConfig } from "@visulima/packem/config";
import transformer from "@visulima/packem/transformer/esbuild";

export default defineConfig({
    externals: ["type-fest", "tagged-tag"],
    failOnWarn: false,
    rollup: {
        // packem 4 inlines the types of optional peers by default; consumers bring their own.
        dts: {
            resolve: false,
        },
        license: {
            path: "./LICENSE.md",
        },
    },
    transformer,
});
