import { useState, useEffect } from 'react';
import { translations } from './data/translations';
import { TopBar } from './components/TopBar';
import { mockTopBarItems } from './data/topbarData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { WhyUs } from './components/WhyUs';
import { About } from './components/About';
import { InstagramFeed } from './components/InstagramFeed';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingCTA } from './components/FloatingCTA';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { BlogPage } from './components/Blog/BlogPage';
import { BlogPostPage } from './components/Blog/BlogPostPage';
import { ImagePopup } from './components/ImagePopup';

// IMPORTY SEKCJI WYPRZEDAŻY I ZESPOŁU
import { SalePage } from './components/Sale/SalePage';
import { SaleBanner } from './components/Sale/SaleBanner';
import { TeamPage } from './components/TeamPage';

type AppView = 'home' | 'privacy' | 'blog' | 'blog-post' | 'sale' | 'team';

export default function App() {
  const [lang, setLang] = useState<'pl' | 'en'>('pl');
  const [isTopBarVisible, setIsTopBarVisible] = useState(true);
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [activeBlogSlug, setActiveBlogSlug] = useState<string>('');

  const tr = translations[lang];

  // Helper do parsowania URL i hasha
  const parseCurrentUrl = (): { view: AppView; slug?: string } => {
    const path = window.location.pathname;
    const hash = window.location.hash;

    if (path === '/polityka-prywatnosci' || hash === '#polityka-prywatnosci') {
      return { view: 'privacy' };
    }

    if (path === '/wyprzedaz' || hash === '#wyprzedaz') {
      return { view: 'sale' };
    }

    if (path === '/zespol' || hash === '#zespol') {
      return { view: 'team' };
    }

    if (path.startsWith('/blog/')) {
      const slug = path.replace('/blog/', '').replace('/', '');
      if (slug) return { view: 'blog-post', slug };
    }
    if (hash.startsWith('#blog/')) {
      const slug = hash.replace('#blog/', '');
      if (slug) return { view: 'blog-post', slug };
    }

    if (path === '/blog' || hash === '#blog') {
      return { view: 'blog' };
    }

    return { view: 'home' };
  };

  useEffect(() => {
    const initial = parseCurrentUrl();
    setCurrentView(initial.view);
    if (initial.slug) setActiveBlogSlug(initial.slug);

    const isDismissed = sessionStorage.getItem('werkmebel_topbar_dismissed');
    if (isDismissed) {
      setIsTopBarVisible(false);
    }

    const handleUrlChange = () => {
      const parsed = parseCurrentUrl();
      setCurrentView(parsed.view);
      if (parsed.slug) setActiveBlogSlug(parsed.slug);
      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    window.addEventListener('popstate', handleUrlChange);
    window.addEventListener('hashchange', handleUrlChange);
    return () => {
      window.removeEventListener('popstate', handleUrlChange);
      window.removeEventListener('hashchange', handleUrlChange);
    };
  }, []);

  const navigateTo = (view: AppView, slug?: string) => {
    setCurrentView(view);
    if (view === 'blog-post' && slug) {
      setActiveBlogSlug(slug);
      window.location.hash = `blog/${slug}`;
    } else if (view === 'blog') {
      window.location.hash = 'blog';
    } else if (view === 'privacy') {
      window.location.hash = 'polityka-prywatnosci';
    } else if (view === 'sale') {
      window.location.hash = 'wyprzedaz';
    } else if (view === 'team') {
      window.location.hash = 'zespol';
    } else {
      window.location.hash = '';
      if (window.location.pathname !== '/') {
        window.history.pushState({}, '', '/');
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollTo = (id: string) => {
    if (currentView !== 'home') {
      navigateTo('home');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (currentView === 'blog-post') {
    return (
      <BlogPostPage
        slug={activeBlogSlug}
        onBackToBlog={() => navigateTo('blog')}
        onBackToHome={() => navigateTo('home')}
        onSelectPost={(slug) => navigateTo('blog-post', slug)}
        onQuoteRequest={() => scrollTo('contact')}
      />
    );
  }

  if (currentView === 'blog') {
    return (
      <BlogPage
        onBackToHome={() => navigateTo('home')}
        onSelectPost={(slug) => navigateTo('blog-post', slug)}
      />
    );
  }

  if (currentView === 'privacy') {
    return <PrivacyPolicyPage onBackToHome={() => navigateTo('home')} />;
  }

  if (currentView === 'sale') {
    return (
      <SalePage
        onBackToHome={() => navigateTo('home')}
        onQuoteRequest={() => scrollTo('contact')}
        onCustomDesignRequest={() => scrollTo('contact')}
      />
    );
  }

  if (currentView === 'team') {
    return (
      <TeamPage
        onBackToHome={() => navigateTo('home')}
        tr={tr}
        onOpenPrivacy={() => navigateTo('privacy')}
        onOpenBlog={() => navigateTo('blog')}
      />
    );
  }

  return (
    <div className="min-h-full flex flex-col selection:bg-[#c8a96e] selection:text-black">
      <div className="fixed top-0 left-0 right-0 z-50">
        <TopBar
          items={mockTopBarItems}
          lang={lang}
          onScrollTo={scrollTo}
          onDismissChange={(dismissed) => setIsTopBarVisible(!dismissed)}
        />
      </div>

      <Navbar
        tr={tr}
        lang={lang}
        hasTopBar={isTopBarVisible}
        onToggleLang={() => setLang(lang === 'pl' ? 'en' : 'pl')}
        onScrollTo={scrollTo}
        onOpenBlog={() => navigateTo('blog')}
      />

      <main className="flex-1">
        <Hero tr={tr} onScrollTo={scrollTo} />
        <Services tr={tr} lang={lang} onSelectService={() => scrollTo('contact')} />
        <Portfolio tr={tr} lang={lang} onSelectProjectForQuote={() => scrollTo('contact')} />
        <SaleBanner onOpenSale={() => navigateTo('sale')} tr={tr} />
        <WhyUs tr={tr} />
        <About tr={tr} onOpenTeam={() => navigateTo('team')} />
        <InstagramFeed tr={tr} />
        <Contact tr={tr} lang={lang} />
      </main>

      <Footer
        tr={tr}
        onOpenPrivacy={() => navigateTo('privacy')}
        onOpenBlog={() => navigateTo('blog')}
      />

      <FloatingCTA
        label={tr.floating}
        onClick={() => scrollTo('contact')}
      />

      <ImagePopup />
    </div>
  );
}