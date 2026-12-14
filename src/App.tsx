import { useEffect, useRef } from 'react';
import { MotionConfig } from 'framer-motion';
import { getStory } from './data/stories';
import { useHashRoute, go } from './hooks/useHashRoute';
import { useProgress } from './hooks/useProgress';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { StoryGrid } from './components/StoryGrid';
import { ThenAndNow } from './components/ThenAndNow';
import { FinalQuestion } from './components/FinalQuestion';
import { About, Footer } from './components/AboutFooter';
import { ScrollThread } from './components/ScrollThread';
import { StoryExperience } from './components/StoryExperience';

export default function App() {
  const { hash, storyId } = useHashRoute();
  const { progress, updateStory, setBelief, setQuiz, resetStory } = useProgress();
  const story = storyId ? getStory(storyId) : undefined;
  const main = useRef<HTMLElement>(null);

  // Unknown story id → back home
  useEffect(() => {
    if (storyId && !story) go('');
  }, [storyId, story]);

  // Section anchors on the home page (also when returning from a story)
  useEffect(() => {
    if (story) return;
    if (!hash || hash === 'top') {
      if (hash === 'top') window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const t = window.setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' }), 60);
    return () => window.clearTimeout(t);
  }, [hash, story]);

  useEffect(() => {
    document.title = story ? `${story.title} — I Remember Differently` : 'I Remember Differently';
  }, [story]);

  return (
    <MotionConfig reducedMotion="user">
      <Nav dark={!story} />
      <main id="main" ref={main} tabIndex={-1} className="relative outline-none">
        {story ? (
          <StoryExperience key={story.id} story={story} progress={progress} updateStory={updateStory} resetStory={resetStory} />
        ) : (
          <>
            <Hero onFollow={() => document.getElementById('stories')?.scrollIntoView({ behavior: 'smooth' })} />
            <div data-thread>
              <StoryGrid progress={progress} />
            </div>
            <div data-thread>
              <ThenAndNow />
            </div>
            <div data-thread>
              <FinalQuestion belief={progress.belief} answers={progress.quiz} onChoose={setBelief} onAnswers={setQuiz} />
            </div>
            <div data-thread>
              <About />
            </div>
            <ScrollThread container={main} />
          </>
        )}
      </main>
      <Footer />
    </MotionConfig>
  );
}
