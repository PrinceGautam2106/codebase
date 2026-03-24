import { IHttp, ILogger } from '@rocket.chat/apps-engine/definition/accessors';

interface IOpenClawTask {
	id: string;
}

export async function createOpenClawTask(input: string, http: IHttp, logger: ILogger): Promise<IOpenClawTask> {
	// This endpoint is intentionally overridable. If unavailable, we fall back to a local task id.
	const endpoint = process.env.OPENCLOW_TASK_URL;
	if (!endpoint) {
		return { id: `oc_${Date.now()}` };
	}

	try {
		const response = await http.post(endpoint, {
			headers: { 'content-type': 'application/json' },
			data: { input },
		});
		const taskId = response?.data?.task_id || response?.data?.id;
		if (typeof taskId === 'string' && taskId.length > 0) {
			return { id: taskId };
		}
	} catch (error) {
		logger.error('Failed to create OpenClaw task', error);
	}

	return { id: `oc_${Date.now()}` };
}
