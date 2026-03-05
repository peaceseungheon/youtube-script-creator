import re
from youtube_transcript_api import YouTubeTranscriptApi
from newspaper import Article

def get_youtube_id(url: str) -> str:
    """Extract YouTube video ID from URL"""
    patterns = [
        r'(?:v=|\/)([0-9A-Za-z_-]{11}).*',
        r'(?:embed\/)([0-9A-Za-z_-]{11})',
        r'(?:youtu\.be\/)([0-9A-Za-z_-]{11})'
    ]
    for pattern in patterns:
        match = re.search(pattern, url)
        if match:
            return match.group(1)
    return None

def extract_youtube_transcript(video_id: str) -> str:
    """Fetch transcript from YouTube video using youtube_transcript_api"""
    try:
        transcript_list = YouTubeTranscriptApi.get_transcript(video_id, languages=['ko', 'en'])
        text = " ".join([t['text'] for t in transcript_list])
        return text
    except Exception as e:
        return f"[Error fetching transcript: {str(e)}]"

def extract_article_content(url: str) -> str:
    """Fetch and parse article text using newspaper3k"""
    try:
        article = Article(url, language='ko')
        article.download()
        article.parse()
        return f"{article.title}\n\n{article.text}"
    except Exception as e:
        return f"[Error fetching article: {str(e)}]"

def extract_content(url: str) -> dict:
    """Classify URL and extract text content"""
    # Check if youtube
    video_id = get_youtube_id(url)
    
    if video_id:
        text = extract_youtube_transcript(video_id)
        return {
            "type": "youtube",
            "url": url,
            "content": text
        }
    else:
        # Assume article
        text = extract_article_content(url)
        return {
            "type": "article",
            "url": url,
            "content": text
        }
