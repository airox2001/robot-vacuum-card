# Robot Vacuum Card

[![Release](https://img.shields.io/github/v/release/airox2001/robot-vacuum-card)](https://github.com/airox2001/robot-vacuum-card/releases)
[![License: MIT](https://img.shields.io/github/license/airox2001/robot-vacuum-card)](LICENSE)

An animated Home Assistant card for a **robot vacuum with a self-wash / auto-empty base**, in **four styles**:
futuristic, industrial, sport and retro.

The robot rests on its dock, drives out and cleans the floor with spinning side brushes, comes back,
and then the base washes the mop, empties the dust bin and dries. It works with any `vacuum` entity:
the base, the tanks and the consumables appear only when your robot has them.

![Robot Vacuum Card in its four styles](images/styles.png)

*Italiano più sotto ⬇️*

## What it shows

- A **scene with the robot and its base** that follows what the robot is doing:
  - **cleaning**: the robot runs back and forth with spinning side brushes and leaves a clean trail on a dusty floor
  - **returning**: it follows a dashed line back to the dock
  - **washing the mop**: water and bubbles under the base, the clean tank goes down and the dirty tank fills up
  - **emptying the bin**: dust flies up into the base, which shakes
  - **drying the mop**: warm air rises from the base
  - **docked**: a lightning bolt while it charges, *zZ* when it rests
  - **paused** and **error**: a blinking sign over the robot
- The **phase** in big letters and the **room** the robot is in (or the error message)
- A **ring**: % cleaned during a clean, battery when docked (with *charging*), a spinning icon while the base is busy
- Up to three tiles: **area** cleaned, cleaning **time**, and **battery** (when docked: the number of **cleans**)
- A row at the bottom with:
  - **main brush**, **side brush** and **filter** life, as gauges (red and blinking below 10 %)
  - **clean water** and **dirty water** tanks: OK, Low, Full or Missing
  - **suction** level, with 2 to 6 bars
- Two buttons: **Start / Pause / Resume** and **Return to dock**, with a second tap to confirm
- A **Map** button when the robot has a map camera
- Tap the scene or the name to open the usual Home Assistant details
- A **demo mode** (`demo: true`) that plays the whole cycle in a 28 s loop, without a robot

## The phases

| Phase | When |
|---|---|
| **Docked** / **Charging** | The vacuum is `docked`, `charging` or `off` (or has `docked: true`). *Charging* when the vacuum has `charging: true` or `status: charging`, or, if it has no `charging` attribute, when the battery is below 100 % |
| **Cleaning** | The vacuum is `cleaning` |
| **Returning** | The vacuum is `returning`, or has `returning`, `returning_to_wash` or `returning_to_empty` set to `true` |
| **Washing mop** | The wash base status contains `wash` or `add_water`, or the vacuum has `washing: true` |
| **Emptying bin** | The auto-empty status is `active` |
| **Drying mop** | The wash base status is `drying`, or the vacuum has `drying: true` |
| **Paused** | The vacuum is `paused` |
| **Idle** | Any other state away from the dock (for example `idle`) |
| **Error** | The vacuum is `error`. The text comes from the error sensor (its `description` attribute, or its state) or the vacuum's `error` attribute |
| **Unavailable** | The vacuum is `unavailable` or `unknown`. The scene turns grey |

Washing, emptying and drying come first: the robot is usually docked while the base works.

![More states: English labels, an error, a robot with only the vacuum entity, missing tanks, demo mode](images/states.png)

*Above: everything unavailable (English labels); an error with a long name; a robot with only its `vacuum` entity
(paused, low battery, five suction levels); returning with the tanks missing or full; demo mode; idle with
`room: false` and `map: false` and the brush life in hours. All names and values are made up.*

## The four styles

| `style` | Look |
|---|---|
| `futuristic` | Cyan neon on dark blue, a fine grid and a scanning light, a glowing ring, signal bars for the suction |
| `industrial` | Riveted steel, brass dial gauges with a red needle, an amber display, amber lamps for the suction, yellow and black stripes while it works |
| `sport` | Carbon fibre, red racing stripes, a segmented LED ring, slanted tiles and buttons |
| `retro` | Cream enamel with chrome trim, a dial gauge with a needle, a knob for the suction, round teal and coral buttons |

## Installation

The card is not in the default Marketplace / HACS catalog yet, so add it from its link:

**Home Assistant Marketplace (2026.11 and newer):** Settings → Marketplace → **Add from link**, paste `https://github.com/airox2001/robot-vacuum-card` (type: Dashboard), then install *Robot Vacuum Card*.

**HACS (2026.10 and older):** HACS → ⋮ → **Custom repositories** → `https://github.com/airox2001/robot-vacuum-card`, category **Dashboard**, then install *Robot Vacuum Card*.

**Manual:** copy `robot-vacuum-card.js` to `/config/www/` and add the resource `/local/robot-vacuum-card.js` (JavaScript module) in Settings → Dashboards → Resources.

## Configuration

The card is set up in YAML. In a dashboard: Add card → pick *Robot Vacuum Card* (or Manual), then paste:

```yaml
type: custom:robot-vacuum-card
entity: vacuum.robot
```

If you pick the card from the card list, it starts with your first `vacuum` entity; if you have none, it starts in demo mode.

### Card options

| Option | Default | Meaning |
|---|---|---|
| `entity` | required | The robot's `vacuum` entity. Not needed with `demo: true` |
| `name` | the entity's name | Name shown at the top. When it comes from the entity, a name written twice (like *Robot Robot*) is shown once |
| `style` | `futuristic` | `futuristic`, `industrial`, `sport` or `retro` |
| `lang` | `it` | Language of the labels: `it` or `en`. With `it` decimals are written with a comma (18,5) |
| `demo` | `false` | `true` plays the whole cycle in a 28 s loop (docked 2 s, cleaning 11 s, returning 4 s, washing 4 s, emptying 4 s, drying 3 s) with made-up values. The buttons do not send anything |

### Sensors

The card finds the robot's sensors by itself. It takes the part of the entity after `vacuum.`
(for `vacuum.robot` that is `robot`) and looks for the entities below. If a sensor is not there,
it uses the vacuum's own attribute, if it has one. If neither exists, that part of the card is hidden.

Each option can be:
- left out: the card looks for the entity in the second column;
- an entity id: the card uses that entity (if it does not exist, the card shows **—**);
- `false` (or `none`): the card does not use a sensor, only the vacuum's attribute, if there is one.

| Option | Looked for | Attribute of the vacuum used instead | Shows |
|---|---|---|---|
| `battery` | `sensor.robot_battery_level` | `battery_level`, `battery` | Battery in %: on the ring when docked (or when there is no progress), otherwise in a tile, red below 20 % |
| `progress` | `sensor.robot_cleaning_progress` | `cleaning_progress` | % cleaned, on the ring while cleaning. Without it the ring shows the battery |
| `room` | `sensor.robot_current_room` | none | The room under the phase |
| `area` | `sensor.robot_cleaned_area` | `cleaned_area` | **Area** tile, in m² or the sensor's unit |
| `time` | `sensor.robot_cleaning_time` | `cleaning_time` | **Time** tile, in minutes (a sensor in seconds or hours is converted) |
| `count` | `sensor.robot_cleaning_count` | `cleaning_count` | Number of cleans, shown instead of the battery tile when the ring already shows the battery (docked) |
| `main_brush` | `sensor.robot_main_brush_left` | `main_brush_left` | Main brush life: a gauge in %, or a number with its unit (for example hours). Red and blinking below 10 % |
| `side_brush` | `sensor.robot_side_brush_left` | `side_brush_left` | Side brush life, as above |
| `filter` | `sensor.robot_filter_left` | `filter_left` | Filter life, as above |
| `clean_water` | `sensor.robot_clean_water_tank_status` | `clean_water_tank_status` | Clean water tank: **OK**, **Low**, **Missing** (`not_installed`, `missing`, `removed`, `absent`) or **Full**. Warns when low or missing |
| `dirty_water` | `sensor.robot_dirty_water_tank_status` | `dirty_water_tank_status` | Dirty water tank: **OK**, **Full** or **Missing**. Warns when full or missing |
| `wash_base` | `sensor.robot_self_wash_base_status` | none (the `washing` and `drying` attributes also work) | The **Washing mop** and **Drying mop** phases |
| `auto_empty` | `sensor.robot_auto_empty_status` | `auto_empty_status` | The **Emptying bin** phase, when the status is `active` |
| `suction` | `select.robot_suction_level` | `fan_speed`, with `fan_speed_list` or `suction_level_list` | Suction level, with as many bars as levels (2 to 6) |
| `error` | `sensor.robot_error` | `error` | The error message in the **Error** phase |
| `map` | `camera.robot_map` | none | The **Map** button, which opens the camera |

### Full example

```yaml
type: custom:robot-vacuum-card
entity: vacuum.robot
name: Robot
style: industrial          # futuristic, industrial, sport, retro
lang: en                   # it (default) or en
battery: sensor.robot_battery_level
progress: sensor.robot_cleaning_progress
room: sensor.robot_current_room
area: sensor.robot_cleaned_area
time: sensor.robot_cleaning_time
count: sensor.robot_cleaning_count
main_brush: sensor.robot_main_brush_left
side_brush: sensor.robot_side_brush_left
filter: sensor.robot_filter_left
clean_water: sensor.robot_clean_water_tank_status
dirty_water: sensor.robot_dirty_water_tank_status
wash_base: sensor.robot_self_wash_base_status
auto_empty: sensor.robot_auto_empty_status
suction: select.robot_suction_level
error: sensor.robot_error
map: camera.robot_map
```

With entities named like these you can leave all the sensor lines out: the card finds them by itself.

### A robot with other names, without a base

```yaml
type: custom:robot-vacuum-card
entity: vacuum.downstairs
style: sport
lang: en
battery: sensor.downstairs_battery
room: false                # no room line
map: false                 # no Map button
```

A robot without a wash base or auto-empty station simply never shows those phases,
and the tanks are hidden when there are no tank sensors.

### Demo

```yaml
type: custom:robot-vacuum-card
demo: true
style: retro
lang: en
```

## Good to know

- The buttons call `vacuum.start` (Start and Resume), `vacuum.pause` and `vacuum.return_to_base`.
  The first tap only arms the button (*Tap again to confirm*) and stores the command it shows; a second tap within 3 seconds sends that command.
  If the robot changes state in between, the confirmation is cancelled and nothing is sent.
- *Return to dock* is greyed out when the robot is already docked or returning, or while the base is washing, emptying or drying.
  Both buttons are greyed out when the robot is unavailable.
- Suction levels with a common name (`quiet`, `silent`, `gentle`, `standard`, `balanced`, `medium`, `strong`, `turbo`, `max`, `max_plus`)
  are translated; others are shown as they are.
- It was made with a robot that has a self-wash and auto-empty base, but it works with any `vacuum` entity.
  The parts the robot does not have are left out.
- In a narrow column (less than about 500 px) the scene goes above the ring and the tiles. In a sections view the card takes the full width by default.
- If the `vacuum` entity does not exist in Home Assistant (a typo, a renamed entity), the card says **Entity not found: <id>** (*Entità non trovata* in Italian) and recovers by itself when the entity appears.
- There is no visual editor: options are set in YAML.
- Works with [card-mod](https://github.com/thomasloven/lovelace-card-mod): your styles are kept when the card redraws.
- It stops its animations when the system asks for reduced motion.
- The fonts (Orbitron, Rajdhani and Righteous) are embedded in the file: no request to Google Fonts or any other server (see *Fonts*).

---

## Italiano

Scheda animata per Home Assistant per il **robot aspirapolvere con base di lavaggio e svuotamento**, in **quattro stili**:
futuristico, industriale, sport e retrò.

**Cosa mostra**

- La **scena con il robot e la base**: il robot esce, pulisce a zig-zag con le spazzole che girano e lascia una scia pulita,
  torna alla base, poi la base lava il mop (bolle e serbatoi che cambiano livello), svuota il contenitore della polvere e asciuga
- La **fase** (in base, in carica, in pulizia, rientro, lavaggio mop, svuotamento, asciugatura, in pausa, fermo, errore) e la **stanza** in cui si trova
- Un **anello** con la % pulita durante la pulizia, la batteria quando è in base
- **Area**, **tempo** e **batteria** (in base: il numero di **pulizie**)
- **Spazzola principale**, **spazzola laterale** e **filtro**, i **serbatoi** dell'acqua pulita e sporca, il livello di **aspirazione**
- I pulsanti **Avvia / Pausa / Riprendi** e **Torna alla base**, con un secondo tocco di conferma, e il pulsante **Mappa** se c'è la telecamera della mappa
- Con `demo: true` fa vedere tutto il ciclo in 28 secondi, anche senza robot

**Installazione:** la scheda non è ancora nel catalogo, quindi si aggiunge dal suo link: Impostazioni → Marketplace → **Add from link** (aggiungi da link) con `https://github.com/airox2001/robot-vacuum-card` (tipo: Dashboard), poi installa *Robot Vacuum Card*.
Con HACS (Home Assistant 2026.10 e precedenti): HACS → ⋮ → Repository personalizzati, stesso link, categoria **Dashboard**.

**Configurazione:** nella dashboard Aggiungi scheda → Manuale, poi incolla:

```yaml
type: custom:robot-vacuum-card
entity: vacuum.robot
name: Robot              # facoltativo
style: futuristic        # futuristic, industrial, sport, retro
```

La scheda trova da sola i sensori che si chiamano come il robot (per `vacuum.robot`: `sensor.robot_battery_level`,
`sensor.robot_cleaning_progress`, `select.robot_suction_level`, `camera.robot_map` e gli altri della tabella più sopra).
Se i tuoi hanno altri nomi, scrivili con le stesse chiavi (`battery`, `progress`, `room`…); con `false` la scheda non cerca quel sensore
(per esempio `room: false` toglie la stanza, `map: false` il pulsante Mappa).
Le scritte sono in italiano; con `lang: en` diventano in inglese.

## Fonts

The card works fully offline: it makes no request to Google Fonts or any other server.
The Orbitron, Rajdhani and Righteous fonts (latin subset) are embedded in `robot-vacuum-card.js`. They are licensed under the SIL Open Font License 1.1, see [OFL.txt](OFL.txt).

## License

MIT for the code ([LICENSE](LICENSE)), SIL Open Font License 1.1 for the fonts ([OFL.txt](OFL.txt)).
