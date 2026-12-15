/**
 * OurWork.jsx
 * The grey "#work" section: the before/after slider on top and the project
 * gallery row underneath, as one section like the original.
 * Used in: App.jsx
 */
import BeforeAfter from './BeforeAfter';
import ProjectGallery from './ProjectGallery';

/**
 * @returns {JSX.Element}
 */
export default function OurWork() {
  return (
    <section className="bg-paper" id="work">
      <BeforeAfter />
      <ProjectGallery />
    </section>
  );
}
