# `@positron/heft-api-documenter-plugin`

Heft task plugin and runner that loads `.api.json` doc models from Rush
workspace projects and generates Markdown documentation via
`@microsoft/api-documenter`.

## Usage

Register the plugin in `config/heft.json`:

```json
{
  "phasesByName": {
    "docs": {
      "tasksByName": {
        "api-documenter": {
          "taskPlugin": {
            "pluginPackage": "@positron/heft-api-documenter-plugin",
            "pluginName": "api-documenter-plugin",
            "options": {
              "outputFolder": "docs",
              "scope": "targetWithDependencies",
              "cleanByPackagePrefix": true,
              "writeRootIndex": false
            }
          }
        }
      }
    }
  }
}
```

Additional settings (such as native `@microsoft/api-documenter` `plugins` with
`packageName` and `enabledFeatureNames`) can be configured in
`config/api-documenter.json`.
