/**
 * Mission icon mapping from Figma design
 * Icons should be exported from Figma and placed in /public/missions
 *
 * To export icons from Figma:
 * 1. Open the Missions design in Figma
 * 2. Select each mission badge icon
 * 3. Export as PNG at 68x68px (2x for retina: 136x136px)
 * 4. Save to apps/twin/public/missions/ with the corresponding filename
 *
 * Missing icons will fall back to gradient background with text
 */

export const MISSION_ICONS: Record<string, string> = {
	// Active User missions
	download_app: '/missions/download_app.png',
	chat_doppelganger: '/missions/app.png', // Fallback to app icon
	'2_days_streak': '/missions/2_days_streak.png',
	'3_days_streak': '/missions/3_days_streak.png',
	'7_days_streak': '/missions/7_days_streak.png',
	login_2_days: '/missions/2_days_streak.png',
	login_3_days: '/missions/3_days_streak.png',
	login_7_days: '/missions/7_days_streak.png',

	// Twitter/X missions
	twitter_connect: '/missions/twitter_connect.png',
	x_connect: '/missions/twitter_connect.png', // Alias for X
	twitter_follow: '/missions/follow.png',
	x_follow: '/missions/follow.png', // Alias for X
	twitter_tag: '/missions/tag.png',
	x_tag: '/missions/tag.png', // Alias for X
	twitter_repost: '/missions/repost.png',
	x_repost: '/missions/repost.png', // Alias for X
	twitter_launch_agent: '/missions/launch_agent.png',
	x_launch_agent: '/missions/launch_agent.png', // Alias for X

	// Instagram missions
	instagram_connect: '/missions/instagram_connect.png',
	instagram_follow: '/missions/follow.png',
	instagram_tag: '/missions/tag.png',
	instagram_repost: '/missions/repost.png',
	instagram_launch_agent: '/missions/launch_agent.png',

	// Creator missions
	create_doppelganger: '/missions/create_doppelganger.png',
	create_my_dp: '/missions/create_my_dp.png',
	create_3_dp: '/missions/create_3_dp.png',
	create_10_dp: '/missions/create_10_dp.png',
	publish_dp: '/missions/publish_dp.png',
	publish_to_explore: '/missions/publish_dp.png',
	merge: '/missions/merge.png',
	merge_3: '/missions/merge_3.png',
	merge_10: '/missions/merge_10.png',
	publish_merge: '/missions/publish_merge.png',
	publish_merge_to_explore: '/missions/publish_merge.png',

	// Follower milestones
	followers_10: '/missions/followers_10.png',
	followers_50: '/missions/followers_50.png',
	followers_100: '/missions/followers_100.png',
	followers_500: '/missions/followers_500.png',
	followers_1000: '/missions/followers_1000.png',
	followers_2000: '/missions/followers_2000.png',
	followers_5000: '/missions/followers_5000.png',
	followers_10k: '/missions/followers_10k.png',

	// Referral missions
	refer_friend: '/missions/refer_friend.png',
	refer_3_friends: '/missions/refer_3_friends.png',
	refer_3_people: '/missions/refer_3_friends.png', // Alias
	refer_5_friends: '/missions/refer_5_friends.png',
	refer_5_people: '/missions/refer_5_friends.png', // Alias
	refer_10_friends: '/missions/refer_10_friends.png',
	refer_10_people: '/missions/refer_10_friends.png', // Alias

	// Generic action icons (used as fallbacks)
	follow: '/missions/follow.png',
	tag: '/missions/tag.png',
	repost: '/missions/repost.png',
	launch_agent: '/missions/launch_agent.png',
	connect: '/missions/twitter_connect.png', // Default connect icon

	// Default/App icon
	app: '/missions/app.png',
};

/**
 * Get mission icon URL based on mission alias or action
 */
export function getMissionIcon(alias: string, action: string, appName?: string | null): string | null {
	// Try to find by exact alias
	const aliasKey = alias.toLowerCase().replace(/_/g, '_');
	if (MISSION_ICONS[aliasKey]) {
		return MISSION_ICONS[aliasKey];
	}

	// Try to find by action + appName combination
	if (appName) {
		const appKey = `${appName.toLowerCase()}_${action}`;
		if (MISSION_ICONS[appKey]) {
			return MISSION_ICONS[appKey];
		}
	}

	// Try to find by action alone
	if (MISSION_ICONS[action]) {
		return MISSION_ICONS[action];
	}

	// Return null if no icon found (component will use text fallback)
	return null;
}
