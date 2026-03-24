import { IHttp, IModify, IPersistence, IRead } from '@rocket.chat/apps-engine/definition/accessors';
import { ApiEndpoint, IApiEndpointInfo, IApiRequest, IApiResponse } from '@rocket.chat/apps-engine/definition/api';
import { routeTaskResult } from '../services/TaskRouter';

export class CallbackEndpoint extends ApiEndpoint {
	public path = 'openclaw/callback';

	public async post(
		request: IApiRequest,
		_endpoint: IApiEndpointInfo,
		read: IRead,
		modify: IModify,
		_http: IHttp,
		_persistence: IPersistence,
	): Promise<IApiResponse> {
		const taskId = request.content?.task_id;
		const result = request.content?.result;

		if (typeof taskId !== 'string' || typeof result !== 'string') {
			return this.json({
				status: 400,
				content: { error: 'Invalid callback payload' },
			});
		}

		await routeTaskResult(read, modify, taskId, result);
		return this.success({ ok: true });
	}
}
