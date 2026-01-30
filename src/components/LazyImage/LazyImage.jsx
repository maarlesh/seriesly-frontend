import React, { useEffect, useRef, useState } from 'react';
import './LazyImage.css';

const placeholder = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==';

const LazyImage = ({ src, alt, className = '', ...rest }) => {
  const imgRef = useRef(null);
  const [source, setSource] = useState(placeholder);

  useEffect(() => {
    if (!imgRef.current) return;
    let observer;

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setSource(src || '');
              observer.unobserve(imgRef.current);
            }
          });
        },
        { rootMargin: '200px' }
      );
      observer.observe(imgRef.current);
    } else {
      // Fallback: load immediately
      setSource(src || '');
    }

    return () => {
      if (observer && imgRef.current) observer.unobserve(imgRef.current);
    };
  }, [src]);

  return (
    <img
      ref={imgRef}
      src={source}
      alt={alt}
      className={className}
      loading="lazy"
      {...rest}
    />
  );
};

export default LazyImage;
