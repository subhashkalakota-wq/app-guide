export interface AppData {
  id: string;
  name: string;
  developer: string;
  category: string;
  rating: number;
  reviews: string;
  downloads: string;
  size: string;
  version: string;
  updated: string;
  icon: string;
  description: string;
  purpose: string;
  targetUsers: string[];
  features: string[];
  pros: string[];
  cons: string[];
  privacyInfo: string;
  playStoreUrl: string;
  appStoreUrl: string;
  similarApps: string[];
  installSteps: string[];
  accountSteps: string[];
  navigationTips: string[];
  beginnerTips: string[];
  featureGuides: { title: string; description: string }[];
}

export const appsDatabase: AppData[] = [
  {
    id: "whatsapp",
    name: "WhatsApp Messenger",
    developer: "Meta Platforms, Inc.",
    category: "Communication",
    rating: 4.3,
    reviews: "185M+",
    downloads: "5B+",
    size: "65 MB",
    version: "2.24.8.72",
    updated: "Feb 2026",
    icon: "💬",
    description: "WhatsApp Messenger is a FREE messaging app available for smartphones. It uses your phone's Internet connection to let you message and call friends and family.",
    purpose: "Instant messaging, voice/video calling, and media sharing across platforms.",
    targetUsers: ["Everyone", "Families", "Small businesses", "Groups & communities"],
    features: ["Text messaging", "Voice & video calls", "Group chats up to 1024 members", "Status updates", "End-to-end encryption", "File sharing", "WhatsApp Business integration", "Community groups", "Channels"],
    pros: ["Free to use", "End-to-end encrypted", "Cross-platform", "Large user base", "Voice & video calling", "Business features"],
    cons: ["Requires phone number", "Limited customization", "Owned by Meta (privacy concerns)", "No native tablet app"],
    privacyInfo: "End-to-end encryption for messages and calls. Collects metadata including contacts, usage data, and device information. Shares some data with Meta companies.",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.whatsapp",
    appStoreUrl: "https://apps.apple.com/app/whatsapp-messenger/id310633997",
    similarApps: ["Telegram", "Signal", "Viber"],
    installSteps: ["Open Google Play Store or Apple App Store", "Search for 'WhatsApp Messenger'", "Tap 'Install' or 'Get'", "Wait for the download to complete", "Open the app"],
    accountSteps: ["Open WhatsApp after installation", "Agree to Terms of Service", "Enter your phone number", "Verify with the OTP sent via SMS", "Set your profile name and photo", "You're ready to chat!"],
    navigationTips: ["Chats tab shows all conversations", "Status tab for stories/updates", "Calls tab for voice/video call history", "Tap the green button to start a new chat", "Swipe right on a chat to archive it"],
    beginnerTips: ["Star important messages to find them later", "Use @ mentions in group chats", "Long-press a message to react with emoji", "Enable two-step verification for security", "Use WhatsApp Web for desktop access"],
    featureGuides: [
      { title: "Send a Message", description: "Tap the chat icon, select a contact, type your message and tap send." },
      { title: "Make a Video Call", description: "Open a chat, tap the video camera icon at the top right." },
      { title: "Create a Group", description: "Tap New Chat > New Group, select members, set a group name." },
      { title: "Share Your Status", description: "Go to Status tab, tap the camera icon, capture or select media." },
    ],
  },
  {
    id: "instagram",
    name: "Instagram",
    developer: "Meta Platforms, Inc.",
    category: "Social Media",
    rating: 4.4,
    reviews: "125M+",
    downloads: "5B+",
    size: "75 MB",
    version: "325.0",
    updated: "Feb 2026",
    icon: "📸",
    description: "Instagram is a photo and video sharing social networking service. Create and share content, discover trends, and connect with people worldwide.",
    purpose: "Photo/video sharing, social networking, content creation, and discovery.",
    targetUsers: ["Content creators", "Photographers", "Businesses", "Influencers", "General social media users"],
    features: ["Photo & video posts", "Stories", "Reels (short videos)", "Direct messages", "IGTV", "Shopping", "Live streaming", "Explore page", "Filters & editing"],
    pros: ["Powerful content creation tools", "Large community", "Business tools", "Reels for short videos", "Visual-first platform"],
    cons: ["Algorithm-driven feed", "Can be addictive", "Privacy concerns", "Increasing ads", "Complex for beginners"],
    privacyInfo: "Collects extensive data including location, contacts, browsing history, and usage patterns. Content can be public by default. Shares data with Meta companies.",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.instagram.android",
    appStoreUrl: "https://apps.apple.com/app/instagram/id389801252",
    similarApps: ["TikTok", "Snapchat", "Pinterest"],
    installSteps: ["Open your device's app store", "Search for 'Instagram'", "Tap 'Install' or 'Get'", "Wait for installation", "Open the app"],
    accountSteps: ["Tap 'Create New Account'", "Enter your email or phone number", "Create a username and password", "Add your profile photo", "Find friends to follow", "Start exploring!"],
    navigationTips: ["Home feed shows posts from people you follow", "Search/Explore tab for discovering content", "Plus icon to create new posts", "Reels tab for short videos", "Profile tab for your content"],
    beginnerTips: ["Set your account to private for more control", "Use hashtags to increase visibility", "Post consistently for growth", "Engage with others' content", "Use Instagram Insights for analytics"],
    featureGuides: [
      { title: "Post a Photo", description: "Tap the + icon, select a photo, apply filters, write a caption, and share." },
      { title: "Create a Reel", description: "Tap + > Reel, record clips, add music and effects, then share." },
      { title: "Go Live", description: "Swipe right to camera, select 'Live' at the bottom, tap the record button." },
      { title: "Use Stories", description: "Swipe right or tap your profile picture, capture content, add stickers and share." },
    ],
  },
  {
    id: "spotify",
    name: "Spotify",
    developer: "Spotify AB",
    category: "Music & Audio",
    rating: 4.4,
    reviews: "35M+",
    downloads: "1B+",
    size: "90 MB",
    version: "8.9.42",
    updated: "Feb 2026",
    icon: "🎵",
    description: "Spotify gives you instant access to millions of songs, podcasts, and audiobooks. Listen for free or upgrade to Premium for ad-free listening.",
    purpose: "Music streaming, podcast listening, and audio content discovery.",
    targetUsers: ["Music lovers", "Podcast listeners", "Students", "Fitness enthusiasts", "Commuters"],
    features: ["100M+ songs", "5M+ podcasts", "Personalized playlists", "Offline downloads (Premium)", "Collaborative playlists", "Lyrics display", "Group sessions", "Spotify Wrapped", "DJ AI feature"],
    pros: ["Huge music library", "Great discovery algorithms", "Free tier available", "Cross-device sync", "Social features", "Podcast integration"],
    cons: ["Free tier has ads", "Audio quality limited on free", "No hi-fi audio yet", "Artist payouts controversy", "Premium required for offline"],
    privacyInfo: "Collects listening history, device data, and location. Uses data for personalization and advertising on free tier. Shares anonymized data with partners.",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.spotify.music",
    appStoreUrl: "https://apps.apple.com/app/spotify-music-and-podcasts/id324684580",
    similarApps: ["Apple Music", "YouTube Music", "Amazon Music"],
    installSteps: ["Open your app store", "Search for 'Spotify'", "Tap 'Install' or 'Get'", "Open Spotify after installation"],
    accountSteps: ["Open Spotify and tap 'Sign Up'", "Enter your email or use Google/Facebook/Apple", "Create a password", "Choose your favorite artists", "Start listening!"],
    navigationTips: ["Home tab for personalized recommendations", "Search tab to find songs, artists, podcasts", "Your Library for saved content", "Now Playing bar at the bottom", "Swipe down on Now Playing for lyrics"],
    beginnerTips: ["Create playlists for different moods", "Use 'Discover Weekly' for new music", "Download playlists for offline listening", "Connect to smart speakers and cars", "Try the AI DJ for personalized mixes"],
    featureGuides: [
      { title: "Search for Music", description: "Tap Search, type a song/artist name, tap a result to play." },
      { title: "Create a Playlist", description: "Go to Your Library, tap +, name your playlist, search and add songs." },
      { title: "Download for Offline", description: "Open a playlist, toggle the Download switch (Premium required)." },
      { title: "Use Group Session", description: "Tap the connect icon while playing, select 'Start Session' to listen together." },
    ],
  },
  {
    id: "telegram",
    name: "Telegram",
    developer: "Telegram FZ-LLC",
    category: "Communication",
    rating: 4.5,
    reviews: "20M+",
    downloads: "1B+",
    size: "55 MB",
    version: "10.8.0",
    updated: "Feb 2026",
    icon: "✈️",
    description: "Telegram is a cloud-based messaging app with a focus on speed and security. It offers group chats, channels, bots, and large file sharing.",
    purpose: "Fast, secure messaging with cloud storage, channels, and bot ecosystem.",
    targetUsers: ["Privacy-conscious users", "Tech enthusiasts", "Content creators", "Communities", "Developers"],
    features: ["Cloud-based messaging", "Secret chats with encryption", "Channels & groups up to 200K", "Bots & mini apps", "File sharing up to 2GB", "Video messages", "Custom themes", "Folders", "Stories"],
    pros: ["Fast and lightweight", "Cloud sync across devices", "Large file sharing", "Powerful bot platform", "Strong privacy features", "No ads in chats"],
    cons: ["Smaller user base than WhatsApp", "Default chats not E2E encrypted", "Phone number required", "Can be used for misinformation"],
    privacyInfo: "Server-client encryption by default. Optional end-to-end encrypted Secret Chats. Collects minimal data. Open-source client apps. Stores messages in cloud.",
    playStoreUrl: "https://play.google.com/store/apps/details?id=org.telegram.messenger",
    appStoreUrl: "https://apps.apple.com/app/telegram-messenger/id686449807",
    similarApps: ["WhatsApp", "Signal", "Discord"],
    installSteps: ["Open your app store", "Search for 'Telegram'", "Install the app", "Open Telegram"],
    accountSteps: ["Open Telegram", "Enter your phone number", "Enter the verification code", "Set your name and profile photo", "Start messaging!"],
    navigationTips: ["Main screen shows all chats", "Use the search bar to find chats and messages", "Tap the pencil icon for new message", "Long press a chat to pin, mute, or archive", "Use folders to organize chats"],
    beginnerTips: ["Enable two-step verification", "Use Secret Chat for sensitive conversations", "Create folders to organize conversations", "Try bots for productivity", "Use saved messages as personal cloud storage"],
    featureGuides: [
      { title: "Join a Channel", description: "Search for a channel name or tap a t.me link to join and follow." },
      { title: "Create a Bot", description: "Message @BotFather, follow instructions to create and configure your bot." },
      { title: "Start a Secret Chat", description: "Tap New Message > New Secret Chat, select a contact." },
      { title: "Share Large Files", description: "Open a chat, tap the attachment icon, select files up to 2GB." },
    ],
  },
  {
    id: "googlemaps",
    name: "Google Maps",
    developer: "Google LLC",
    category: "Navigation",
    rating: 4.3,
    reviews: "15M+",
    downloads: "10B+",
    size: "110 MB",
    version: "11.125.0",
    updated: "Feb 2026",
    icon: "🗺️",
    description: "Google Maps helps you navigate the world with real-time GPS navigation, traffic updates, transit info, and detailed maps of 220+ countries.",
    purpose: "Navigation, maps, local business discovery, and real-time traffic information.",
    targetUsers: ["Drivers", "Travelers", "Commuters", "Local business seekers", "Delivery workers"],
    features: ["Turn-by-turn navigation", "Real-time traffic", "Public transit info", "Street View", "Offline maps", "Business reviews", "Live location sharing", "AR navigation", "EV charging stations"],
    pros: ["Extremely accurate", "Real-time traffic data", "Offline maps available", "Integrated business info", "Street View", "Free to use"],
    cons: ["Battery intensive", "Requires internet for best results", "Privacy concerns", "Large app size", "Can be overwhelming with features"],
    privacyInfo: "Collects location data, search history, and route information. Location history can be managed in settings. Data used for traffic predictions and ad targeting.",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.google.android.apps.maps",
    appStoreUrl: "https://apps.apple.com/app/google-maps/id585027354",
    similarApps: ["Waze", "Apple Maps", "HERE WeGo"],
    installSteps: ["Open your app store", "Search for 'Google Maps'", "Install the app", "Grant location permissions", "Start navigating!"],
    accountSteps: ["Google Maps works with your Google account", "Sign in with your Google account for personalized features", "Grant location permissions when prompted", "Enable location history for timeline features"],
    navigationTips: ["Search bar at top for destinations", "Blue dot shows your location", "Tap layers for satellite/terrain view", "Bottom sheet shows place details", "Swipe up on a place for full info"],
    beginnerTips: ["Download offline maps for areas you visit often", "Use 'Share location' for safety", "Save favorite places for quick access", "Check traffic before departing", "Use Street View to preview destinations"],
    featureGuides: [
      { title: "Get Directions", description: "Tap the directions button, enter start and end points, choose transport mode." },
      { title: "Download Offline Maps", description: "Search for an area, tap the name, select 'Download offline map'." },
      { title: "Share Live Location", description: "Tap your profile icon, 'Location sharing', choose duration and contacts." },
      { title: "Find Nearby Places", description: "Tap the search bar and browse categories like restaurants, gas stations, etc." },
    ],
  },
  {
    id: "youtube",
    name: "YouTube",
    developer: "Google LLC",
    category: "Video & Entertainment",
    rating: 4.2,
    reviews: "150M+",
    downloads: "10B+",
    size: "45 MB",
    version: "19.15.36",
    updated: "Feb 2026",
    icon: "▶️",
    description: "YouTube is the world's largest video sharing platform. Watch, upload, and share videos, subscribe to channels, and enjoy content from creators worldwide.",
    purpose: "Video streaming, content creation, learning, and entertainment.",
    targetUsers: ["Everyone", "Content creators", "Students", "Educators", "Entertainment seekers"],
    features: ["Billions of videos", "Live streaming", "YouTube Shorts", "Subscriptions", "Offline downloads", "Picture-in-picture", "Comments & community", "Playlists", "YouTube Premium"],
    pros: ["Massive content library", "Free to use", "Great recommendation engine", "Creator monetization", "Educational content", "Multi-platform"],
    cons: ["Ads on free tier", "Content moderation challenges", "Can be addictive", "Premium required for background play", "Algorithm bubble concerns"],
    privacyInfo: "Collects watch history, search queries, and interaction data. Uses data for personalization and ads. Can pause watch/search history in settings.",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.google.android.youtube",
    appStoreUrl: "https://apps.apple.com/app/youtube/id544007664",
    similarApps: ["TikTok", "Vimeo", "Dailymotion"],
    installSteps: ["Open your app store", "Search for 'YouTube'", "Install the app", "Sign in with Google (optional)", "Start watching!"],
    accountSteps: ["Open YouTube", "Tap 'Sign In'", "Enter your Google account", "Personalize your interests", "Subscribe to channels you like"],
    navigationTips: ["Home tab for recommended videos", "Shorts tab for quick vertical videos", "Plus icon to upload content", "Subscriptions tab for followed channels", "Library tab for saved content"],
    beginnerTips: ["Use 'Watch Later' to save videos", "Create playlists for organization", "Enable restricted mode for kids", "Use playback speed controls", "Try YouTube Premium for ad-free experience"],
    featureGuides: [
      { title: "Search for Videos", description: "Tap the search icon, type keywords, and browse results." },
      { title: "Create a Playlist", description: "Tap Save on a video, create a new playlist, add more videos." },
      { title: "Upload a Video", description: "Tap the + icon, select a video, add title and description, publish." },
      { title: "Watch Shorts", description: "Tap the Shorts tab, swipe up/down to browse short vertical videos." },
    ],
  },
];

export function searchApps(query: string): AppData[] {
  const q = query.toLowerCase().trim();
  if (!q) return appsDatabase;
  return appsDatabase.filter(
    (app) =>
      app.name.toLowerCase().includes(q) ||
      app.category.toLowerCase().includes(q) ||
      app.developer.toLowerCase().includes(q) ||
      app.id.includes(q)
  );
}

export function getAppById(id: string): AppData | undefined {
  return appsDatabase.find((app) => app.id === id);
}
