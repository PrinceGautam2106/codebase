import { IModify, IRead } from '@rocket.chat/apps-engine/definition/accessors';
import { IRoom } from '@rocket.chat/apps-engine/definition/rooms';

export async function sendMessage(modify: IModify, room: IRoom, text: string): Promise<void> {
	const message = modify.getCreator().startMessage();
	message.setRoom(room).setText(text);
	await modify.getCreator().finish(message);
}

export async function postMessage(read: IRead, modify: IModify, roomId: string, text: string): Promise<void> {
	const room = await read.getRoomReader().getById(roomId);
	if (!room) {
		return;
	}

	await sendMessage(modify, room, text);
}
