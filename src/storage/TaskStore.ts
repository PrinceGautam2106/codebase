import { IPersistence, IPersistenceRead } from '@rocket.chat/apps-engine/definition/accessors';
import {
	RocketChatAssociationModel,
	RocketChatAssociationRecord,
} from '@rocket.chat/apps-engine/definition/metadata';

export interface ITaskMapping {
	taskId: string;
	roomId: string;
	userId: string;
}

export class TaskStore {
	public static async save(persistence: IPersistence, data: ITaskMapping): Promise<void> {
		await persistence.updateByAssociation(this.association(data.taskId), data, true);
	}

	public static async find(read: IReadAccessor, taskId: string): Promise<ITaskMapping | undefined> {
		const records = await read.getPersistenceReader().readByAssociation(this.association(taskId));
		const [task] = records as Array<ITaskMapping>;
		return task;
	}

	private static association(taskId: string): RocketChatAssociationRecord {
		return new RocketChatAssociationRecord(RocketChatAssociationModel.MISC, `openclaw:${taskId}`);
	}
}

interface IReadAccessor {
	getPersistenceReader(): IPersistenceRead;
}
