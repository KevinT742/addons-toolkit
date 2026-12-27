import { PluginSettingTab, type App, type SettingDefinitionItem } from 'obsidian';
import type AddonsToolkitPlugin from './main';

export interface AddonsSettings {
	showRibbonGreeting: boolean;
	greetingText: string;
}

export const DEFAULT_SETTINGS: AddonsSettings = {
	showRibbonGreeting: true,
	greetingText: 'Hello, world!',
};

/**
 * Declarative settings tab (requires Obsidian 1.13.0+).
 * Obsidian renders, indexes, validates and persists the controls.
 */
export class AddonsSettingsTab extends PluginSettingTab {
	constructor(app: App, private readonly plugin: AddonsToolkitPlugin) {
		super(app, plugin);
	}

	getSettingDefinitions(): SettingDefinitionItem[] {
		return [
			{
				name: 'Show ribbon greeting',
				desc: 'Show a notice when the ribbon icon is clicked.',
				control: { type: 'toggle', key: 'showRibbonGreeting' },
			},
			{
				name: 'Greeting text',
				control: { type: 'text', key: 'greetingText' },
			},
		];
	}
}
