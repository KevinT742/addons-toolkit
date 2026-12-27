import { Notice, Plugin } from 'obsidian';
import { AddonsSettingsTab, DEFAULT_SETTINGS, type AddonsSettings } from './settings';

export default class AddonsToolkitPlugin extends Plugin {
	settings: AddonsSettings = { ...DEFAULT_SETTINGS };

	async onload() {
		await this.loadSettings();

		this.addRibbonIcon('dice', 'Addons Toolkit: 显示问候', () => {
			this.showGreeting();
		});

		this.addCommand({
			id: 'show-greeting',
			name: '显示问候信息',
			callback: () => {
				this.showGreeting();
			},
		});

		this.addSettingTab(new AddonsSettingsTab(this.app, this));
	}

	async loadSettings() {
		this.settings = Object.assign(
			{},
			DEFAULT_SETTINGS,
			(await this.loadData()) as Partial<AddonsSettings>,
		);
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}

	private showGreeting() {
		if (!this.settings.showRibbonGreeting) {
			return;
		}
		new Notice(this.settings.greetingText);
	}
}
