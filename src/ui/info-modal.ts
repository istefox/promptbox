import { Modal, Setting, type App } from "obsidian";

/** Read-only usage notes for one prompt, opened from the card's info action. */
export class InfoModal extends Modal {
	constructor(
		app: App,
		promptTitle: string,
		private readonly info: string,
	) {
		super(app);
		this.setTitle(`Info — ${promptTitle}`);
	}

	override onOpen(): void {
		this.contentEl.createDiv({ text: this.info, cls: "promptbox-info__text" });
		new Setting(this.contentEl).addButton((b) =>
			b
				.setButtonText("Close")
				.setCta()
				.onClick(() => this.close()),
		);
	}
}
