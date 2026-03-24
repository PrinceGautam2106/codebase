import { IHttp, IModify, IPersistence, IRead } from '@rocket.chat/apps-engine/definition/accessors';
import { IApp } from '@rocket.chat/apps-engine/definition/IApp';
import { ISlashCommand, SlashCommandContext } from '@rocket.chat/apps-engine/definition/slashcommands';
import { createOpenClawTask } from '../services/OpenClawClient';
import { sendMessage } from '../services/MessageService';
import { TaskStore } from '../storage/TaskStore';

export class ClawCommand implements ISlashCommand {
	public command = 'claw';
	public i18nParamsExample = 'summarize <text>';
	public i18nDescription = 'Create an OpenClaw async task';
	public providesPreview = false;

	public constructor(private readonly app: IApp) {}

	public async executor(
		context: SlashCommandContext,
		_read: IRead,
		modify: IModify,
		http: IHttp,
		persistence: IPersistence,
	): Promise<void> {
		const room = context.getRoom();
		const sender = context.getSender();
		const text = context.getArguments().join(' ').trim();

		if (!text) {
			await sendMessage(modify, room, 'Usage: /claw summarize <text>');
			return;
		}

		const task = await createOpenClawTask(text, http, this.app.getLogger());

		await TaskStore.save(persistence, {
			taskId: task.id,
			roomId: room.id,
			userId: sender.id,
		});

		await sendMessage(modify, room, 'OpenClaw is processing...');
	}
}
