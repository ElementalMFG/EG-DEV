# Data & Asset Management Flow

This system ensures a single source of truth for all media.

## Asset Management Process

- **Local Assets**: Client-provided assets are uploaded to Supabase Storage.

- **Social Media Synchronization**: A scheduled job uses the Social Media Management MCP server to fetch new content from social platforms.

- **Ingestion & Processing**: Fetched media is automatically optimized and stored in Supabase Storage.

- **Database Integration**: Metadata for each asset (URL, caption, source) is stored in the social_media_assets table.

- **Dynamic UI Display**: The frontend queries the social_media_assets table to dynamically render galleries and carousels, ensuring the site is always up-to-date.