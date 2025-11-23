export interface NormalizedUserParams {
	username: string;
	platform: string;
}

export interface GetOrCreateNormalizedUserResponse {
	_job_id: string | null;
	_store_date: string;
	description: string | null;
	first_name: string | null;
	global_user_id: string;
	last_name: string | null;
	metadata: {
		creation_date: string;
		fetch_date: string;
		other: unknown | null;
		source: string;
	};
	name: string;
	profile_image_url: string;
	user_id: string;
	username: string;
}
