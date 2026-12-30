import { useCallback, useEffect, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Instagram, Youtube, Mail, Menu, X, Play, Globe2 } from "lucide-react";
import heroEarth from "./assets/hero-earth.jpg";

type Post = { id: string; title: string; url: string; excerpt: string; image: string | null; date: string };
type Video = { id: string; title: string; thumbnail: string; url: string; publishedAt: string };
type SocialPost = { id: string; caption: string; mediaType: string; mediaUrl: string | null; thumbnail: string | null; url: string; publishedAt: string };

const SUBSTACK_URL = "https://geonexus360.substack.com";
const YOUTUBE_URL = "https://www.youtube.com/@GeoNexus360";
const INSTAGRAM_URL = "https://www.instagram.com/geonexus360/";
const TOPICS = ["India", "China", "United States", "Russia", "Europe", "Middle East", "Indo-Pacific", "Critical Minerals", "Rare Earths", "Energy Security", "Global Trade", "Artificial Intelligence", "Maritime Security", "Supply Chains"];

function App() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [videos, setVideos] = useState<Video[]>([]);
  const [socialPosts, setSocialPosts] = useState<SocialPost[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [feed, setFeed] = useState({ substack: "loading", youtube: "loading", instagram: "loading" });

  const refreshFeeds = useCallback(async () => {
    const load = async <T,>(url: string, key: keyof typeof feed, setter: (items: T[]) => void, field: string) => {
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("Feed unavailable");
        const data = await response.json();
        setter(Array.isArray(data[field]) ? data[field] : []);
        setFeed((current) => ({ ...current, [key]: data.configured === false ? "setup" : "live" }));
      } catch {
        setFeed((current) => ({ ...current, [key]: "offline" }));
      }
    };
    await Promise.all([
      load<Post>("/api/substack", "substack", setPosts, "posts"),
      load<Video>("/api/youtube", "youtube", setVideos, "videos"),
      load<SocialPost>("/api/instagram", "instagram", setSocialPosts, "posts"),
    ]);
  }, []);

  useEffect(() => {
    void refreshFeeds();
    const timer = window.setInterval(() => void refreshFeeds(), 15 * 60 * 1000);
    return () => window.clearInterval(timer);
  }, [refreshFeeds]);

  const closeMenu = () => setMenuOpen(false);
  const nav = [{ label: "Home", href: "#home" }, { label: "World", href: "#world" }, { label: "Analysis", href: "#writing" }, { label: "Videos", href: "#watch" }, { label: "Topics", href: "#topics" }, { label: "About", href: "#about" }, { label: "Contact", href: "#connect" }];
  const feedLabel = (key: keyof typeof feed) => feed[key] === "live" ? "LIVE FEED" : feed[key] === "setup" ? "SETUP REQUIRED" : feed[key] === "offline" ? "TEMPORARILY UNAVAILABLE" : "LOADING";

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="GeoNexus360 home"><span className="brand-mark"><Globe2 size={23}/></span><span>GEONEXUS<b>360</b></span></a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          {nav.map((item) => <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>)}
          <a className="nav-cta" href={YOUTUBE_URL} target="_blank" rel="noreferrer" onClick={closeMenu}>Subscribe <ArrowUpRight size={14}/></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid"/>
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line"/> AN INDEPENDENT DIGITAL MEDIA PLATFORM</div>
            <h1>Understanding<br/><em>Global Power,</em><br/>Economics & Strategy.</h1>
            <p className="hero-lede">Decoding the history, politics and geopolitics behind the headlines through concise, data-driven visual storytelling.</p>
            <div className="hero-actions">
              <a className="button button-primary" href={YOUTUBE_URL} target="_blank" rel="noreferrer"><Play size={15} fill="currentColor"/> Watch on YouTube</a>
              <a className="text-link" href="#topics">Explore Topics <ArrowDown size={15}/></a>
            </div>
            <div className="hero-meta"><span><Globe2 size={15}/> GLOBAL PERSPECTIVES</span><span className="meta-dot"/><span>CONCISE. RIGOROUS. VISUAL.</span></div>
          </div>
          <div className="hero-art" aria-hidden="true"><div className="earth-glow"/><div className="earth"><img className="earth-image" src={heroEarth} alt="Illuminated Earth viewed from space"/><div className="earth-lines"/></div><div className="orbit orbit-a"/><div className="orbit orbit-b"/><span className="art-label label-top">THE WORLD, CONNECTED</span><span className="art-label label-bottom">PERSPECTIVE / 360°</span></div>
          <a className="scroll-cue" href="#world"><span/> SCROLL TO EXPLORE</a>
        </section>

        <section className="intro-band"><p>One world. Interconnected forces.<br/><strong>Understand the bigger picture.</strong></p><span className="intro-index">01 / THE BIG PICTURE</span></section>

        <section className="section" id="world">
          <div className="section-topline"><span>01 — GLOBAL DEVELOPMENTS</span><span>FROM THE GEONEXUS360 CHANNEL</span></div>
          <div className="section-heading"><div><p className="eyebrow">THE WORLD, EXPLAINED</p><h2>What is happening.<br/><em>Why it matters.</em></h2></div><p className="section-description">The latest explainers from our video library. New uploads appear here automatically.</p></div>
          <div className="video-grid">
            {videos.slice(0, 3).map((video) => <a className="video-card" href={video.url} key={video.id} target="_blank" rel="noreferrer"><div className="video-thumb"><img src={video.thumbnail} alt={video.title} loading="lazy"/><span className="play-button"><Play fill="currentColor" size={18}/></span></div><h3>{video.title}</h3><span className="video-date">{video.publishedAt ? new Date(video.publishedAt).toLocaleDateString() : "YouTube"}</span></a>)}
            {!videos.length && <div className="empty-feed">Latest GeoNexus360 videos will appear here when the YouTube feed is connected. <a href={YOUTUBE_URL} target="_blank" rel="noreferrer">Visit the channel <ArrowUpRight size={14}/></a></div>}
          </div>
          <div className="section-footer"><span>{feedLabel("youtube")} · REFRESHES EVERY 15 MINUTES</span><a href={YOUTUBE_URL} target="_blank" rel="noreferrer">All videos on YouTube <ArrowUpRight size={16}/></a></div>
        </section>

        <section className="watch-section" id="watch">
          <div className="watch-inner">
            <div className="section-topline"><span>02 — WATCH & EXPLORE</span><span>THE VIDEO ARCHIVE</span></div>
            <div className="section-heading"><div><p className="eyebrow">VISUAL EXPLAINERS</p><h2>Global affairs,<br/><em>one story at a time.</em></h2></div><p className="section-description">The newest videos, complete with their original YouTube thumbnails and links.</p></div>
            <div className="video-grid">
              {videos.slice(3, 6).map((video) => <a className="video-card" href={video.url} key={video.id} target="_blank" rel="noreferrer"><div className="video-thumb"><img src={video.thumbnail} alt={video.title} loading="lazy"/><span className="play-button"><Play fill="currentColor" size={18}/></span></div><h3>{video.title}</h3><span className="video-date">{video.publishedAt ? new Date(video.publishedAt).toLocaleDateString() : "YouTube"}</span></a>)}
              {videos.length > 0 && videos.length <= 3 && <a className="video-placeholder" href={YOUTUBE_URL} target="_blank" rel="noreferrer"><div className="placeholder-orbit"><Play fill="currentColor" size={24}/></div><div><span className="eyebrow">THE FULL ARCHIVE</span><h3>Explore every<br/>GeoNexus360 video.</h3><span className="read-link">Open YouTube <ArrowUpRight size={14}/></span></div></a>}
            </div>
            <div className="section-footer"><span>REAL VIDEO METADATA · NO PLACEHOLDER THUMBNAILS</span><a href={YOUTUBE_URL} target="_blank" rel="noreferrer">Visit YouTube channel <ArrowUpRight size={16}/></a></div>
          </div>
        </section>

        <section className="section writing-section" id="writing">
          <div className="section-topline"><span>03 — THE GEONEXUS360 DESK</span><span className="feed-indicator"><i className={feed.substack === "live" ? "status-dot live" : "status-dot"}/>{feedLabel("substack")}</span></div>
          <div className="section-heading"><div><p className="eyebrow">ANALYSIS & PERSPECTIVES</p><h2>Ideas that deserve<br/><em>a deeper look.</em></h2></div><p className="section-description">Long-form analysis and original writing, pulled directly from the GeoNexus360 Substack publication.</p></div>
          <div className="post-grid">
            {posts.slice(0, 3).map((post, index) => <a className="post-card" href={post.url} target="_blank" rel="noreferrer" key={post.id}>
              <div className={"post-visual visual-" + index}>{post.image ? <img src={post.image} alt={post.title} loading="lazy"/> : <div className="visual-art"><span>G</span><small>GEONEXUS360 / 0{index + 1}</small></div>}<span className="post-number">0{index + 1}</span><span className="post-arrow"><ArrowUpRight size={18}/></span></div>
              <div className="post-info"><span className="post-date">{post.date || "LATEST FROM SUBSTACK"}</span><h3>{post.title}</h3><p>{post.excerpt}</p><span className="read-link">Read article <ArrowRight size={14}/></span></div>
            </a>)}
            {!posts.length && <div className="empty-feed">New writing will appear here automatically when it is published on Substack. <a href={SUBSTACK_URL} target="_blank" rel="noreferrer">Visit Substack <ArrowUpRight size={14}/></a></div>}
          </div>
          <div className="section-footer"><span>NEW WRITING, DIRECT FROM THE SOURCE</span><a href={SUBSTACK_URL} target="_blank" rel="noreferrer">Read more on Substack <ArrowUpRight size={16}/></a></div>
        </section>

        <section className="social-section" id="instagram">
          <div className="social-copy"><p className="eyebrow">04 — THE SOCIAL FEED</p><h2>Fresh from<br/><em>Instagram.</em></h2><p>New posts and Reels from GeoNexus360, displayed here automatically when the Instagram account is connected.</p><div className="social-actions"><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><Instagram size={18}/> Instagram <ArrowUpRight size={15}/></a><a href={YOUTUBE_URL} target="_blank" rel="noreferrer"><Youtube size={18}/> YouTube <ArrowUpRight size={15}/></a></div></div>
          <div className="instagram-grid">
            {socialPosts.slice(0, 4).map((post) => <a className="instagram-card" key={post.id} href={post.url} target="_blank" rel="noreferrer"><img src={post.mediaType === "VIDEO" ? post.thumbnail || "" : post.mediaUrl || post.thumbnail || ""} alt={post.caption || "GeoNexus360 Instagram post"} loading="lazy"/><span><Instagram size={17}/></span></a>)}
            {!socialPosts.length && <a className="instagram-empty" href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><Instagram size={30}/><strong>{feed.instagram === "setup" ? "Connect Instagram to show the latest posts here." : "Explore GeoNexus360 on Instagram."}</strong><span>{feedLabel("instagram")} <ArrowUpRight size={14}/></span></a>}
          </div>
        </section>

        <section className="topics-section" id="topics"><div className="section-topline"><span>05 — EXPLORE THE SUBJECTS</span><span>THE GEONEXUS360 LENS</span></div><div className="section-heading"><div><p className="eyebrow">TOPICS & REGIONS</p><h2>Explore the forces<br/><em>shaping our world.</em></h2></div><p className="section-description">From regional power shifts to the resources and technologies transforming the global order.</p></div><div className="topics-grid">{TOPICS.map((topic, i) => <div className="topic-item" key={topic}><span>{String(i + 1).padStart(2, "0")}</span><strong>{topic}</strong><ArrowUpRight size={15}/></div>)}</div></section>

        <section className="about-section" id="about"><div className="about-mark"><Globe2 size={100}/><span>360°</span></div><div className="about-content"><p className="eyebrow">ABOUT GEONEXUS360</p><h2>Complex global affairs.<br/><em>Made clear and visual.</em></h2><p className="about-body">GeoNexus360 is an independent digital media platform decoding geopolitics, international relations, defence, global trade, energy security, critical minerals, technology and India's strategic interests. We connect history, data and current events to make the forces shaping our world easier to understand.</p><a className="button button-outline" href={SUBSTACK_URL} target="_blank" rel="noreferrer">Explore the analysis <ArrowUpRight size={16}/></a></div></section>
      </main>

      <footer className="footer" id="connect"><a className="brand footer-brand" href="#home"><span className="brand-mark"><Globe2 size={20}/></span><span>GEONEXUS<b>360</b></span></a><span className="footer-note">Understanding Global Power.</span><div className="footer-links"><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram</a><a href={YOUTUBE_URL} target="_blank" rel="noreferrer">YouTube</a><a href={SUBSTACK_URL} target="_blank" rel="noreferrer">Substack</a><a href="mailto:connectgeonexus@gmail.com"><Mail size={14}/></a></div><span className="copyright">© {new Date().getFullYear()} GEONEXUS360</span></footer>
    </div>
  );
}

export default App;
