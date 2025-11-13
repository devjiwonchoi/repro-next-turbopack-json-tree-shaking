## Steps to reproduce

1. Run `pnpm build`
2. Check the build output if `un-used.json` is tree-shaken.
3. Run `pnpm build-webpack`
4. Check the build output if `used.json` is tree-shaken.

## Expected

1. `un-used.json` is tree-shaken and not included in the build output.
2. `used.json` is included in the build output.

## Actual

1. `un-used.json` is not tree-shaken and included in the build output. :X:
2. `used.json` is included in the build output. :O: