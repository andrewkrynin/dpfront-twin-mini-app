# Mission Badge Icons

This directory contains all mission badge icons exported from Figma.

## Icon Specifications

- **Size**: 68x68px (displayed size)
- **Export size**: 136x136px (2x for retina displays)
- **Format**: PNG with transparency
- **Source**: Figma Missions design

## Icon Naming Convention

Icons are named according to their mission alias or action:

### Active User Missions
- `download_app.png` - Download app mission
- `2_days_streak.png` - 2 days streak
- `3_days_streak.png` - 3 days streak

### Social Media Missions (Twitter/X & Instagram)
- `twitter_connect.png` / `x_connect` - Connect Twitter/X account
- `instagram_connect.png` - Connect Instagram account
- `follow.png` - Follow missions (shared across platforms)
- `tag.png` - Tag missions (shared across platforms)
- `repost.png` - Repost/Share missions (shared across platforms)
- `launch_agent.png` - Launch agent missions (shared across platforms)

### Creator Missions
- `create_doppelganger.png` - Create first doppelganger
- `create_my_dp.png` - Create personal doppelganger
- `create_3_dp.png` - Create 3 doppelgangers
- `create_10_dp.png` - Create 10 doppelgangers
- `publish_dp.png` - Publish doppelganger
- `merge.png` - First merge
- `merge_3.png` - 3 merges
- `merge_10.png` - 10 merges
- `publish_merge.png` - Publish merge

### Follower Milestones
- `followers_10.png` - 10 followers
- `followers_50.png` - 50 followers
- `followers_100.png` - 100 followers
- `followers_500.png` - 500 followers
- `followers_1000.png` - 1,000 followers
- `followers_2000.png` - 2,000 followers
- `followers_5000.png` - 5,000 followers
- `followers_10k.png` - 10,000 followers

### Referral Missions
- `refer_friend.png` - Refer a friend
- `refer_3_friends.png` - Refer 3 friends
- `refer_5_friends.png` - Refer 5 friends
- `refer_10_friends.png` - Refer 10 friends

### Default
- `app.png` - Default app icon

## Usage

Icons are automatically mapped in `lib/missions/getMissionIcon.ts` based on:
1. Mission alias (exact match)
2. appName + action combination
3. Action alone

If no icon is found, the MissionBadge component will display a gradient background with text.

## Updating Icons

To update or add new icons:

1. Export from Figma at 136x136px (2x)
2. Save as PNG in this directory
3. Update the `MISSION_ICONS` mapping in `lib/missions/getMissionIcon.ts`
4. Update this README with the new icon details