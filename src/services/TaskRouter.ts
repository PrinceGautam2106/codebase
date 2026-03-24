import { IModify, IRead } from '@rocket.chat/apps-engine/definition/accessors';
import { postMessage } from './MessageService';
import { TaskStore } from '../storage/TaskStore';

export async function routeTaskResult(read: IRead, modify: IModify, taskId: string, result: string): Promise<void> {
	const task = await TaskStore.find(read, taskId);

	if (!task) {
		return;
	}

	await postMessage(read, modify, task.roomId, result);
}
