import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Instagram, Youtube, Mail, Menu, X, Play, BookOpen, Globe2, Sparkles } from "lucide-react";

type Post = { id: string; title: string; url: string; excerpt: string; image: string | null; date: string };
type Video = { id: string; title: string; thumbnail: string; url: string; publishedAt: string };

const SUBSTACK_URL = "https://geonexus360.substack.com";
const YOUTUBE_URL = "https://www.youtube.com/@GeoNexus360";
const INSTAGRAM_URL = "https://www.instagram.com/geonexus360/";

const fallbackPosts: Post[] = [
  { id: "one", title: "The stories behind the headlines", url: SUBSTACK_URL, excerpt: "Long-form ideas and context for understanding the events shaping our world.", image: null, date: "Latest writing" },
  { id: "two", title: "A wider lens on global change", url: SUBSTACK_URL, excerpt: "Exploring the connections between history, politics, people and place.", image: null, date: "From the journal" },
  { id: "three", title: "Questions worth sitting with", url: SUBSTACK_URL, excerpt: "Thoughtful perspectives that go beyond the news cycle.", image: null, date: "More on Substack" },
];

function App() {
  const [posts, setPosts] = useState<Post[]>(fallbackPosts);
  const [videos, setVideos] = useState<Video[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [feedStatus, setFeedStatus] = useState<"loading" | "live" | "fallback">("loading");

  useEffect(() => {
    let active = true;
    fetch("/api/substack").then((r) => { if (!r.ok) throw new Error("feed unavailable"); return r.json(); })
      .then((data) => { if (active && Array.isArray(data.posts) && data.posts.length) { setPosts(data.posts.slice(0, 3)); setFeedStatus("live"); } else if (active) setFeedStatus("fallback"); })
      .catch(() => { if (active) setFeedStatus("fallback"); });
    fetch("/api/youtube").then((r) => r.ok ? r.json() : Promise.reject()).then((data) => { if (active && Array.isArray(data.videos)) setVideos(data.videos.slice(0, 3)); }).catch(() => {});
    return () => { active = false; };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const nav = [{ label: "Writing", href: "#writing" }, { label: "Watch", href: "#watch" }, { label: "About", href: "#about" }, { label: "Connect", href: "#connect" }];

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="GeoNexus360 home"><span>GeoNexus</span><b>360</b><i>.</i></a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          {nav.map((item) => <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>)}
          <a className="nav-cta" href={SUBSTACK_URL} target="_blank" rel="noreferrer" onClick={closeMenu}>Read on Substack <ArrowUpRight size={14}/></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-glow glow-one" /><div className="hero-glow glow-two" />
          <div className="hero-grid" />
          <div className="hero-copy reveal">
            <div className="eyebrow"><span className="eyebrow-line"/> AN INDEPENDENT SPACE FOR IDEAS</div>
            <h1>Ideas that<br/><em>connect</em> the world.</h1>
            <p className="hero-lede">Stories, perspectives and conversations that make sense of a world in motion.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#writing">Explore the journal <ArrowRight size={16}/></a>
              <a className="text-link" href="#about">Discover GeoNexus360 <ArrowDown size={15}/></a>
            </div>
            <div className="hero-meta"><span><Globe2 size={15}/> GLOBAL PERSPECTIVES</span><span className="meta-dot"/> <span><Sparkles size={15}/> CURIOUS BY DESIGN</span></div>
          </div>
          <div className="hero-art" aria-label="Abstract globe-inspired artwork">
            <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/>
            <div className="planet"><div className="planet-shine"/><div className="planet-lines"/></div>
            <div className="art-label label-top"><span className="live-dot"/> IDEAS IN MOTION</div>
            <div className="art-label label-bottom">PERSPECTIVE / 360°</div>
            <div className="art-cross cross-one"/><div className="art-cross cross-two"/>
          </div>
          <a className="scroll-cue" href="#writing"><span/> SCROLL TO EXPLORE</a>
        </section>

        <section className="intro-band">
          <p>One platform. Multiple perspectives.<br/><strong>A more connected way to see the world.</strong></p>
          <span className="intro-index">01 / THE BIG PICTURE</span>
        </section>

        <section className="section writing-section" id="writing">
          <div className="section-topline"><span>01 — THE JOURNAL</span><span className="feed-indicator"><i className={feedStatus === "live" ? "status-dot live" : "status-dot"}/>{feedStatus === "live" ? "LIVE FROM SUBSTACK" : "LATEST WRITING"}</span></div>
          <div className="section-heading"><div><p className="eyebrow">THOUGHTS IN LONG FORM</p><h2>Words worth<br/><em>spending time with.</em></h2></div><p className="section-description">Essays, analysis and personal perspectives on the forces, ideas and stories shaping our lives.</p></div>
          <div className="post-grid">
            {posts.map((post, index) => <a className="post-card" href={post.url} target="_blank" rel="noreferrer" key={post.id}>
              <div className={"post-visual visual-" + index}>{post.image ? <img src={post.image} alt="" loading="lazy"/> : <div className="visual-art"><span>G</span><small>FIELD NOTES / 0{index + 1}</small></div>}<span className="post-number">0{index + 1}</span><span className="post-arrow"><ArrowUpRight size={18}/></span></div>
              <div className="post-info"><span className="post-date">{post.date || "LATEST FROM SUBSTACK"}</span><h3>{post.title}</h3><p>{post.excerpt}</p><span className="read-link">Read article <ArrowRight size={14}/></span></div>
            </a>)}
          </div>
          <div className="section-footer"><span>NEW WRITING, DIRECT FROM THE SOURCE</span><a href={SUBSTACK_URL} target="_blank" rel="noreferrer">Visit the Substack <ArrowUpRight size={16}/></a></div>
        </section>

        <section className="watch-section" id="watch">
          <div className="watch-inner">
            <div className="section-topline"><span>02 — WATCH & LISTEN</span><span>VISUAL STORIES</span></div>
            <div className="section-heading"><div><p className="eyebrow">IDEAS, IN MOTION</p><h2>See the story.<br/><em>Hear the perspective.</em></h2></div><p className="section-description">Short explainers and video stories that bring complex topics into focus.</p></div>
            <div className="video-grid">
              {videos.length ? videos.map((video) => <a className="video-card" href={video.url} key={video.id} target="_blank" rel="noreferrer"><div className="video-thumb"><img src={video.thumbnail} alt="" loading="lazy"/><span className="play-button"><Play fill="currentColor" size={18}/></span></div><h3>{video.title}</h3><span className="video-date">{new Date(video.publishedAt).toLocaleDateString()}</span></a>) :
                <a className="video-placeholder" href={YOUTUBE_URL} target="_blank" rel="noreferrer"><div className="placeholder-orbit"><div className="placeholder-core"><Play fill="currentColor" size={24}/></div></div><div><span className="eyebrow">THE GEONEXUS360 CHANNEL</span><h3>Watch the latest<br/>stories unfold.</h3><span className="read-link">Explore videos <ArrowUpRight size={14}/></span></div></a>}
            </div>
            <div className="section-footer"><span>FRESH PERSPECTIVES, ONE VIDEO AT A TIME</span><a href={YOUTUBE_URL} target="_blank" rel="noreferrer">Visit YouTube channel <ArrowUpRight size={16}/></a></div>
          </div>
        </section>

        <section className="social-section" id="connect">
          <div className="social-copy"><p className="eyebrow">03 — THE CONVERSATION CONTINUES</p><h2>Stay curious.<br/><em>Stay connected.</em></h2><p>Follow along for new ideas, visual stories and notes from beyond the page.</p><div className="social-actions"><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><Instagram size={18}/> Instagram <ArrowUpRight size={15}/></a><a href={YOUTUBE_URL} target="_blank" rel="noreferrer"><Youtube size={18}/> YouTube <ArrowUpRight size={15}/></a><a href={SUBSTACK_URL} target="_blank" rel="noreferrer"><BookOpen size={18}/> Substack <ArrowUpRight size={15}/></a></div></div>
          <div className="social-art"><div className="social-ring ring-one"/><div className="social-ring ring-two"/><div className="social-center"><span>360</span><small>MORE TO EXPLORE</small></div><span className="social-caption">A WORLD OF<br/>PERSPECTIVES</span></div>
        </section>

        <section className="about-section" id="about">
          <div className="about-mark">G<span>360</span></div><div className="about-content"><p className="eyebrow">A LITTLE ABOUT THE PLATFORM</p><h2>Curiosity is where<br/><em>every story begins.</em></h2><p className="about-body">GeoNexus360 is a growing space for thoughtful writing, visual storytelling and ideas that connect the dots. Built around curiosity, shaped by perspective, and always looking beyond the obvious.</p><a className="button button-outline" href={SUBSTACK_URL} target="_blank" rel="noreferrer">Explore the work <ArrowUpRight size={16}/></a></div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#home"><span>GeoNexus</span><b>360</b><i>.</i></a>
        <span className="footer-note">A wider lens on the world around us.</span>
        <div className="footer-links"><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram</a><a href={YOUTUBE_URL} target="_blank" rel="noreferrer">YouTube</a><a href={SUBSTACK_URL} target="_blank" rel="noreferrer">Substack</a><a href="mailto:connectgeonexus@gmail.com"><Mail size={14}/></a></div>
        <span className="copyright">© {new Date().getFullYear()} GEONEXUS360</span>
      </footer>
    </div>
  );
}

export default App;