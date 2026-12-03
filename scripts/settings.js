import {
  askToAddNewAnimationsDialog,
  getAnimationsToAddAndUpdateFlags,
} from "./enableNewAnimations.js";
import {
  askToEnableNewTriggersDialog,
  getTriggersToAddAndUpdateFlags,
} from "./enableNewTriggers.js";
import {
  hasImageMappingModule,
  setupTokenImageFormHooks,
} from "./lib/token-forms.js";
import { MODULE_ID } from "./module.js";

export function setupSettings() {
  game.settings.registerMenu(MODULE_ID, "force-refresh-menu", {
    name: "",
    label: `${MODULE_ID}.module-settings.force-refresh-menu.label`,
    hint: `${MODULE_ID}.module-settings.force-refresh-menu.hint`,
    icon: "fas fa-arrows-rotate",
    type: ForceEnableAllAnimations,
    restricted: true,
  });

  game.settings.registerMenu(MODULE_ID, "force-trigger-refresh-menu", {
    name: "",
    label: `${MODULE_ID}.module-settings.force-trigger-refresh-menu.label`,
    hint: `${MODULE_ID}.module-settings.force-trigger-refresh-menu.hint`,
    icon: "fas fa-arrows-rotate",
    type: ForceEnableAllTriggers,
    restricted: true,
  });

  game.settings.register(MODULE_ID, "token-image-form.enable", {
    name: `${MODULE_ID}.module-settings.token-image-form.enable.name`,
    hint: `${MODULE_ID}.module-settings.token-image-form.enable.hint`,
    scope: "world",
    config: hasImageMappingModule(),
    type: Boolean,
    default: hasImageMappingModule(),
    onChange: (value) => {
      setupTokenImageFormHooks(value);
    },
  });

  game.settings.register(MODULE_ID, "do-pan-effects", {
    name: `${MODULE_ID}.module-settings.do-pan-effects.name`,
    hint: `${MODULE_ID}.module-settings.do-pan-effects.hint`,
    scope: "user",
    config: true,
    type: Boolean,
    default: true,
  });

  game.settings.register(MODULE_ID, "disable-trigger-enable-spam", {
    name: `${MODULE_ID}.module-settings.disable-trigger-enable-spam.name`,
    hint: `${MODULE_ID}.module-settings.disable-trigger-enable-spam.hint`,
    scope: "world",
    config: true,
    type: Boolean,
    default: false,
  });

  game.settings.register(MODULE_ID, "animations-asked-to-enable", {
    name: "",
    hint: "",
    scope: "world",
    config: false,
    type: Array,
    default: [],
  });

  game.settings.register(MODULE_ID, "triggers-asked-to-enable", {
    name: "",
    hint: "",
    scope: "world",
    config: false,
    type: Array,
    default: [],
  });
}

class ForceEnableAllAnimations extends FormApplication {
  async render(force, options = {}) {
    await game.settings.set(MODULE_ID, "animations-asked-to-enable", []);
    // await game.settings.set(MODULE_ID, "triggers-asked-to-enable", []);
    // await askToEnableNewTriggersDialog();
    const list = await getAnimationsToAddAndUpdateFlags();
    askToAddNewAnimationsDialog(list);

    return this;
  }

  getData() {
    return {};
  }

  _updateObject(event, formData) {}

  async _render(force, options = {}) {
    return this;
  }
}

class ForceEnableAllTriggers extends FormApplication {
  async render(force, options = {}) {
    await game.settings.set(MODULE_ID, "triggers-asked-to-enable", []);
    const list = await getTriggersToAddAndUpdateFlags();
    await askToEnableNewTriggersDialog(list);

    return this;
  }

  getData() {
    return {};
  }

  _updateObject(event, formData) {}

  async _render(force, options = {}) {
    return this;
  }
}
