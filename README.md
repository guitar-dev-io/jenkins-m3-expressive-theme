# M3 Expressive Theme

Low-glare Material 3 Expressive themes for Jenkins, with a dashboard, Stage View, build page and console that are easier to scan.

[ภาษาไทย](README.th.md)

![Dashboard in the M3 Sage Dark theme](docs/images/dashboard.png)

## Features

- **Four soft palettes:** no pure black or white, and muted status colors that still tell results apart.
- **Dashboard:** filter jobs by status or name, and see what failed inside each folder with a direct link to it.
- **Stage View:** each run is a card with its stages as connected boxes. Requires the [Pipeline: Stage View](https://plugins.jenkins.io/pipeline-stage-view/) plugin.
- **Build page:** the result is shown in a colored header, with each topic on its own card.
- **Console:** errors, warnings and successes are highlighted, and each stage starts with a heading.

The page layouts take their colors from the active theme, so they also apply when a theme from another plugin is selected.

## Screenshots

![Stage View in the M3 Sage Dark theme](docs/images/stage-view.png)

| M3 Sage Light | M3 Dusk Dark | Dark Theme plugin |
|---|---|---|
| ![Stage View in M3 Sage Light](docs/images/stage-view-light.png) | ![Stage View in M3 Dusk Dark](docs/images/stage-view-dusk.png) | ![Stage View in the Dark theme](docs/images/stage-view-jenkins-dark.png) |

![Failed build page](docs/images/build.png)

![Console with highlighted warnings and errors](docs/images/console.png)

## Installation

Install **M3 Expressive Theme** from **Manage Jenkins → Plugins → Available plugins**. Until it is listed there, get it from the [releases page](https://github.com/guitar-dev-io/jenkins-m3-expressive-theme/releases/latest).

## Usage

Go to **Manage Jenkins → Appearance**, choose a theme for light and dark mode, and save. Users can choose their own theme from their profile's **Appearance** page.

| Theme | Look | Configuration as Code symbol |
|---|---|---|
| M3 Sage Light | Light, green-gray | `m3SageLight` |
| M3 Sage Dark | Dark, green-gray | `m3SageDark` |
| M3 Dusk Light | Light, blue-gray | `m3DuskLight` |
| M3 Dusk Dark | Dark, blue-gray | `m3DuskDark` |

```yaml
appearance:
  themeManager:
    theme:
      light: "m3SageLight"
      dark: "m3SageDark"
```

### Turning off the page layouts

The layouts are on by default and apply to every user of the controller. To keep the standard Jenkins pages and use only the colors, clear **Use the M3 Expressive layouts** on the same page, or set:

```yaml
appearance:
  m3Layouts:
    enabled: false
```

## Limitations

- Parallel stages are shown one after another.
- Folder summaries cover jobs up to one subfolder deep and update when the page is reloaded.

## License

[MIT](LICENSE)
