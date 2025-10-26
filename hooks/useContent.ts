
import { useState, useEffect, useCallback } from 'react';
import { Content } from '../types';
import { seedContent } from '../data';

const LOCAL_STORAGE_KEY = 'amine_void_content';

export const useContent = () => {
  const [content, setContent] = useState<Content | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const storedContent = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (storedContent) {
        setContent(JSON.parse(storedContent));
      } else {
        setContent(seedContent);
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(seedContent));
      }
    } catch (error) {
      console.error("Failed to load or parse content from localStorage", error);
      setContent(seedContent); // Fallback to seed
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveContent = useCallback((newContent: Content) => {
    try {
      setContent(newContent);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newContent));
    } catch (error) {
      console.error("Failed to save content to localStorage", error);
    }
  }, []);

  const updateContent = useCallback(<T extends keyof Content,>(key: T, value: Content[T]) => {
    setContent(prevContent => {
      if (!prevContent) return null;
      const newContent = { ...prevContent, [key]: value };
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newContent));
      return newContent;
    });
  }, []);

  return { content, isLoading, saveContent, updateContent };
};
