import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Clock, ArrowLeft, Share2, Globe, MessageCircle } from 'lucide-react';
import { getBlogPostBySlug, getRelatedPosts } from '../data/blog';

function BlogPostPage() {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  const post = getBlogPostBySlug(slug);

  if (!post) {
    return (
      <div className="empty-state" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <h2 className="empty-state__title">Post not found</h2>
        <Link to="/blog" className="btn btn--primary">{t('blog.title')}</Link>
      </div>
    );
  }

  const relatedPosts = getRelatedPosts(post.id, 2);
  const content = post.content[lang] || post.content.fr;

  // Simple markdown-like rendering (headings, bold, lists)
  const renderContent = (text) => {
    const lines = text.split('\n');
    const elements = [];
    let inList = false;
    let listItems = [];

    const flushList = () => {
      if (listItems.length > 0) {
        elements.push(
          <ul key={`list-${elements.length}`} style={{ listStyle: 'disc', paddingLeft: 'var(--space-6)', marginBottom: 'var(--space-4)' }}>
            {listItems.map((item, i) => (
              <li key={i} style={{ marginBottom: 'var(--space-2)', lineHeight: 1.7 }}
                dangerouslySetInnerHTML={{ __html: item.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }}
              />
            ))}
          </ul>
        );
        listItems = [];
      }
      inList = false;
    };

    lines.forEach((line, i) => {
      const trimmed = line.trim();

      if (trimmed.startsWith('## ')) {
        flushList();
        elements.push(
          <h2 key={i} style={{ marginTop: 'var(--space-8)', marginBottom: 'var(--space-4)' }}>
            {trimmed.replace('## ', '')}
          </h2>
        );
      } else if (trimmed.startsWith('### ')) {
        flushList();
        elements.push(
          <h3 key={i} style={{ marginTop: 'var(--space-6)', marginBottom: 'var(--space-3)' }}>
            {trimmed.replace('### ', '')}
          </h3>
        );
      } else if (trimmed.startsWith('- ') || trimmed.match(/^\d+\.\s/)) {
        inList = true;
        const content = trimmed.replace(/^[-\d.]+\s/, '');
        listItems.push(content);
      } else if (trimmed === '') {
        flushList();
      } else {
        flushList();
        elements.push(
          <p key={i} style={{ marginBottom: 'var(--space-4)', lineHeight: 1.8, color: 'var(--color-text-light)' }}
            dangerouslySetInnerHTML={{ __html: trimmed.replace(/\*\*(.*?)\*\*/g, '<strong style="color: var(--color-text)">$1</strong>') }}
          />
        );
      }
    });
    flushList();
    return elements;
  };

  const shareUrl = window.location.href;

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: '800px' }}>
        {/* Back Link */}
        <Link
          to="/blog"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 'var(--space-2)',
            color: 'var(--color-primary)',
            fontWeight: 600,
            marginBottom: 'var(--space-6)',
            fontSize: 'var(--text-sm)',
          }}
        >
          <ArrowLeft size={16} /> {t('blog.title')}
        </Link>

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <span className="badge badge--primary" style={{ marginBottom: 'var(--space-4)', display: 'inline-block' }}>
            {post.category[lang] || post.category.fr}
          </span>
          <h1 style={{ marginBottom: 'var(--space-4)' }}>
            {post.title[lang] || post.title.fr}
          </h1>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-4)',
            marginBottom: 'var(--space-8)',
            color: 'var(--color-text-light)',
            fontSize: 'var(--text-sm)',
          }}>
            <span>
              {new Date(post.date).toLocaleDateString(lang === 'ar' ? 'ar-DZ' : lang === 'en' ? 'en-US' : 'fr-FR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Clock size={14} /> {post.readTime} min
            </span>
          </div>

          {/* Featured Image */}
          <div style={{
            borderRadius: 'var(--radius-xl)',
            overflow: 'hidden',
            marginBottom: 'var(--space-10)',
            aspectRatio: '16/9',
            background: 'linear-gradient(135deg, #E8D5C4, #C9A882)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '5rem',
          }}>
            📝
          </div>

          {/* Content */}
          <div style={{ fontSize: 'var(--text-lg)' }}>
            {renderContent(content)}
          </div>

          {/* Share Buttons */}
          <hr className="divider" style={{ margin: 'var(--space-10) 0' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
            <span style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <Share2 size={18} /> {t('blog.share')}
            </span>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--icon"
              style={{ border: '1px solid var(--color-border)' }}
            >
              <Globe size={18} />
            </a>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(post.title[lang] || post.title.fr) + ' ' + encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--icon"
              style={{ border: '1px solid var(--color-border)' }}
            >
              <MessageCircle size={18} />
            </a>
          </div>
        </motion.article>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div style={{ marginTop: 'var(--space-16)' }}>
            <h2 className="section__title" style={{ textAlign: 'center', marginBottom: 'var(--space-8)' }}>
              {t('blog.relatedPosts')}
            </h2>
            <div className="grid grid--2">
              {relatedPosts.map((related) => (
                <Link key={related.id} to={`/blog/${related.slug}`}>
                  <article className="blog-card">
                    <div className="blog-card__image">
                      <div style={{
                        width: '100%',
                        height: '100%',
                        background: 'linear-gradient(135deg, #E8D5C4, #C9A882)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '3rem',
                      }}>
                        📝
                      </div>
                    </div>
                    <div className="blog-card__body">
                      <span className="blog-card__date">
                        {new Date(related.date).toLocaleDateString(lang === 'ar' ? 'ar-DZ' : 'fr-FR')}
                      </span>
                      <h3 className="blog-card__title">{related.title[lang] || related.title.fr}</h3>
                      <p className="blog-card__excerpt">{related.excerpt[lang] || related.excerpt.fr}</p>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default BlogPostPage;
