import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Clock, ArrowRight } from 'lucide-react';
import { blogPosts } from '../data/blog';

const blogGradients = [
  'linear-gradient(135deg, #E8D5C4, #C9A882)',
  'linear-gradient(135deg, #D4C4B0, #B8956A)',
  'linear-gradient(135deg, #F0E0D0, #D4A574)',
  'linear-gradient(135deg, #FAE8D4, #E8C9A0)',
];

function BlogPage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  return (
    <div className="section">
      <div className="container">
        <div className="section__header">
          <h1 className="section__title">{t('blog.title')}</h1>
        </div>

        <div className="grid grid--3">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link to={`/blog/${post.slug}`}>
                <article className="blog-card">
                  <div className="blog-card__image">
                    <div
                      style={{
                        width: '100%',
                        height: '100%',
                        background: blogGradients[index % blogGradients.length],
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '3rem',
                      }}
                    >
                      📝
                    </div>
                  </div>
                  <div className="blog-card__body">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-2)' }}>
                      <span className="blog-card__date">
                        {new Date(post.date).toLocaleDateString(lang === 'ar' ? 'ar-DZ' : lang === 'en' ? 'en-US' : 'fr-FR', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </span>
                      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-light)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Clock size={12} />
                        {post.readTime} min
                      </span>
                    </div>
                    <span className="badge badge--primary" style={{ marginBottom: 'var(--space-2)', display: 'inline-block' }}>
                      {post.category[lang] || post.category.fr}
                    </span>
                    <h3 className="blog-card__title">
                      {post.title[lang] || post.title.fr}
                    </h3>
                    <p className="blog-card__excerpt">
                      {post.excerpt[lang] || post.excerpt.fr}
                    </p>
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 'var(--space-2)',
                      marginTop: 'var(--space-4)',
                      color: 'var(--color-primary)',
                      fontWeight: 600,
                      fontSize: 'var(--text-sm)',
                    }}>
                      {t('blog.readMore')} <ArrowRight size={16} />
                    </span>
                  </div>
                </article>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BlogPage;
